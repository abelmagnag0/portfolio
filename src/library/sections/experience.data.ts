import type { Lang } from '@/library/utils/dictionary';

/**
 * Trajetória profissional.
 *
 * Deliberadamente magra. A versão anterior listava oito bullets por cargo —
 * era o currículo inteiro dentro do portfólio, e ninguém lê isso numa landing
 * page. O portfólio responde "quem é essa pessoa e ela sabe fazer o que diz?";
 * o detalhe de cada entrega fica no histórico do LinkedIn.
 *
 * Cada cargo tem então: o período, o nome, a empresa, UMA linha do que fazia,
 * e a stack. Nada mais. Se um cargo não cabe em uma linha, o problema é a linha.
 *
 * Datas conferidas com `resume-pt.yaml`, o currículo ATS mais recente, e não
 * com a versão antiga em markdown (que divergia em Prodígio e não registrava a
 * passagem de contrato para tempo integral na CGE).
 *
 * EDS e ProRaiz são contratos simultâneos ao vínculo principal — por isso as
 * datas se sobrepõem de propósito. O subtítulo da seção explica isso, senão
 * parece erro de digitação.
 *
 * PT-BR no topo, `translations.en` sobrescrevendo campo a campo.
 */
export type ExperienceCopy = {
  role: string;
  line: string;
  highlights: string[];
  period: string;
  employment: string;
  location: string;
};

type ExperienceTranslations = Partial<Record<Lang, Partial<ExperienceCopy>>>;

export type ExperienceRole = ExperienceCopy & {
  key: string;
  company: string; // nome próprio: idêntico nos dois idiomas
  stack: string[];
  current?: boolean;
  /** Entrada curta (estágio): rende uma linha, não um bloco. */
  minor?: boolean;
  translations?: ExperienceTranslations;
};

export function getExperienceCopy(role: ExperienceRole, lang: Lang): ExperienceCopy {
  const override = role.translations?.[lang] ?? {};
  return {
    role: override.role ?? role.role,
    line: override.line ?? role.line,
    highlights: override.highlights ?? role.highlights ?? [],
    period: override.period ?? role.period,
    employment: override.employment ?? role.employment,
    location: override.location ?? role.location,
  };
}

