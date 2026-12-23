import { Analytics } from "@/library/analytics/analytics";
import { SettingsProvider } from "@/library/utils/settings-provider";
import {
  ALMA_MATER,
  CURRENT_EMPLOYER,
  PERSON_ID,
  ROLE,
  ROLE_EN,
  SITE_DESCRIPTION,
  SITE_DESCRIPTION_EN,
  SITE_NAME,
  SITE_URL,
  SOCIAL,
  TOP_CREDENTIAL,
} from "@/library/seo/site";
import type { Lang } from "@/library/utils/dictionary";
import { JsonLdScript, ProfilePageJsonLd } from "next-seo";
import { Archivo, Spline_Sans_Mono } from "next/font/google";
import "../../app/globals.css";

/**
 * Duas famílias, dois papéis — dark editorial:
 *
 *   Archivo           → display e corpo.
 *   Spline Sans Mono  → datas, períodos e números tabulares.
 */
const display = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const mono = Spline_Sans_Mono({
  variable: "--font-spline-mono",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Aplica o tema antes do primeiro paint e instala o toggle por delegação,
 * sem depender da hidratação do React.
 *
 * O padrão é o claro (papel sulfite). O escuro (registro noturno) continua
 * existindo e vence quando o visitante o escolheu antes (localStorage).
 */
const THEME_SCRIPT = `(() => { try {
  const r = document.documentElement;
  const getStored = () => (localStorage.getItem('theme'));
    const apply = (t) => { r.classList.remove('dark', 'light'); r.classList.add(t === 'light' ? 'light' : 'dark'); };
  const initial = (() => { const s = getStored(); if (s === 'light' || s === 'dark') return s; return 'light'; })();
  apply(initial);
  document.addEventListener('click', (e) => {
    const btn = (e.target && (e.target.closest ? e.target.closest('[data-theme-toggle]') : null));
    if (!btn) return;
    const next = r.classList.contains('dark') ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    apply(next);
  }, true);
} catch(_){} })();`;

/**
 * Casca comum a todas as rotas: `<html>`/`<body>`, fontes, JSON-LD de perfil,
 * script de tema, provider de idioma e analytics. Cada route group renderiza
 * sua própria casca com o `lang` correto, para que o HTML estático de cada
 * idioma saia com o atributo certo (não só o conteúdo client-side).
 */
export function RootShell({
  lang,
  children,
  analytics = true,
}: {
  lang: Lang;
  children: React.ReactNode;
  /** Desliga o analytics (ex.: página 404 — não é visita real). */
  analytics?: boolean;
}) {
  const description = lang === "en" ? SITE_DESCRIPTION_EN : SITE_DESCRIPTION;
  const sameAs = [SOCIAL.github, SOCIAL.linkedin];

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${display.variable} ${mono.variable} light`}
    >
      <body className="antialiased">
        {/* JSON-LD global: página de perfil da pessoa (ideal para portfólio pessoal) */}
        <ProfilePageJsonLd
          mainEntity={{
            name: SITE_NAME,
            alternateName: "Abel dev",
            description,
            image: `${SITE_URL}/portrait-square.webp`,
            sameAs,
            url: SITE_URL,
          }}
        />
        {/* Identificação (cargo, vínculo, formação, áreas, idiomas) — campos
            que o tipo `Person` do next-seo não expõe, então vão num nó Person
            próprio, com `@id` estável. É quem ele é, não sinal de que está
            procurando vaga.

            Todo campo aqui tem lastro na própria página ou no currículo: o
            `worksFor` é a experiência atual, o `alumniOf` e o `hasCredential`
            são a seção de Formação. Dado estruturado é afirmação, e uma
            afirmação que a tela não sustenta é a primeira coisa que cai numa
            entrevista técnica. */}
        <JsonLdScript
          scriptKey="person-profile"
          data={{
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": PERSON_ID,
            name: SITE_NAME,
            url: SITE_URL,
            description,
            image: `${SITE_URL}/portrait-square.webp`,
            jobTitle: lang === "en" ? ROLE_EN : ROLE,
            worksFor: { "@type": "Organization", name: CURRENT_EMPLOYER },
            alumniOf: { "@type": "CollegeOrUniversity", name: ALMA_MATER },
            hasCredential: [
              {
                "@type": "EducationalOccupationalCredential",
                name: TOP_CREDENTIAL,
                credentialCategory: "certificate",
                recognizedBy: {
                  "@type": "CollegeOrUniversity",
                  name: "Saïd Business School, University of Oxford",
                },
              },
            ],
            address: {
              "@type": "PostalAddress",
              addressLocality: "Duque de Caxias",
              addressRegion: "RJ",
              addressCountry: "BR",
            },
            knowsAbout: [
              "Node.js",
              "TypeScript",
              "React",
              "Next.js",
              "PostgreSQL",
              "MongoDB",
              "AWS",
              "Docker",
              "Software Architecture",
              "Legacy System Migration",
              "Process Automation",
              "Retrieval-Augmented Generation",
              "Vector Search",
              "LLM Guardrails",
            ],
            knowsLanguage: ["pt-BR", "en"],
            sameAs,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <SettingsProvider initialLang={lang}>
          {analytics ? <Analytics /> : null}
          {children}
        </SettingsProvider>
      </body>
    </html>
  );
}