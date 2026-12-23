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

function Kpi({ label, value, hint }: { label: string; value: number | string; hint?: string }) {
  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="text-3xl font-semibold mt-1">{value}</div>
      {hint ? <div className="text-xs text-muted-foreground mt-1">{hint}</div> : null}
    </div>
  );
}

function Bars({ items, empty }: { items: Counter[]; empty: string }) {
  const max = Math.max(1, ...items.map((i) => i.value));
  if (items.length === 0) return <p className="text-sm text-muted-foreground">{empty}</p>;
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.key} className="text-sm">
          <div className="flex justify-between mb-1">
            <span className="truncate pr-2">{item.key}</span>
            <span className="text-muted-foreground tabular-nums">{item.value}</span>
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
  return (
    <div className="flex items-end gap-1 h-40">
      {data.map((d) => (
        <div key={d.day} className="flex-1 flex flex-col items-center justify-end group">
          <div
            className="w-full bg-primary/70 group-hover:bg-primary rounded-t transition-colors"
            style={{ height: `${(d.views / max) * 100}%`, minHeight: d.views > 0 ? 3 : 0 }}
            title={`${d.day}: ${d.views} acessos · ${d.sessions} visitantes`}
          />
        </div>
      ))}
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-card border border-border rounded-xl p-5">
      <h3 className="font-medium mb-4">{title}</h3>
      {children}
    </section>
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

  return (
    <main className="min-h-screen">
      <header className="border-b border-border sticky top-0 bg-background/90 backdrop-blur z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-medium">Painel</span>
            {loading ? <span className="text-xs text-muted-foreground">carregando...</span> : null}
          </div>
          <div className="flex items-center gap-2">
            {[7, 30, 90].map((d) => (
              <button
                key={d}
                onClick={() => setDays(d)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm border border-border transition-colors",
                  days === d ? "bg-primary text-primary-foreground border-transparent" : "hover:bg-accent",
                )}
              >
                {d}d
              </button>
            ))}
            <Button variant="outline" size="sm" onClick={logout}>Sair</Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        {stats ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <Kpi label="Acessos" value={stats.kpis.views} />
              <Kpi label="Visitantes" value={stats.kpis.uniqueSessions} hint="sessões únicas" />
              <Kpi label="Downloads CV" value={stats.kpis.cvDownloads} />
              <Kpi label="Mensagens" value={stats.kpis.leads} hint={`${stats.kpis.newLeads} não lidas`} />
              <Kpi label="Cliques sociais" value={stats.kpis.socialClicks} />
              <Kpi label="Cases abertos" value={stats.kpis.projectViews} />
            </div>

            <Panel title={`Acessos · últimos ${stats.rangeDays} dias`}>
              <DailyChart data={stats.daily} />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>{stats.daily[0]?.day}</span>
                <span>{stats.daily[stats.daily.length - 1]?.day}</span>
              </div>
            </Panel>

            <div className="grid md:grid-cols-2 gap-6">
              <Panel title="Origem (país)">
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="rounded-lg bg-muted/50 p-3">
                    <div className="text-sm text-muted-foreground">Brasil</div>
                    <div className="text-2xl font-semibold">{stats.geography.br}</div>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-3">
                    <div className="text-sm text-muted-foreground">Exterior</div>
                    <div className="text-2xl font-semibold">{stats.geography.international}</div>
                  </div>
                </div>
                <Bars
                  items={stats.geography.countries.map((c) => ({
                    key: `${COUNTRY_FLAGS[c.code] || "🌐"} ${c.code}`,
                    value: c.count,
                  }))}
                  empty="Sem dados ainda."
                />
              </Panel>

              <Panel title="Cidades">
                <Bars
                  items={stats.geography.cities.map((c) => ({ key: c.city, value: c.count }))}
                  empty="Sem dados ainda."
                />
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

            {traffic ? (
              <Panel title={`Tráfego AWS · últimos ${traffic.rangeDays} dias`}>
                {(() => {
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
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div className="rounded-lg bg-muted/50 p-3">
                          <div className="text-sm text-muted-foreground">Requisições CloudFront</div>
                          <div className="text-2xl font-semibold">{sum(cf.requests)}</div>
                        </div>
                        <div className="rounded-lg bg-muted/50 p-3">
                          <div className="text-sm text-muted-foreground">Erros 4xx (média %)</div>
                          <div className="text-2xl font-semibold">
                            {cf.errors4xx.length ? Math.round(sum(cf.errors4xx) / cf.errors4xx.length) / 100 + "%" : "—"}
                          </div>
                        </div>
                        <div className="rounded-lg bg-muted/50 p-3">
                          <div className="text-sm text-muted-foreground">Erros 5xx (média %)</div>
                          <div className="text-2xl font-semibold">
                            {cf.errors5xx.length ? Math.round(sum(cf.errors5xx) / cf.errors5xx.length) / 100 + "%" : "—"}
                          </div>
                        </div>
                        <div className="rounded-lg bg-muted/50 p-3">
                          <div className="text-sm text-muted-foreground">API Gateway (req.)</div>
                          <div className="text-2xl font-semibold">{sum(traffic.apiGateway.requests)}</div>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm font-medium mb-2">Status dos acessos (access logs)</div>
                          {statuses.length ? (
                            <Bars items={statuses} empty="Sem dados." />
                          ) : (
                            <p className="text-xs text-muted-foreground">{err || "Access logs do CloudFront ainda não chegaram (pode levar até 1h após habilitar)."}</p>
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-medium mb-2">Rotas mais pedidas</div>
                          {paths.length ? <Bars items={paths} empty="Sem dados." /> : <p className="text-xs text-muted-foreground">Sem access logs ainda.</p>}
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm font-medium mb-2">IPs com mais requisições</div>
                          {ips.length ? <Bars items={ips} empty="Sem dados." /> : <p className="text-xs text-muted-foreground">Sem access logs ainda.</p>}
                        </div>
                        <div>
                          <div className="text-sm font-medium mb-2">User agents</div>
                          {userAgents.length ? <Bars items={userAgents} empty="Sem dados." /> : <p className="text-xs text-muted-foreground">Sem access logs ainda.</p>}
                        </div>
                      </div>
                      {waf ? (
                        <div className="space-y-3 border-t border-border pt-3">
                          <div className="flex items-baseline justify-between gap-4">
                            <div className="text-sm font-medium">WAF · bloqueios</div>
                            <div className="text-sm text-muted-foreground">
                              {waf.totalBlocked} em {traffic.rangeDays} dias
                            </div>
                          </div>
                          {waf.blockedByRule?.length ? (
                            <Bars items={waf.blockedByRule} empty="Sem dados." />
                          ) : (
                            <p className="text-xs text-muted-foreground">Nenhum bloqueio no período.</p>
                          )}
                          {waf.recent?.length ? (
                            <ul className="space-y-1 text-xs">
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
                        </div>
                      ) : null}
                      <p className="text-xs text-muted-foreground">
                        Dados do CloudWatch + S3 (access logs). {notFound ? `${notFound} requisições 404 nos logs recentes. ` : ""}
                        O WAF na borda bloqueia IPs acima de 300 req/5min e /api/leads acima de 20 req/5min.
                      </p>
                    </div>
                  );
                })()}
              </Panel>
            ) : null}

            <Panel title={`Leads recebidos (${leads.length})`}>
              {leads.length === 0 ? (
                <p className="text-sm text-muted-foreground">Nenhuma mensagem ainda.</p>
              ) : (
                <div className="divide-y divide-border">
                  {leads.map((lead) => (
                    <div key={lead.sk} className="py-3">
                      <button
                        className="w-full text-left flex items-start justify-between gap-4"
                        onClick={() => setExpanded(expanded === lead.sk ? null : lead.sk)}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            {lead.status === "new" ? (
                              <span className="text-xs px-2 py-0.5 rounded-full bg-primary/15 text-primary">nova</span>
                            ) : null}
                            <span className="font-medium truncate">{lead.name}</span>
                            <span className="text-muted-foreground truncate">{lead.email}</span>
                          </div>
                          <div className="text-sm text-muted-foreground truncate">{lead.subject}</div>
                        </div>
                        <div className="text-xs text-muted-foreground whitespace-nowrap text-right">
                          <div>{new Date(lead.createdAt).toLocaleString("pt-BR")}</div>
                          <div>{lead.countryName || "—"}</div>
                        </div>
                      </button>
                      {expanded === lead.sk ? (
                        <div className="mt-3 space-y-3">
                          <p className="text-sm whitespace-pre-wrap bg-muted/40 rounded-lg p-3">{lead.message}</p>
                          <div className="flex items-center gap-2">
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
        ) : (
          <p className="text-muted-foreground">Carregando métricas...</p>
        )}
      </div>
    </main>
  );
}