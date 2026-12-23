/**
 * GET /api/admin/traffic?days=7
 *
 * Traz do CloudWatch as métricas do CloudFront (requisições, 4xx, 5xx, bytes)
 * e das Lambdas da API (invocações e erros), para o painel acompanhar o
 * tráfego sem abrir o console da AWS.
 *
 * Se o site tiver os access logs do CloudFront no S3 (bucket + prefixo via env
 * CF_LOG_BUCKET/CF_LOG_PREFIX), soma também os status codes e os caminhos mais
 * pedidos recentemente — é assim que se vê se o volume vem de bot ou de gente.
 */
import { json, serverError } from "./lib/http.mjs";
import { CloudWatchClient, GetMetricStatisticsCommand, ListMetricsCommand } from "@aws-sdk/client-cloudwatch";
import { S3Client, ListObjectsV2Command, GetObjectCommand } from "@aws-sdk/client-s3";
import { gunzipSync } from "node:zlib";
import {
  CloudWatchLogsClient,
  DescribeLogStreamsCommand,
  GetLogEventsCommand,
} from "@aws-sdk/client-cloudwatch-logs";

const cw = new CloudWatchClient({ region: process.env.AWS_REGION || "us-east-1" });
const s3 = new S3Client({ region: process.env.AWS_REGION || "us-east-1" });

const DIST_ID = process.env.CF_DISTRIBUTION_ID || "";
const LOG_BUCKET = process.env.CF_LOG_BUCKET || "";
const LOG_PREFIX = process.env.CF_LOG_PREFIX || "";

const WAF_WEB_ACL = process.env.WAF_WEB_ACL || "";
const WAF_LOG_GROUP = process.env.WAF_LOG_GROUP || "";
const logsClient = new CloudWatchLogsClient({ region: process.env.AWS_REGION || "us-east-1" });

const MAX_DAYS = 30;

/**
 * Bloqueios do WAF por regra + últimos eventos do log do WAF.
 * A métrica BlockedRequests tem dimensões WebACL e Rule (nome da regra ou ALL).
 * O log do WAF (CloudWatch Logs) traz IP, URI, UA e regra — é o que permite
 * olhar QUEM foi bloqueado sem abrir o console.
 */
