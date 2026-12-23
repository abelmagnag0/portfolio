"use client";

import * as React from "react";
import { Button } from "@/library/components/button";
import { cn } from "@/library/components/utils";
import {
  type CognitoConfig,
  type Session,
  cacheConfig,
  clearSession,
  completeLogin,
  fetchConfig,
  hasLoginCallback,
  loadCachedConfig,
  loadSession,
  logoutUrl,
  refreshSession,
  revokeRefreshToken,
  sessionExpiresSoon,
  startLogin,
} from "@/library/admin/cognito";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "";

type Counter = { key: string; value: number };

type Stats = {
  rangeDays: number;
  totalEvents: number;
  kpis: {
    views: number;
    uniqueSessions: number;
    cvDownloads: number;
    contacts: number;
    socialClicks: number;
    projectViews: number;
    leads: number;
    newLeads: number;
  };
  geography: {
    br: number;
    international: number;
    countries: { code: string; count: number }[];
    cities: { city: string; count: number }[];
  };
  devices: Counter[];
  browsers: Counter[];
  languages: Counter[];
  topPaths: Counter[];
  daily: { day: string; views: number; sessions: number; downloads: number; leads: number }[];
  leadsByStatus: { new: number; read: number; replied: number };
};

type TrafficPoint = { t: string; v: number };
type TrafficBucket = { key: string; value: number };
type Traffic = {
  rangeDays: number;
  distributionId: string;
  cloudfront: {
    requests: TrafficPoint[];
    errors4xx: TrafficPoint[];
    errors5xx: TrafficPoint[];
    bytes: TrafficPoint[];
  };
  apiGateway: { errors4xx: TrafficPoint[]; requests: TrafficPoint[] };
  accessLogs: null | {
    files?: number;
    lines?: number;
    notFound?: number;
    statuses?: TrafficBucket[];
    paths?: TrafficBucket[];
    methods?: TrafficBucket[];
    ips?: TrafficBucket[];
    userAgents?: TrafficBucket[];
    error?: string;
  };
  waf?: null | {
    totalBlocked: number;
    blockedByRule?: TrafficBucket[];
    recent?: {
      t: number;
      action: string;
      rule: string;
      ip: string;
      uri: string;
      ua: string;
      country: string;
    }[];
    error?: string;
  };
};

type Lead = {
  id: string;
  sk: string;
  createdAt: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "read" | "replied";
  countryName?: string;
  lang?: string;
};

function apiFetch(path: string, token: string, init?: RequestInit) {
  return fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      ...(init?.headers || {}),
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  });
}

const COUNTRY_FLAGS: Record<string, string> = {
  BR: "🇧🇷", PT: "🇵🇹", US: "🇺🇸", AR: "🇦🇷", CL: "🇨🇱", CO: "🇨🇴",
  MX: "🇲🇽", CA: "🇨🇦", GB: "🇬🇧", DE: "🇩🇪", FR: "🇫🇷", ES: "🇪🇸",
  IT: "🇮🇹", NL: "🇳🇱", IE: "🇮🇪", CH: "🇨🇭", JP: "🇯🇵", CN: "🇨🇳",
  IN: "🇮🇳", AU: "🇦🇺",
};

type View = "overview" | "traffic" | "audience" | "messages";

const VIEWS: { id: View; label: string; hint: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>> }[] = [
  { id: "overview", label: "Visão geral", hint: "Resumo do período", icon: IconGauge },
  { id: "traffic", label: "Tráfego", hint: "CloudFront, API e WAF", icon: IconActivity },
  { id: "audience", label: "Público", hint: "Origem, dispositivo e páginas", icon: IconUsers },
  { id: "messages", label: "Mensagens", hint: "Leads do formulário", icon: IconMail },
];