export const experienceData: ExperienceRole[] = [
  {
    key: 'cge',
    company: 'Controladoria-Geral do Estado do Rio de Janeiro',
    role: 'Engenheiro de Software',
    line: 'Construo os sistemas que auditores e servidores do estado usam todo dia. Nos últimos tempos, o que mais me deu orgulho foi o assistente que responde sobre documentos do órgão e mostra de onde tirou cada resposta.',
    highlights: [
      'Migrei o sistema de auditoria de PHP para Node.js, React e TypeScript sem parar a operação: deploy de 45 para 8 minutos, 500 mil+ requisições em uso diário.',
      'Passei a construir o pipeline do assistente de IA interno: OCR com Apache Tika, embeddings da OpenAI, busca no Qdrant com limiar de relevância e citação da fonte.',
      'Criei o assinador de documentos com hash SHA-256, o LDAP/SSO (~500 servidores), a plataforma de eventos e o sistema de logística de bens, cada um do requisito ao deploy.',
    ],
    period: 'Mai 2023 – Atual',
    employment: 'Contrato, depois tempo integral',
    location: 'Rio de Janeiro · Híbrido',
    current: true,
    stack: [
      'Node.js',
      'Express',
      'TypeScript',
      'React',
      'PHP',
      'Python',
      'PostgreSQL',
      'MongoDB',
      'LDAP/SSO',
      'Docker',
      'CI/CD',
    ],
    translations: {
      en: {
        role: 'Software Engineer',
        line: "I build the systems state auditors and civil servants use every day. Lately I'm proudest of the assistant that answers over the agency's documents and shows where each answer came from.",
        highlights: [
          'Migrated the audit system from PHP to Node.js, React and TypeScript without stopping the operation: deploy dropped from 45 to 8 minutes, 500k+ requests in daily use.',
          'Built the internal AI assistant pipeline: Apache Tika OCR, OpenAI embeddings, Qdrant search with a relevance threshold and source citations.',
          'Built the SHA-256 document signer, LDAP/SSO (~500 servers), the events platform and the asset-logistics system, each from requirement to deploy.',
        ],
        period: 'May 2023 – Present',
        employment: 'Contract, then full-time',
        location: 'Rio de Janeiro · Hybrid',
      },
    },
  },
  {
    key: 'eds',
    company: 'Extreme Digital Solutions',
    role: 'Consultor de Software',
    line: 'Ajuda a times de jurídico e auditoria a tirar sistemas antigos do papel e colocá-los para rodar na web.',
    highlights: [
      'Levantei requisitos direto com o órgão e traduzi decretos e normas em telas, APIs e modelo de dados.',
      'Refatorei bases legadas e queries lentas e integrei sistemas antigos a aplicações web modernas, sem reescrita arriscada.',
      'Montei ambientes Docker e pipelines de CI/CD, tirando o build manual do caminho.',
    ],
    period: 'Mar 2025 – Set 2026',
    employment: 'Contrato, simultâneo',
    location: 'Rio de Janeiro · Híbrido',
    stack: ['PHP', 'Python', 'Node.js', 'TypeScript', 'React', 'MySQL', 'Docker', 'CI/CD'],
    translations: {
      en: {
        role: 'Software Consultant',
        line: 'Helping legal and audit teams move old systems off paper and onto the web.',
        highlights: [
          'Gathered requirements directly with the agency and translated decrees and regulations into screens, APIs and the data model.',
          'Refactored legacy databases and slow queries and integrated old systems with modern web apps, without a risky rewrite.',
          'Set up Docker environments and CI/CD pipelines so build and deploy stopped being manual.',
        ],
        period: 'Mar 2025 – Sep 2026',
        employment: 'Contract, concurrent',
        location: 'Rio de Janeiro · Hybrid',
      },
    },
  },
  {
    key: 'cursology',
    company: 'Cursology',
    role: 'Desenvolvedor Front-End',
    line: 'Machine de infoprodutos: checkout, catálogo, player, certificado e app.',
    highlights: [
      'Front-end de marketplace de cursos por assinatura em Next.js, React e TypeScript.',
      'Customizei o checkout de pagamento de ponta a ponta, com erro, retry e confirmação.',
      'Player de vídeo próprio e módulos white-label para o mesmo produto em marcas diferentes.',
    ],
    period: 'Mar 2026 – Set 2026',
    employment: 'Contrato, simultâneo',
    location: 'Brasil · Remoto',
    stack: ['Next.js', 'React', 'TypeScript', 'GraphQL', 'Stencil', 'Nx'],
    translations: {
      en: {
        role: 'Front-End Developer',
        line: 'Infoproduct marketplace: checkout, catalog, player, certificate and app.',
        highlights: [
          'Front-end of a subscription course marketplace in Next.js, React and TypeScript.',
          'Customized the payment checkout end to end, with error, retry and confirmation.',
          'Custom video player and white-label modules for the same product under different brands.',
        ],
        period: 'Mar 2026 – Sep 2026',
        employment: 'Contract, concurrent',
        location: 'Brazil · Remote',
      },
    },
  },
  {
    key: 'proraiz',
    company: 'ProRaiz Sistema de Ensino',
    role: 'Desenvolvedor Front-End',
    line: 'Cuidei do front-end da plataforma que mais de 30 mil alunos usam para estudar. O dia rendia mais quando o build ficava mais rápido.',
    highlights: [
      'Liderei o front-end de uma plataforma com 30 mil+ alunos ativos, do backlog ao release.',
      'Migrei módulos legados para React, Next.js e TypeScript e reduzi o tempo de build em 40%.',
      'Mentorei estagiários e juniores com pair programming e code review.',
    ],
    period: 'Jun 2024 – Dez 2025',
    employment: 'Contrato, simultâneo',
    location: 'Brasil · Remoto',
    stack: ['React', 'Next.js', 'TypeScript', 'Styled-components', 'Storybook', 'Node.js', 'Firebase'],
    translations: {
      en: {
        role: 'Front-End Developer',
        line: 'I looked after the front end of the platform more than 30,000 students use to study. Days went better when the build went faster.',
        highlights: [
          'Led front-end on a platform with 30,000+ active students, from backlog to release.',
          'Migrated legacy modules to React, Next.js and TypeScript and cut build time by 40%.',
          'Mentored interns and junior developers with pair programming and code review.',
        ],
        period: 'Jun 2024 – Dec 2025',
        employment: 'Contract, concurrent',
        location: 'Brazil · Remote',
      },
    },
  },
  {
    key: 'prodigio',
    company: 'Prodígio Educação',
    role: 'Desenvolvedor Front-End',
    line: 'Trabalhei nas telas que alunos, professores e gestores usam nos produtos de ensino. Foi onde aprendi React de verdade, um módulo por vez.',
    highlights: [
      'Refiz o admin pedagógico (conteúdo, CRUD, assinaturas) e o player de vídeo próprio.',
      'Migrei módulos legados para a stack React sem quebrar feature em produção.',
      'Integrei módulos e componentes compartilhados entre produtos, cortando código duplicado.',
    ],
    period: 'Jun 2022 – Mar 2025',
    employment: 'Tempo integral',
    location: 'Rio de Janeiro',
    stack: ['React', 'TypeScript', 'JavaScript', 'Firebase', 'REST APIs', 'Styled-components'],
    translations: {
      en: {
        role: 'Front-End Developer',
        line: 'I worked on the screens students, teachers and managers use across the education products. That is where I really learned React, one module at a time.',
        highlights: [
          'Rebuilt the pedagogical admin (content, CRUD, subscriptions) and the custom video player.',
          'Moved legacy modules onto the React stack one module at a time, without breaking production.',
          'Integrated shared modules and components across products, cutting duplicated code.',
        ],
        period: 'Jun 2022 – Mar 2025',
        employment: 'Full-time',
        location: 'Rio de Janeiro',
      },
    },
  },
  // Clientes/produtos de ensino onde o front-end foi feito via Prodígio (LMS white-label).
  // O site mostra a lista de clientes com logo; a linha e as bullets são curtas.
  {
    key: 'proenem',
    company: 'ProEnem',
    role: 'Desenvolvedor Front-End',
    line: 'Plataforma de preparatório do Enem com LMS white-label.',
    highlights: [],
    period: 'Prodígio · 2022–2025',
    employment: 'LMS white-label',
    location: 'Rio de Janeiro',
    stack: ['React', 'Next.js', 'TypeScript'],
    translations: {
      en: {
        role: 'Front-End Developer',
        line: 'Enem prep platform with a white-label LMS.',
        period: 'Prodígio · 2022–2025',
        employment: 'White-label LMS',
        location: 'Rio de Janeiro',
      },
    },
  },
  {
    key: 'eumilitar',
    company: 'ProMilitares',
    role: 'Desenvolvedor Front-End',
    line: 'Preparatório para concursos militares; plataforma white-label da Prodígio.',
    highlights: [],
    period: 'Prodígio · 2022–2025',
    employment: 'LMS white-label',
    location: 'Rio de Janeiro',
    stack: ['React', 'Next.js', 'TypeScript'],
    translations: {
      en: {
        role: 'Front-End Developer',
        line: 'Military exam prep platform; Prodígio white-label LMS.',
        period: 'Prodígio · 2022–2025',
        employment: 'White-label LMS',
        location: 'Rio de Janeiro',
      },
    },
  },
  {
    key: 'promedicina',
    company: 'ProMedicina',
    role: 'Desenvolvedor Front-End',
    line: 'Preparatório para Medicina; plataforma white-label da Prodígio.',
    highlights: [],
    period: 'Prodígio · 2022–2025',
    employment: 'LMS white-label',
    location: 'Rio de Janeiro',
    stack: ['React', 'Next.js', 'TypeScript'],
    translations: {
      en: {
        role: 'Front-End Developer',
        line: 'Medical school prep platform; Prodígio white-label LMS.',
        period: 'Prodígio · 2022–2025',
        employment: 'White-label LMS',
        location: 'Rio de Janeiro',
      },
    },
  },
  {
    key: 'aguia-logistica',
    company: 'Águia Logística',
    role: 'Desenvolvedor Web',
    line: 'Sistema web de logística e transporte.',
    highlights: [],
    period: 'Projeto',
    employment: 'Cliente',
    location: 'Brasil',
    stack: ['React', 'Node.js', 'TypeScript'],
    translations: {
      en: {
        role: 'Web Developer',
        line: 'Web system for logistics and transport.',
        period: 'Project',
        employment: 'Client',
        location: 'Brazil',
      },
    },
  },
  {
    key: 'bittencourt',
    company: 'Breda e Bittencourt Advogados',
    role: 'Desenvolvedor Web',
    line: 'Site e presença digital do escritório.',
    highlights: [],
    period: 'Projeto',
    employment: 'Cliente',
    location: 'Brasil',
    stack: ['React', 'Next.js', 'TypeScript'],
    translations: {
      en: {
        role: 'Web Developer',
        line: 'Website and digital presence for the law firm.',
        period: 'Project',
        employment: 'Client',
        location: 'Brazil',
      },
    },
  },
  {
    key: 'qa',
    company: 'Prodígio Educação',
    role: 'Estagiário de QA / Contribuidor Front-End',
    line: 'Comecei testando e arrumando landing pages. Foi o primeiro contato com o jeito de trabalhar de um produto.',
    highlights: [],
    period: 'Out 2021 – Mai 2022',
    employment: 'Estágio',
    location: 'Rio de Janeiro',
    minor: true,
    stack: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Storybook'],
    translations: {
      en: {
        role: 'QA Intern / Front-End Contributor',
        line: 'I started testing and fixing landing pages. It was my first look at how a product team works.',
        period: 'Oct 2021 – May 2022',
        employment: 'Internship',
        location: 'Rio de Janeiro',
      },
    },
  },
];