async function readWaf(days) {
  if (!WAF_WEB_ACL) return null;
  const out = { blockedByRule: {}, totalBlocked: 0, recent: [] };
  try {
    const end = new Date();
    const start = new Date(end.getTime() - days * 24 * 3600 * 1000);
    const res = await cw.send(
      new GetMetricStatisticsCommand({
        Namespace: "AWS/WAFV2",
        MetricName: "BlockedRequests",
        Dimensions: [
          { Name: "WebACL", Value: WAF_WEB_ACL },
          { Name: "Rule", Value: "ALL" },
        ],
        StartTime: start,
        EndTime: end,
        Period: 86400,
        Statistics: ["Sum"],
      }),
    );
    out.totalBlocked = (res.Datapoints || []).reduce((a, p) => a + (Number(p.Sum) || 0), 0);

    // Por regra: lista as métricas BlockedRequests do WebACL e soma cada uma.
    const list = await cw.send(
      new ListMetricsCommand({
        Namespace: "AWS/WAFV2",
        MetricName: "BlockedRequests",
        Dimensions: [{ Name: "WebACL", Value: WAF_WEB_ACL }],
      }),
    );
    const rules = (list.Metrics || [])
      .map((m) => m.Dimensions?.find((d) => d.Name === "Rule")?.Value)
      .filter((r) => r && r !== "ALL");
    await Promise.all(
      [...new Set(rules)].map(async (rule) => {
        const r = await cw.send(
          new GetMetricStatisticsCommand({
            Namespace: "AWS/WAFV2",
            MetricName: "BlockedRequests",
            Dimensions: [
              { Name: "WebACL", Value: WAF_WEB_ACL },
              { Name: "Rule", Value: rule },
            ],
            StartTime: start,
            EndTime: end,
            Period: 86400,
            Statistics: ["Sum"],
          }),
        );
        const sum = (r.Datapoints || []).reduce((a, p) => a + (Number(p.Sum) || 0), 0);
        if (sum) out.blockedByRule[rule] = sum;
      }),
    );

    // Últimos eventos do log do WAF (limita a 20 para caber no painel).
    // Usa o stream mais recente e lê do fim: FilterLogEvents não devolvia os
    // eventos deste log group (sem índice para filtro).
    if (WAF_LOG_GROUP) {
      const streams = await logsClient.send(
        new DescribeLogStreamsCommand({
          logGroupName: WAF_LOG_GROUP,
          orderBy: "LastEventTime",
          descending: true,
          limit: 5,
        }),
      );
      const events = { events: [] };
      for (const st of streams.logStreams || []) {
        const res = await logsClient.send(
          new GetLogEventsCommand({
            logGroupName: WAF_LOG_GROUP,
            logStreamName: st.logStreamName,
            startFromHead: false,
            limit: 20,
          }),
        );
        events.events.push(...(res.events || []));
        if (events.events.length >= 20) break;
      }
      out.recent = (events.events || [])
        .map((e) => {
          try {
            const d = JSON.parse(e.message);
            const req = d.httpRequest || {};
            const headers = Array.isArray(req.headers) ? req.headers : [];
            const uaHeader = headers.find((h) => String(h?.name || "").toLowerCase() === "user-agent");
            return {
              t: e.timestamp,
              action: d.action,
              rule: d.terminatingRuleId || "",
              ip: req.clientIp || "",
              uri: req.uri || "",
              ua: uaHeader?.value || "",
              country: req.country || "",
            };
          } catch {
            return null;
          }
        })
        .filter(Boolean)
        .slice(-20)
        .reverse();
    }
  } catch (err) {
    return { error: String(err?.message || err) };
  }
  return out;
}

async function sumMetric(namespace, metricName, dimensions, days, periodHours = 24) {
  const end = new Date();
  const start = new Date(end.getTime() - days * 24 * 3600 * 1000);
  try {
    const res = await cw.send(
      new GetMetricStatisticsCommand({
        Namespace: namespace,
        MetricName: metricName,
        Dimensions: dimensions,
        StartTime: start,
        EndTime: end,
        Period: periodHours * 3600,
        Statistics: ["Sum"],
      }),
    );
    const points = (res.Datapoints || [])
      .map((p) => ({ t: new Date(p.Timestamp).toISOString(), v: Number(p.Sum) || 0 }))
      .sort((a, b) => a.t.localeCompare(b.t));
    return points;
  } catch (err) {
    return [];
  }
}