function IconGauge(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 14l4-4" />
      <path d="M3.34 19a10 10 0 1 1 17.32 0" />
    </svg>
  );
}
function IconActivity(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
function IconUsers(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
function IconMail(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function Kpi({ label, value, hint, accent }: { label: string; value: number | string; hint?: string; accent?: boolean }) {
  return (
    <div className={cn("bg-card border border-border rounded-xl p-4", accent && "border-primary/40")}>
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-2xl lg:text-3xl font-semibold mt-1 tabular-nums">{value}</div>
      {hint ? <div className="text-[11px] text-muted-foreground mt-1">{hint}</div> : null}
    </div>
  );
}

function Bars({ items, empty, max: maxOverride }: { items: Counter[]; empty: string; max?: number }) {
  const max = maxOverride ?? Math.max(1, ...items.map((i) => i.value));
  if (items.length === 0) return <p className="text-sm text-muted-foreground">{empty}</p>;
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item.key} className="text-sm">
          <div className="flex justify-between gap-3 mb-1">
            <span className="truncate">{item.key}</span>
            <span className="text-muted-foreground tabular-nums shrink-0">{item.value}</span>
          </div>
          <div className="h-1.5 rounded-full bg-muted overflow-hidden">
            <div className="h-full bg-primary" style={{ width: `${(item.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function DailyChart({ data }: { data: Stats["daily"] }) {
  const max = Math.max(1, ...data.map((d) => d.views));
  const total = data.reduce((a, d) => a + d.views, 0);
  return (
    <div>
      <div className="flex items-end gap-1 h-44">
        {data.map((d) => (
          <div key={d.day} className="flex-1 flex flex-col items-center justify-end group h-full">
            <div
              className="w-full bg-primary/60 group-hover:bg-primary transition-colors"
              style={{ height: `${(d.views / max) * 100}%`, minHeight: d.views > 0 ? 3 : 0 }}
              title={`${d.day}: ${d.views} acessos · ${d.sessions} visitantes`}
            />
          </div>
        ))}
      </div>
      <div className="flex justify-between text-[11px] text-muted-foreground mt-2 tabular-nums">
        <span>{data[0]?.day}</span>
        <span>{total} acessos no período</span>
        <span>{data[data.length - 1]?.day}</span>
      </div>
    </div>
  );
}

function Panel({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-baseline justify-between gap-4 mb-4">
        <h3 className="font-medium">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

function Overview({ stats, leads, onGo }: { stats: Stats; leads: Lead[]; onGo: (v: View) => void }) {
  const recent = leads.slice(0, 4);
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        <Kpi label="Acessos" value={stats.kpis.views} hint={`${stats.rangeDays} dias`} />
        <Kpi label="Visitantes" value={stats.kpis.uniqueSessions} hint="sessões únicas" />
        <Kpi label="Mensagens" value={stats.kpis.leads} hint={`${stats.kpis.newLeads} não lidas`} accent={stats.kpis.newLeads > 0} />
        <Kpi label="Cliques sociais" value={stats.kpis.socialClicks} />
        <Kpi label="Cases abertos" value={stats.kpis.projectViews} />
        <Kpi label="Origem" value={`${stats.geography.br} BR`} hint={`${stats.geography.international} exterior`} />
      </div>

      <Panel title={`Acessos · últimos ${stats.rangeDays} dias`}>
        <DailyChart data={stats.daily} />
      </Panel>

      <div className="grid lg:grid-cols-2 gap-6">
        <Panel
          title={`Mensagens recentes (${leads.length})`}
          action={<button className="text-xs text-primary hover:underline" onClick={() => onGo("messages")}>ver todas</button>}
        >
          {recent.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nenhuma mensagem ainda.</p>
          ) : (
            <ul className="divide-y divide-border">
              {recent.map((l) => (
                <li key={l.sk} className="py-2.5 flex items-center gap-3">
                  <span className={cn("size-1.5 rounded-full shrink-0", l.status === "new" ? "bg-primary" : "bg-muted-foreground/40")} />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm truncate">{l.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{l.subject}</div>
                  </div>
                  <span className="text-[11px] text-muted-foreground tabular-nums shrink-0">
                    {new Date(l.createdAt).toLocaleDateString("pt-BR")}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel
          title="Público"
          action={<button className="text-xs text-primary hover:underline" onClick={() => onGo("audience")}>detalhar</button>}
        >
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="text-xs text-muted-foreground mb-2">Dispositivo</div>
              <Bars items={stats.devices} empty="Sem dados." />
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-2">Navegador</div>
              <Bars items={stats.browsers} empty="Sem dados." />
            </div>
          </div>
        </Panel>
      </div>
    </>
  );
}

function AudienceView({ stats }: { stats: Stats }) {
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Kpi label="Brasil" value={stats.geography.br} />
        <Kpi label="Exterior" value={stats.geography.international} />
        <Kpi label="Dispositivos" value={stats.devices.length} hint="tipos" />
        <Kpi label="Páginas" value={stats.topPaths.length} hint="rotas distintas" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Panel title="Países">
          <Bars
            items={stats.geography.countries.map((c) => ({
              key: `${COUNTRY_FLAGS[c.code] || "🌐"} ${c.code}`,
              value: c.count,
            }))}
            empty="Sem dados ainda."
          />
        </Panel>
        <Panel title="Cidades">
          <Bars items={stats.geography.cities.map((c) => ({ key: c.city, value: c.count }))} empty="Sem dados ainda." />
        </Panel>
        <Panel title="Dispositivos">
          <Bars items={stats.devices} empty="Sem dados ainda." />
        </Panel>
        <Panel title="Navegadores">
          <Bars items={stats.browsers} empty="Sem dados ainda." />
        </Panel>
        <Panel title="Páginas / âncoras">
          <Bars items={stats.topPaths} empty="Sem dados ainda." />
        </Panel>
        <Panel title="Idioma">
          <Bars items={stats.languages} empty="Sem dados ainda." />
        </Panel>
      </div>
    </>
  );
}

function TrafficView({ traffic }: { traffic: Traffic | null }) {
  if (!traffic) {
    return <p className="text-sm text-muted-foreground">Métricas de tráfego indisponíveis no momento.</p>;
  }
  const sum = (arr: TrafficPoint[]) => arr.reduce((a, b) => a + b.v, 0);
  const cf = traffic.cloudfront;
  const statuses = traffic.accessLogs?.statuses ?? [];
  const paths = traffic.accessLogs?.paths ?? [];
  const ips = traffic.accessLogs?.ips ?? [];
  const userAgents = traffic.accessLogs?.userAgents ?? [];
  const notFound = traffic.accessLogs?.notFound ?? 0;
  const err = traffic.accessLogs && "error" in (traffic.accessLogs || {}) ? traffic.accessLogs.error : null;
  const waf = traffic.waf;

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Kpi label="Requisições CloudFront" value={sum(cf.requests)} />
        <Kpi
          label="Erros 4xx"
          value={cf.errors4xx.length ? Math.round(sum(cf.errors4xx) / cf.errors4xx.length) / 100 + "%" : "—"}
          hint="média do período"
        />
        <Kpi
          label="Erros 5xx"
          value={cf.errors5xx.length ? Math.round(sum(cf.errors5xx) / cf.errors5xx.length) / 100 + "%" : "—"}
          hint="média do período"
        />
        <Kpi label="API Gateway" value={sum(traffic.apiGateway.requests)} hint="requisições" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Panel title="Status dos acessos">
          {statuses.length ? (
            <Bars items={statuses} empty="Sem dados." />
          ) : (
            <p className="text-xs text-muted-foreground">
              {err || "Access logs do CloudFront ainda não chegaram (pode levar até 1h após habilitar)."}
            </p>
          )}
        </Panel>
        <Panel title="Rotas mais pedidas">
          {paths.length ? <Bars items={paths} empty="Sem dados." /> : <p className="text-xs text-muted-foreground">Sem access logs ainda.</p>}
        </Panel>
        <Panel title="IPs com mais requisições">
          {ips.length ? <Bars items={ips} empty="Sem dados." /> : <p className="text-xs text-muted-foreground">Sem access logs ainda.</p>}
        </Panel>
        <Panel title="User agents">
          {userAgents.length ? <Bars items={userAgents} empty="Sem dados." /> : <p className="text-xs text-muted-foreground">Sem access logs ainda.</p>}
        </Panel>
      </div>

      {waf ? (
        <Panel title={`WAF · ${waf.totalBlocked} bloqueios em ${traffic.rangeDays} dias`}>
          {waf.blockedByRule?.length ? (
            <Bars items={waf.blockedByRule} empty="Sem dados." />
          ) : (
            <p className="text-xs text-muted-foreground">Nenhum bloqueio no período.</p>
          )}
          {waf.recent?.length ? (
            <ul className="mt-4 space-y-1.5 text-xs">
              {waf.recent.map((e, i) => (
                <li key={`${e.t}-${i}`} className="flex flex-wrap gap-x-3 gap-y-0.5 font-mono text-muted-foreground">
                  <span className="text-foreground">{new Date(e.t).toLocaleString("pt-BR")}</span>
                  <span>{e.rule}</span>
                  <span>{e.ip}</span>
                  <span className="truncate max-w-[28ch]">{e.uri}</span>
                  <span className="truncate max-w-[30ch] text-muted-foreground/70">{e.ua}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </Panel>
      ) : null}

      <p className="text-xs text-muted-foreground">
        Dados do CloudWatch + S3 (access logs). {notFound ? `${notFound} requisições 404 nos logs recentes. ` : ""}
        O WAF na borda bloqueia IPs acima de 300 req/5min e /api/leads acima de 20 req/5min.
      </p>
    </>
  );
}

function MessagesView({
  leads,
  expanded,
  setExpanded,
  setLeadStatus,
  stats,
}: {
  leads: Lead[];
  expanded: string | null;
  setExpanded: (v: string | null) => void;
  setLeadStatus: (lead: Lead, status: Lead["status"]) => void;
  stats: Stats;
}) {
  return (
    <>
      <div className="grid grid-cols-3 gap-3">
        <Kpi label="Não lidas" value={stats.leadsByStatus.new} accent={stats.leadsByStatus.new > 0} />
        <Kpi label="Lidas" value={stats.leadsByStatus.read} />
        <Kpi label="Respondidas" value={stats.leadsByStatus.replied} />
      </div>

      <Panel title={`Mensagens (${leads.length})`}>
        {leads.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhuma mensagem ainda.</p>
        ) : (
          <div className="divide-y divide-border">
            {leads.map((lead) => (
              <div key={lead.sk} className="py-3">
                <button
                  className="w-full text-left flex items-start justify-between gap-4"
                  onClick={() => setExpanded(expanded === lead.sk ? null : lead.sk)}
                  aria-expanded={expanded === lead.sk}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      {lead.status === "new" ? (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/15 text-primary">nova</span>
                      ) : null}
                      <span className="font-medium truncate">{lead.name}</span>
                      <span className="text-sm text-muted-foreground truncate">{lead.email}</span>
                    </div>
                    <div className="text-sm text-muted-foreground truncate">{lead.subject}</div>
                  </div>
                  <div className="text-[11px] text-muted-foreground whitespace-nowrap text-right tabular-nums">
                    <div>{new Date(lead.createdAt).toLocaleString("pt-BR")}</div>
                    <div>{lead.countryName || "—"}</div>
                  </div>
                </button>
                {expanded === lead.sk ? (
                  <div className="mt-3 space-y-3">
                    <p className="text-sm whitespace-pre-wrap bg-muted/40 rounded-lg p-3">{lead.message}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <a
                        className="text-sm text-primary hover:underline"
                        href={`mailto:${lead.email}?subject=Re: ${encodeURIComponent(lead.subject)}`}
                      >
                        Responder por e-mail
                      </a>
                      <span className="grow" />
                      {(["new", "read", "replied"] as const).map((s) => (
                        <button
                          key={s}
                          onClick={() => setLeadStatus(lead, s)}
                          className={cn(
                            "px-2.5 py-1 rounded-md text-xs border border-border transition-colors",
                            lead.status === s ? "bg-primary text-primary-foreground border-transparent" : "hover:bg-accent",
                          )}
                        >
                          {s === "new" ? "não lida" : s === "read" ? "lida" : "respondida"}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </Panel>
    </>
  );
}

export default function AdminPage() {
  // `checking` cobre o intervalo entre o carregamento da página e a resposta do
  // /api/config, para não piscar o botão de login antes de saber se ele existe.
  const [checking, setChecking] = React.useState(true);
  const [config, setConfig] = React.useState<CognitoConfig | null>(null);
  const [session, setSession] = React.useState<Session | null>(null);
  const [authError, setAuthError] = React.useState("");
  const [days, setDays] = React.useState(30);
  const [stats, setStats] = React.useState<Stats | null>(null);
  const [leads, setLeads] = React.useState<Lead[]>([]);
  const [traffic, setTraffic] = React.useState<Traffic | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [expanded, setExpanded] = React.useState<string | null>(null);
  const [view, setView] = React.useState<View>(() => {
    if (typeof window === "undefined") return "overview";
    const h = window.location.hash.replace("#", "");
    return (VIEWS.some((v) => v.id === h) ? h : "overview") as View;
  });
  const [navOpen, setNavOpen] = React.useState(false);

  React.useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace("#", "");
      setView((VIEWS.some((v) => v.id === h) ? h : "overview") as View);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = (next: View) => {
    setView(next);
    setNavOpen(false);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${next}`);
    }
  };

  /**
   * Fecha a sessão do navegador sem passar pelo Cognito. Usado quando a própria
   * API recusa o token (401): a sessão já não vale nada, então não faz sentido
   * mandar o visitante para a hosted UI.
   */
  const expireSession = React.useCallback(() => {
    clearSession();
    setSession(null);
    setStats(null);
    setLeads([]);
    setAuthError("Sua sessão expirou. Entre de novo.");
  }, []);

  /**
   * Sair de verdade: revoga o refresh token, apaga a cópia local e encerra
   * também a sessão do Cognito (o cookie da hosted UI).
   */
  const logout = React.useCallback(() => {
    if (config && session?.refreshToken) {
      // Sem revogar, uma cópia do token continuaria válida pelos 30 dias.
      void revokeRefreshToken(config, session.refreshToken);
    }
    clearSession();
    setSession(null);
    setStats(null);
    setLeads([]);
    if (config) window.location.assign(logoutUrl(config));
  }, [config, session]);

  /**
   * Primeiro carregamento. A ordem importa: se a URL traz `?code=...`, a
   * configuração precisa estar em mãos ANTES de trocar o code por tokens, senão
   * o code é perdido e o login nunca conclui.
   */
  React.useEffect(() => {
    let cancelled = false;

    void (async () => {
      let cfg = loadCachedConfig();

      if (!cfg) {
        cfg = await fetchConfig(API_BASE);
        if (cfg) cacheConfig(cfg);
      }

      if (cancelled) return;
      setConfig(cfg);

      if (hasLoginCallback()) {
        if (!cfg) {
          setAuthError(
            "Login indisponível: a API não respondeu. Tente de novo depois do deploy.",
          );
          setChecking(false);
          return;
        }
        const result = await completeLogin(cfg);
        if (cancelled) return;
        if (result.ok) {
          setSession(loadSession());
        } else {
          setAuthError(result.message);
        }
      } else {
        setSession(loadSession());
      }

      setChecking(false);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const load = React.useCallback(
    async (current: Session, d: number): Promise<Session | null> => {
      const request = (token: string) =>
        Promise.all([
          apiFetch(`/api/admin/stats?days=${d}`, token),
          apiFetch(`/api/admin/leads?limit=100`, token),
          apiFetch(`/api/admin/traffic?days=${d}`, token),
        ]);

      setLoading(true);
      try {
        let [statsRes, leadsRes, trafficRes] = await request(current.accessToken);

        // 401 pode ser só o access token vencendo com a aba parada. Tenta
        // renovar uma vez antes de derrubar a sessão; se o refresh também
        // falhar, aí sim o login é necessário.
        if (statsRes.status === 401 || leadsRes.status === 401 || trafficRes.status === 401) {
          if (!config) {
            expireSession();
            return null;
          }
          const refreshed = await refreshSession(config, current);
          if (!refreshed) {
            expireSession();
            return null;
          }
          current = refreshed;
          setSession(refreshed);
          [statsRes, leadsRes, trafficRes] = await request(refreshed.accessToken);
          if (statsRes.status === 401 || leadsRes.status === 401 || trafficRes.status === 401) {
            expireSession();
            return null;
          }
        }

        if (!statsRes.ok || !leadsRes.ok) {
          // Erro de backend (ex.: 500): mantém os dados anteriores e evita
          // renderizar um objeto incompleto que quebraria o painel.
          return current;
        }
        const statsJson = (await statsRes.json()) as Stats;
        const leadsJson = (await leadsRes.json()) as { leads: Lead[] };
        setStats(statsJson);
        setLeads(leadsJson.leads || []);
        if (trafficRes.ok) {
          setTraffic((await trafficRes.json()) as Traffic);
        }
        return current;
      } catch {
        // mantém a tela como está
        return current;
      } finally {
        setLoading(false);
      }
    },
    [config, expireSession],
  );

  // Com sessão em mãos: renova o access token se estiver perto de vencer e só
  // então busca os dados. Sem isso o painel abriria uma vez e morreria em 1h.
  React.useEffect(() => {
    if (!session) return;
    let cancelled = false;

    void (async () => {
      const current = session;

      if (sessionExpiresSoon(current) && config) {
        const refreshed = await refreshSession(config, current);
        if (cancelled) return;
        if (refreshed) {
          // O efeito roda de novo com a sessão nova e faz a busca lá.
          setSession(refreshed);
          return;
        }
        // Falhou renovar (rede instável, por exemplo). Tenta buscar com o token
        // atual: se a API recusar, o próprio `load` decide pelo logout.
      }

      const next = await load(current, days);
      if (!cancelled && next && next.accessToken !== session.accessToken) {
        setSession(next);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [session, config, days, load, expireSession]);

  // Abas em segundo plano têm timers throttlados; ao voltar, o access token
  // pode já ter vencido. Renova na hora em vez de esperar a próxima ação.
  React.useEffect(() => {
    if (!session || !config) return;

    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      if (!sessionExpiresSoon(session)) return;
      void refreshSession(config, session).then((refreshed) => {
        if (refreshed) setSession(refreshed);
      });
    };

    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [session, config]);

  const setLeadStatus = async (lead: Lead, status: Lead["status"]) => {
    if (!session) return;
    setLeads((prev) => prev.map((l) => (l.sk === lead.sk ? { ...l, status } : l)));

    const send = (token: string) =>
      apiFetch("/api/admin/leads", token, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ sk: lead.sk, status }),
      });

    try {
      let res = await send(session.accessToken);

      // Mesma lógica do load: um 401 pode ser só o access token vencido.
      if (res.status === 401 && config) {
        const refreshed = await refreshSession(config, session);
        if (refreshed) {
          setSession(refreshed);
          res = await send(refreshed.accessToken);
        }
      }

      if (res.status === 401) {
        expireSession();
        return;
      }
      if (!res.ok) throw new Error(`PATCH ${res.status}`);
    } catch {
      setLeads((prev) => prev.map((l) => (l.sk === lead.sk ? { ...l, status: lead.status } : l)));
    }
  };

  if (!session) {
    return (
      <main className="min-h-screen grid place-items-center px-4">
        <div className="w-full max-w-sm bg-card border border-border rounded-2xl p-8 space-y-4">
          <h1 className="text-2xl">Painel admin</h1>
          <p className="text-sm text-muted-foreground">
            Acesso restrito. O login é pelo Cognito, com senha e o código de 6
            dígitos do app autenticador. No primeiro acesso o próprio Cognito
            mostra o QR code para cadastrar o autenticador.
          </p>
          {authError ? (
            <p className="text-sm text-destructive" role="alert">{authError}</p>
          ) : null}
          {config ? (
            <Button className="w-full" onClick={() => startLogin(config)}>
              Entrar
            </Button>
          ) : (
            <p className="text-sm text-muted-foreground">
              {checking
                ? "Verificando a configuração..."
                : "Login não configurado nesta origem. Ele passa a funcionar depois do primeiro deploy da API."}
            </p>
          )}
        </div>
      </main>
    );
  }

  const current = VIEWS.find((v) => v.id === view) ?? VIEWS[0];

  return (
    <div className="min-h-screen lg:flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 border-r border-border bg-card flex flex-col transition-transform lg:static lg:translate-x-0",
          navOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center gap-3 px-5 h-16 border-b border-border">
          <span className="grid size-8 place-items-center bg-primary text-primary-foreground text-xs font-bold">AM</span>
          <div className="min-w-0">
            <div className="text-sm font-medium leading-tight">Painel</div>
            <div className="text-[11px] text-muted-foreground leading-tight">abel.dev.br</div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Seções do painel">
          {VIEWS.map((v) => {
            const Icon = v.icon;
            const active = v.id === view;
            const badge =
              v.id === "messages" && stats && stats.kpis.newLeads > 0 ? stats.kpis.newLeads : null;
            return (
              <button
                key={v.id}
                onClick={() => go(v.id)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left transition-colors",
                  active
                    ? "bg-accent text-foreground font-medium"
                    : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span className="flex-1">{v.label}</span>
                {badge ? (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-primary text-primary-foreground">
                    {badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-border space-y-2">
          <div className="flex gap-1">
            {[7, 30, 90].map((d) => (
              <button
                key={d}
                onClick={() => setDays(d)}
                className={cn(
                  "flex-1 px-2 py-1.5 rounded-md text-xs border border-border transition-colors",
                  days === d ? "bg-primary text-primary-foreground border-transparent" : "hover:bg-accent",
                )}
              >
                {d}d
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm" className="w-full" onClick={logout}>Sair</Button>
        </div>
      </aside>

      {navOpen ? (
        <button
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          aria-label="Fechar menu"
          onClick={() => setNavOpen(false)}
        />
      ) : null}

      {/* Main */}
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
          <div className="flex items-center gap-3 px-4 lg:px-8 h-16">
            <button
              className="lg:hidden inline-flex size-9 items-center justify-center rounded-md border border-border"
              onClick={() => setNavOpen(true)}
              aria-label="Abrir menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="min-w-0">
              <h1 className="text-lg font-semibold leading-tight truncate">{current.label}</h1>
              <p className="text-xs text-muted-foreground leading-tight truncate">{current.hint}</p>
            </div>
            <div className="ml-auto flex items-center gap-3">
              {loading ? (
                <span className="text-xs text-muted-foreground">carregando…</span>
              ) : (
                <span className="hidden sm:inline text-xs text-muted-foreground">
                  últimos {stats?.rangeDays ?? days} dias
                </span>
              )}
            </div>
          </div>
        </header>

        <main className="px-4 lg:px-8 py-6 lg:py-8 space-y-6 max-w-7xl">
          {!stats ? (
            <p className="text-muted-foreground">Carregando métricas…</p>
          ) : view === "overview" ? (
            <Overview stats={stats} leads={leads} onGo={go} />
          ) : view === "traffic" ? (
            <TrafficView traffic={traffic} />
          ) : view === "audience" ? (
            <AudienceView stats={stats} />
          ) : view === "messages" ? (
            <MessagesView
              leads={leads}
              expanded={expanded}
              setExpanded={setExpanded}
              setLeadStatus={setLeadStatus}
              stats={stats}
            />
          ) : null}
        </main>
      </div>
    </div>
  );
}