async function readCloudFrontLogs() {
  if (!LOG_BUCKET) return null;
  const out = {
    statuses: {},
    paths: {},
    methods: {},
    ips: {},
    userAgents: {},
    notFound: 0,
    total: 0,
    files: 0,
  };
  try {
    // Lista os logs do prefixo e pega os N mais recentes (ordem lexicográfica =
    // ordem de data no nome). Limita para não estourar o tempo da Lambda.
    const list = await s3.send(
      new ListObjectsV2Command({
        Bucket: LOG_BUCKET,
        Prefix: LOG_PREFIX,
        MaxKeys: 1000,
      }),
    );
    const keys = (list.Contents || [])
      .map((c) => c.Key)
      .filter((k) => k && !k.endsWith("/"))
      .sort()
      .slice(-15);

    for (const key of keys) {
      const obj = await s3.send(new GetObjectCommand({ Bucket: LOG_BUCKET, Key: key }));
      const bytes = await obj.Body.transformToByteArray();
      // Logs do CloudFront são gzip (sem Content-Encoding): descomprime antes
      // de ler. Ler os bytes como texto devolvia lixo e zerava a análise.
      const text = (key.endsWith(".gz") ? gunzipSync(bytes) : bytes).toString("utf8");
      for (const line of text.split("\n")) {
        if (!line || line.startsWith("#")) continue;
        // Formato W3C do CloudFront (tab): índice 0-based —
        // 4=c-ip, 5=cs-method, 7=cs-uri-stem, 8=sc-status, 10=cs(User-Agent).
        const parts = line.split("\t");
        const ip = parts[4];
        const method = parts[5];
        const status = parts[8];
        const path = parts[7] || "/";
        const ua = parts[10];
        if (status && /^[0-9]{3}$/.test(status)) {
          out.statuses[status[0] + "xx"] = (out.statuses[status[0] + "xx"] || 0) + 1;
          if (status === "404") out.notFound += 1;
        }
        if (path) out.paths[path.split("?")[0]] = (out.paths[path.split("?")[0]] || 0) + 1;
        if (method) out.methods[method] = (out.methods[method] || 0) + 1;
        if (ip) out.ips[ip] = (out.ips[ip] || 0) + 1;
        if (ua) {
          let decoded = ua;
          try {
            decoded = decodeURIComponent(ua);
          } catch {
            // mantém o valor original
          }
          out.userAgents[decoded] = (out.userAgents[decoded] || 0) + 1;
        }
        out.total += 1;
      }
      out.files += 1;
    }
  } catch (err) {
    return { error: String(err?.message || err) };
  }
  return out;
}

function top(obj, n = 15) {
  return Object.entries(obj || {})
    .map(([key, value]) => ({ key, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, n);
}

export const handler = async (event) => {
  const qs = event.queryStringParameters || {};
  const requested = Number.parseInt(qs.days, 10);
  const days = Number.isFinite(requested) && requested > 0 ? Math.min(requested, MAX_DAYS) : 7;

  try {
    const dims = DIST_ID
      ? [{ Name: "DistributionId", Value: DIST_ID }, { Name: "Region", Value: "Global" }]
      : [];
    const dimsRegex = DIST_ID
      ? [{ Name: "DistributionId", Value: DIST_ID }]
      : [];

    const [requests, errors4xx, errors5xx, bytes, api4xx, apiCount] = await Promise.all([
      sumMetric("AWS/CloudFront", "Requests", dims, days),
      sumMetric("AWS/CloudFront", "4xxErrorRate", dims, days),
      sumMetric("AWS/CloudFront", "5xxErrorRate", dims, days),
      sumMetric("AWS/CloudFront", "BytesDownloaded", dims, days),
      sumMetric("AWS/ApiGateway", "4xx", dimsRegex, days),
      sumMetric("AWS/ApiGateway", "Count", dimsRegex, days),
    ]);

    const logs = await readCloudFrontLogs();
    const waf = await readWaf(days);
    const logSummary = logs && !logs.error
      ? {
          files: logs.files,
          lines: logs.total,
          notFound: logs.notFound,
          statuses: top(logs.statuses, 8),
          paths: top(logs.paths, 20),
          methods: top(logs.methods, 5),
          ips: top(logs.ips, 15),
          userAgents: top(logs.userAgents, 10),
        }
      : logs;

    return json(200, {
      rangeDays: days,
      distributionId: DIST_ID,
      cloudfront: { requests, errors4xx, errors5xx, bytes },
      apiGateway: { errors4xx: api4xx, requests: apiCount },
      accessLogs: logSummary,
      waf: waf
        ? {
            totalBlocked: waf.totalBlocked ?? 0,
            blockedByRule: top(waf.blockedByRule, 10),
            recent: waf.recent ?? [],
            ...(waf.error ? { error: waf.error } : {}),
          }
        : null,
    });
  } catch (err) {
    return serverError(`Falha ao ler métricas: ${err?.message || err}`);
  }
};
