/**
 * Camada de texto do site — livro-registro-cartório.
 *
 * PT-BR é a fonte da verdade; o inglês espelha a mesma estrutura. O conteúdo de
 * cada projeto mora junto do dado, em `work.data.ts`. Aqui vive só o texto de
 * interface e os rótulos do mundo: assento, registro, carimbo, termo.
 *
 * Regra editorial: escrever como uma pessoa fala. Frase curta, substantivo
 * concreto, primeira pessoa, sem "impacto", "entrega", "melhoria", "solução",
 * "elevate" ou "seamless".
 */
export type Lang = 'pt-BR' | 'en';

type Capability = { name: string; line: string; tools: string[] };

export type NavCopy = {
  work: string;
  experience: string;
  proof: string;
  credentials: string;
  capabilities: string;
  source: string;
  contact: string;
  switch_language_title: string;
  theme_toggle: string;
  skip_to_content: string;
};

/** O assento de abertura: cargo, frase-assinatura, data/local, carimbo. */
export type CoverCopy = {
  /** Cargo, em uma linha (ex.: "Full Stack Engineer"). */
  role: string;
  /** Nome da margem do assento de abertura. */
  seat_label: string;
  /** A frase-assinatura em Literata. */
  statement: string;
  /** Linha de data e local em mono. */
  dateline: string;
  /** Rótulo do link de contato no fim da folha. */
  cta_contact: string;
  /** Parágrafo de abertura: quem sou, em primeira pessoa. */
  note: string;
  /** Link para os assentos de projetos. */
  cta_work: string;
  /** Texto do carimbo (centro). */
  stamp_center: string;
  /** Texto circular do carimbo. */
  stamp_ring: string;
  /** Ano do carimbo. */
  stamp_year: string;
  /** Rótulo sr-only do carimbo. */
  stamp_alt: string;
  stack_label: string;
};

export type WorkCopy = {
  label: string;
  title: string;
  subtitle: string;
  role_label: string;
  stack_label: string;
  outcome_label: string;
  open_label: string;
  close_label: string;
  gallery_label: string;
  gallery_counter: string;
  gallery_prev: string;
  gallery_next: string;
  seat_prefix: string;
  period_label: string;
  dossier_label: string;
};

type CredentialGroup = { label: string; items: string[] };

export type CredentialsCopy = {
  label: string;
  title: string;
  subtitle: string;
  groups: CredentialGroup[];
};

export type ResultRow = {
  /** O número, em mono tabular. */
  result: string;
  /** O que o número mede. */
  metric: string;
  /** A frase, na voz de quem viveu o sistema. */
  quote: string;
  /** Empresa onde aconteceu. */
  org: string;
  /** Projeto ou sistema, curto. */
  project: string;
};

export type ResultsCopy = {
  label: string;
  title: string;
  subtitle: string;
  rows: ResultRow[];
};

export type CapabilitiesCopy = {
  label: string;
  title: string;
  subtitle: string;
  groups: Capability[];
};

type SourceEntry = { label: string; line: string };
type SourceTreeNode = { path: string; note: string };

export type SourceCopy = {
  label: string;
  title: string;
  subtitle: string;
  entries: SourceEntry[];
  repo_label: string;
  repo_visibility: string;
  repo_stack: string;
  tree_label: string;
  tree: SourceTreeNode[];
  cta: string;
  readme_note: string;
};

export type ContactCopy = {
  label: string;
  title: string;
  subtitle: string;
  channels_label: string;
  email_label: string;
  form: {
    name: string;
    name_ph: string;
    email: string;
    email_ph: string;
    subject: string;
    subject_ph: string;
    message: string;
    message_ph: string;
    submit: string;
    sending: string;
    success_title: string;
    success_body: string;
    success_again: string;
    error: string;
    required: string;
  };
};

export type SummaryCopy = {
  label: string;
  title: string;
  intro: string;
  clients_label: string;
  clients: string;
  stack_label: string;
  stack: string;
  education_label: string;
  education: string;
  where_label: string;
  where: string;
  langs_label: string;
  langs: string;
};

export type FooterCopy = {
  label: string;
  role: string;
  location: string;
  nav_label: string;
  channels_label: string;
  back_to_top: string;
  made_label: string;
  made_line: string;
};

export type LangDictionary = {
  nav: NavCopy;
  cover: CoverCopy;
  work: WorkCopy;
  credentials: CredentialsCopy;
  proof: ResultsCopy;
  capabilities: CapabilitiesCopy;
  source: SourceCopy;
  contact: ContactCopy;
  clients: string;
  footer: FooterCopy;
  summary: SummaryCopy;
};

export const dictionary: Record<Lang, LangDictionary> = {
  'pt-BR': {
    nav: {
      work: 'Projetos',
      experience: 'Empresas',
      proof: 'Resultados',
      credentials: 'Formação',
      capabilities: 'Stack',
      source: 'Código',
      contact: 'Contato',
      switch_language_title: 'Mudar para inglês',
      theme_toggle: 'Trocar tema',
      skip_to_content: 'Ir para o conteúdo',
    },
    cover: {
      role: 'Full Stack & AI Engineer · Node.js, TypeScript, React, AWS, Docker',
      seat_label: '',
      statement: 'Sistemas internos em produção, da infraestrutura ao produto. Node.js, TypeScript, React, AWS e IA que roda todo dia.',
      dateline: 'Rio de Janeiro · UTC−3 · remoto',
      cta_contact: 'Falar comigo',
      note: 'Sou full-stack há 5 anos e cuido do sistema da infraestrutura ao produto. Hoje, na Controladoria-Geral do Estado do Rio de Janeiro, migrei o sistema de auditoria de PHP para Node.js com React e TypeScript sem parar a operação — o deploy caiu de 45 para 8 minutos. Construí o pipeline do assistente de IA interno (Tika, embeddings OpenAI, Qdrant, citação da fonte), o assinador de documentos com SHA-256 e a autenticação LDAP/SSO usada por cerca de 500 servidores. Fora do trabalho, construo e opero meus próprios produtos: um SaaS com assinaturas pagas e uma extensão na Chrome Web Store.',
      cta_work: 'Ver as empresas',
      stamp_center: 'EM PRODUÇÃO',
      stamp_ring: 'REGISTRO · ABEL MAGNAGO · SISTEMAS EM PRODUÇÃO · ',
      stamp_year: '2026',
      stamp_alt: 'Carimbo: registro de Abel Magnago, sistemas em produção, 2026',
      stack_label: 'Stack do dia a dia',
    },
    work: {
      label: 'Projetos',
      title: 'Projetos',
      subtitle: 'Coisas que construí e que estão no ar. Abra para ver o problema, o que eu fiz e o resultado.',
      role_label: 'O que eu fiz',
      stack_label: 'Stack',
      outcome_label: 'Resultado',
      open_label: 'Ver detalhes',
      close_label: 'Fechar',
      gallery_label: 'Telas',
      gallery_counter: 'de',
      gallery_prev: 'Tela anterior',
      gallery_next: 'Próxima tela',
      seat_prefix: '',
      period_label: 'Período',
      dossier_label: 'Ver detalhes',
    },
    credentials: {
      label: 'Formação',
      title: 'Formação',
      subtitle: 'Cursos, certificados e idiomas, com a instituição e a data.',
      groups: [
        {
          label: 'Certificados',
          items: [
            'Certificado em IA e Transformação Digital no Governo, Saïd Business School, Universidade de Oxford (2026)',
            '7 badges de conhecimento AWS: Serverless, Compute, Networking Core, Object Storage, Data Migration, Cloud Essentials e AI-Driven Development Lifecycle (2026)',
            'AWS Essentials, JStack (2025)',
          ],
        },
        {
          label: 'Formação acadêmica',
          items: [
            'Tecnólogo (CST) em Análise e Desenvolvimento de Sistemas, Universidade Unigranrio | Afya (2021–2023)',
          ],
        },
        {
          label: 'Idiomas',
          items: ['Português (nativo)', 'Inglês (profissional)'],
        },
      ],
    },
    proof: {
      label: 'Resultados',
      title: 'O que mudou',
      subtitle: 'Números de sistemas que estão em produção, com o antes e o depois de cada um.',
      rows: [
        {
          result: '45 → 8 min',
          metric: 'Tempo de deploy',
          quote:
            'Migrei o sistema de auditoria de PHP para Node.js sem parar a operação. O deploy caiu de 45 para 8 minutos.',
          org: 'Controladoria-Geral do Estado do Rio de Janeiro',
          project: 'Sistema de auditoria',
        },
        {
          result: '500 mil+',
          metric: 'Requisições por dia',
          quote:
            'A mesma plataforma virou o dia a dia de auditoria, jurídico, controladoria e ouvidoria — no mesmo dado.',
          org: 'Controladoria-Geral do Estado do Rio de Janeiro',
          project: 'Sistema de auditoria',
        },
        {
          result: '−40%',
          metric: 'Tempo de build',
          quote:
            'Liderei o front-end de uma plataforma com mais de 30 mil alunos ativos e migrei os módulos legados, um por vez.',
          org: 'ProRaiz Sistema de Ensino',
          project: 'Plataforma de ensino',
        },
        {
          result: '~500',
          metric: 'Servidores em LDAP/SSO',
          quote:
            'Autenticação única do órgão, do requisito ao deploy. Um login para todos os sistemas.',
          org: 'Controladoria-Geral do Estado do Rio de Janeiro',
          project: 'LDAP/SSO',
        },
        {
          result: 'cita a fonte',
          metric: 'Assistente de IA',
          quote:
            'O assistente responde sobre os documentos internos e mostra o arquivo de onde tirou a resposta.',
          org: 'Controladoria-Geral do Estado do Rio de Janeiro',
          project: 'Assistente de IA',
        },
        {
          result: '4 áreas',
          metric: 'No mesmo dado',
          quote:
            'Auditoria, jurídico, controladoria e ouvidoria passaram a usar o mesmo registro — cada um via o pedaço que precisava.',
          org: 'Controladoria-Geral do Estado do Rio de Janeiro',
          project: 'Sistema de auditoria',
        },
      ],
    },
    capabilities: {
      label: 'Stack',
      title: 'Stack',
      subtitle: 'O que eu uso no dia a dia, por área.',
      groups: [
        {
          name: 'Interface',
          line: 'React, Next.js e TypeScript. Tela rápida em conexão ruim e que funciona no teclado.',
          tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Styled-components', 'Storybook', 'Vite'],
        },
        {
          name: 'IA',
          line: 'Uso IA todo dia, em cima de código que eu escrevo e reviso. No trabalho, fiz a busca e os limites de um assistente que responde sobre documentos internos. Também escrevi meu próprio agente de código.',
          tools: ['LLMs', 'RAG', 'Qdrant', 'MCP', 'Agentes de código', 'Node.js', 'TypeScript'],
        },
        {
          name: 'Back-end',
          line: 'API, autenticação e integração com sistemas que já existem.',
          tools: ['Node.js', 'Express', 'REST', 'OpenAPI/Swagger', 'WebSockets', 'SOAP', 'JWT', 'OAuth', 'LDAP/SSO', 'Zod', 'Joi', 'PHP', 'Python'],
        },
        {
          name: 'Dados',
          line: 'Banco desenhado para quem vai ler o dado depois.',
          tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB', 'Modelagem de dados'],
        },
        {
          name: 'Cloud',
          line: 'Deploy na AWS com Docker e pipeline. Log desde o primeiro release.',
          tools: ['AWS (Lambda, S3, CloudFront, Route 53, Cognito, SQS, CloudFormation)', 'Serverless Framework', 'Docker', 'GitHub Actions', 'CI/CD'],
        },
        {
          name: 'Qualidade',
          line: 'Teste com banco real, revisão de código e combinado escrito.',
          tools: ['Jest', 'Supertest', 'Testes de integração', 'ESLint', 'Prettier', 'Code review', 'Pair programming', 'Scrum'],
        },
      ],
    },
    source: {
      label: 'Código',
      title: 'O código deste site',
      subtitle:
        'A página, a API, a infraestrutura e o painel estão no mesmo repositório público. Dá para conferir tudo o que este site diz.',
      entries: [
        {
          label: 'Página',
          line: 'Next.js 15 com export estático. Sem servidor de aplicação: o HTML sai do build e vive no S3.',
        },
        {
          label: 'API',
          line: 'Cinco funções Lambda em Node.js. O formulário grava no DynamoDB antes de tentar o e-mail, então o lead não se perde se o SES falhar.',
        },
        {
          label: 'Infra',
          line: 'CloudFormation escrito como recursos do Serverless Framework: CloudFront, API Gateway, tabelas, Cognito, S3 e DNS no mesmo deploy.',
        },
        {
          label: 'Painel',
          line: 'Login no Cognito com TOTP obrigatório. As rotas de admin são barradas no API Gateway antes de chegar na função.',
        },
        {
          label: 'IA',
          line: 'Desde 2025 uso IA no terminal: Claude, Copilot, Qwen, DeepSeek, MiniMax. Reviso e reescrevo o que entra.',
        },
      ],
      repo_label: 'Repositório',
      repo_visibility: 'Público',
      repo_stack: 'Next.js · TypeScript · Node.js · Serverless Framework · AWS',
      tree_label: 'O que tem dentro',
      tree: [
        { path: 'src/', note: 'interface, seções e textos' },
        { path: 'backend/', note: 'Lambda do contato, das métricas e do painel' },
        { path: 'sls/', note: 'CloudFront, DNS, S3, tabelas e Cognito' },
        { path: 'scripts/', note: 'build, publicação e admin' },
      ],
      cta: 'Abrir no GitHub',
      readme_note:
        'O README tem a arquitetura e o porquê de cada serviço. Começaria por ele.',
    },
    clients: 'Clientes e parceiros',
    contact: {
      label: 'Contato',
      title: 'Vamos conversar.',
      subtitle: 'Me conta o que você precisa, o prazo e o contexto. Respondo em até um dia útil.',
      channels_label: 'Canais',
      email_label: 'E-mail',
      form: {
        name: 'Nome',
        name_ph: 'Como devo te chamar',
        email: 'E-mail',
        email_ph: 'voce@empresa.com',
        subject: 'Assunto',
        subject_ph: 'Projeto, dúvida ou só um oi',
        message: 'Mensagem',
        message_ph: 'Contexto, prazo, o que tiver.',
        submit: 'Enviar mensagem',
        sending: 'Enviando…',
        success_title: 'Recebido.',
        success_body: 'Sua mensagem chegou. Respondo no e-mail que você deixou, em até um dia útil.',
        success_again: 'Enviar outra mensagem',
        error: 'Não deu para enviar agora. Tenta de novo ou me chama em um dos canais ao lado.',
        required: 'Preciso de nome, um e-mail válido e uma mensagem com pelo menos 10 caracteres.',
      },
    },
    summary: {
      label: 'Ficha',
      title: 'Em resumo',
      intro: 'Abel Magnago é engenheiro de software full stack no Rio de Janeiro. Construiu e opera sistemas internos e regulados para governo, educação, jurídico e logística — da infraestrutura ao produto, com IA aplicada em produção.',
      clients_label: 'Onde construí',
      clients: 'Controladoria-Geral do Estado do Rio de Janeiro (CGE-RJ), Extreme Digital Solutions, ProRaiz Sistema de Ensino, Cursology, Prodígio Educação, ProEnem, ProMilitares, ProMedicina, Águia Logística, Breda e Bittencourt Advogados, Raiz Educação.',
      stack_label: 'Stack',
      stack: 'Node.js, TypeScript, Express, React, Next.js, Tailwind CSS, PostgreSQL, MongoDB, DynamoDB, MySQL, AWS (Lambda, S3, CloudFront, Route 53, Cognito, SQS, CloudFormation), Serverless Framework, Docker, GitHub Actions, PHP, Python, LDAP/SSO, RAG, Qdrant, embeddings, LLM Guardrails.',
      education_label: 'Formação',
      education: 'Certificado em IA e Transformação Digital no Governo pela Saïd Business School, Universidade de Oxford (2026); 7 badges de conhecimento AWS (2026); AWS Essentials (JStack, 2025); Tecnólogo em Análise e Desenvolvimento de Sistemas pela Universidade Unigranrio | Afya (2021–2023).',
      where_label: 'Onde',
      where: 'Duque de Caxias · Rio de Janeiro, Brasil. Atuação remota e híbrida.',
      langs_label: 'Idiomas',
      langs: 'Português (nativo), inglês (profissional).',
    },
    footer: {
      label: '',
      role: 'Full Stack & AI Engineer',
      location: 'Duque de Caxias · Rio de Janeiro',
      nav_label: 'Navegar',
      channels_label: 'Links',
      back_to_top: 'Voltar ao topo',
      made_label: '',
      made_line: 'Feito por Abel Magnago em Next.js + AWS.',
    },
  },

  en: {
    nav: {
      work: 'Projects',
      experience: 'Companies',
      proof: 'Results',
      credentials: 'Education',
      capabilities: 'Stack',
      source: 'Code',
      contact: 'Contact',
      switch_language_title: 'Switch to Portuguese',
      theme_toggle: 'Toggle theme',
      skip_to_content: 'Skip to content',
    },
    cover: {
      role: 'Full Stack & AI Engineer · Node.js, TypeScript, React, AWS, Docker',
      seat_label: '',
      statement: 'Internal systems in production, from infrastructure to product. Node.js, TypeScript, React, AWS and AI that ships every day.',
      dateline: 'Rio de Janeiro · UTC−3 · remote',
      cta_contact: 'Get in touch',
      note: 'I am a full-stack engineer with 5 years of experience, and I own systems from infrastructure to product. Today, at the Rio de Janeiro State Comptroller\'s Office, I migrated an audit system from PHP to Node.js with React and TypeScript without stopping the operation — deploy dropped from 45 minutes to 8. I built the retrieval pipeline of the internal AI assistant (Apache Tika, OpenAI embeddings, Qdrant, source citations), the SHA-256 document signer and the LDAP/SSO authentication used by around 500 servers. Outside work I build and run my own products: a SaaS with paid subscriptions and a Chrome Web Store extension.',
      cta_work: 'See the companies',
      stamp_center: 'IN PRODUCTION',
      stamp_ring: 'RECORD · ABEL MAGNAGO · SYSTEMS IN PRODUCTION · ',
      stamp_year: '2026',
      stamp_alt: 'Stamp: Abel Magnago record, systems in production, 2026',
      stack_label: 'Stack, day to day',
    },
    work: {
      label: 'Projects',
      title: 'Projects',
      subtitle: 'Things I built that are live. Open one to see the problem, what I did and the result.',
      role_label: 'What I did',
      stack_label: 'Stack',
      outcome_label: 'Result',
      open_label: 'See details',
      close_label: 'Close',
      gallery_label: 'Screens',
      gallery_counter: 'of',
      gallery_prev: 'Previous screen',
      gallery_next: 'Next screen',
      seat_prefix: '',
      period_label: 'Period',
      dossier_label: 'See details',
    },
    credentials: {
      label: 'Education',
      title: 'Education',
      subtitle: 'Courses, certificates and languages, with the institution and the date.',
      groups: [
        {
          label: 'Certificates',
          items: [
            'Certificate in AI and Digital Transformation in Government, Saïd Business School, University of Oxford (2026)',
            '7 AWS Knowledge badges: Serverless, Compute, Networking Core, Object Storage, Data Migration, Cloud Essentials and AI-Driven Development Lifecycle (2026)',
            'AWS Essentials, JStack (2025)',
          ],
        },
        {
          label: 'Degree',
          items: [
            'Associate Degree (CST) in Systems Analysis and Development, Universidade Unigranrio | Afya (2021–2023)',
          ],
        },
        {
          label: 'Languages',
          items: ['Portuguese (native)', 'English (professional)'],
        },
      ],
    },
    proof: {
      label: 'Results',
      title: 'What changed',
      subtitle: 'Numbers from systems in production, with the before and after of each one.',
      rows: [
        {
          result: '45 → 8 min',
          metric: 'Deploy time',
          quote:
            'I migrated the audit system from PHP to Node.js without stopping operations. Deploy dropped from 45 to 8 minutes.',
          org: 'Rio de Janeiro State Comptroller\'s Office',
          project: 'Audit system',
        },
        {
          result: '500k+',
          metric: 'Requests per day',
          quote:
            'The same platform became the daily record for audit, legal, comptroller and ombudsman — one shared source.',
          org: 'Rio de Janeiro State Comptroller\'s Office',
          project: 'Audit system',
        },
        {
          result: '−40%',
          metric: 'Build time',
          quote:
            'I led the front end of a platform with more than 30,000 active students and migrated the legacy modules one by one.',
          org: 'ProRaiz Sistema de Ensino',
          project: 'Education platform',
        },
        {
          result: '~500',
          metric: 'Servers on LDAP/SSO',
          quote:
            'Single sign-on for the agency, from requirement to deploy. One login for every system.',
          org: 'Rio de Janeiro State Comptroller\'s Office',
          project: 'LDAP/SSO',
        },
        {
          result: 'cites the source',
          metric: 'AI assistant',
          quote:
            'The assistant answers over internal documents and shows the file the answer came from.',
          org: 'Rio de Janeiro State Comptroller\'s Office',
          project: 'AI assistant',
        },
        {
          result: '4 departments',
          metric: 'One record',
          quote:
            'Audit, legal, comptroller and ombudsman started using the same record — each one seeing the part it needed.',
          org: 'Rio de Janeiro State Comptroller\'s Office',
          project: 'Audit system',
        },
      ],
    },
    capabilities: {
      label: 'Stack',
      title: 'Stack',
      subtitle: 'What I use day to day, by area.',
      groups: [
        {
          name: 'Interface',
          line: 'React, Next.js and TypeScript. Screens that load fast on a bad connection and work from the keyboard.',
          tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Styled-components', 'Storybook', 'Vite'],
        },
        {
          name: 'AI',
          line: 'I use AI every day, on code I write and review myself. At work I built the retrieval and guardrails of an assistant that answers over internal documents. I also wrote my own coding agent.',
          tools: ['LLMs', 'RAG', 'Qdrant', 'MCP', 'Coding agents', 'Node.js', 'TypeScript'],
        },
        {
          name: 'Backend',
          line: 'APIs, authentication and integration with systems that already exist.',
          tools: ['Node.js', 'Express', 'REST', 'OpenAPI/Swagger', 'WebSockets', 'SOAP', 'JWT', 'OAuth', 'LDAP/SSO', 'Zod', 'Joi', 'PHP', 'Python'],
        },
        {
          name: 'Data',
          line: 'Modelled for whoever reads the data later.',
          tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB', 'Data modelling'],
        },
        {
          name: 'Cloud',
          line: 'Deploys on AWS with Docker and a pipeline. Logs from the first release.',
          tools: ['AWS (Lambda, S3, CloudFront, Route 53, Cognito, SQS, CloudFormation)', 'Serverless Framework', 'Docker', 'GitHub Actions', 'CI/CD'],
        },
        {
          name: 'Quality',
          line: 'Tests against a real database, code review, and decisions written down.',
          tools: ['Jest', 'Supertest', 'Integration testing', 'ESLint', 'Prettier', 'Code review', 'Pair programming', 'Scrum'],
        },
      ],
    },
    source: {
      label: 'Code',
      title: "This site's code",
      subtitle:
        'The page, the API, the infrastructure and the panel live in one public repository. Everything this site claims can be read there.',
      entries: [
        {
          label: 'Page',
          line: 'Next.js 15 as a static export. No application server: the HTML comes out of the build and lives in S3.',
        },
        {
          label: 'API',
          line: 'Five Node.js Lambda functions. The contact form writes to DynamoDB before trying the e-mail, so a lead survives an SES failure.',
        },
        {
          label: 'Infra',
          line: 'CloudFormation written as Serverless Framework resources: CloudFront, API Gateway, tables, Cognito, S3 and DNS in one deploy.',
        },
        {
          label: 'Panel',
          line: 'Cognito login with mandatory TOTP. API Gateway blocks the admin routes before they reach the function.',
        },
        {
          label: 'AI',
          line: 'Since 2025 I use AI from the terminal: Claude, Copilot, Qwen, DeepSeek, MiniMax. I review and rewrite what goes in.',
        },
      ],
      repo_label: 'Repository',
      repo_visibility: 'Public',
      repo_stack: 'Next.js · TypeScript · Node.js · Serverless Framework · AWS',
      tree_label: 'What is inside',
      tree: [
        { path: 'src/', note: 'interface, sections and copy' },
        { path: 'backend/', note: 'contact, analytics and admin Lambdas' },
        { path: 'sls/', note: 'CloudFront, DNS, S3, tables and Cognito' },
        { path: 'scripts/', note: 'build, publish and admin' },
      ],
      cta: 'Open on GitHub',
      readme_note:
        'The README has the architecture and the reason for each service. It is where I would start.',
    },
    clients: 'Clients and partners',
    contact: {
      label: 'Contact',
      title: "Let's talk.",
      subtitle: 'Tell me what you need, the deadline and the context. I reply within one business day.',
      channels_label: 'Channels',
      email_label: 'Email',
      form: {
        name: 'Name',
        name_ph: 'What should I call you',
        email: 'Email',
        email_ph: 'you@company.com',
        subject: 'Subject',
        subject_ph: 'A project, a question, or just to say hi',
        message: 'Message',
        message_ph: 'Context, deadline, whatever you have.',
        submit: 'Send message',
        sending: 'Sending…',
        success_title: 'Got it.',
        success_body: "Your message landed. I'll reply to the email you left, within one business day.",
        success_again: 'Send another message',
        error: "Couldn't send it just now. Try again or reach me on one of the channels beside this form.",
        required: 'I need a name, a valid email, and a message of at least 10 characters.',
      },
    },
    summary: {
      label: 'Record',
      title: 'In short',
      intro: 'Abel Magnago is a full-stack software engineer in Rio de Janeiro. He builds and runs internal and regulated systems for government, education, legal and logistics — from infrastructure to product, with AI in production.',
      clients_label: 'Where I built',
      clients: "Rio de Janeiro State Comptroller's Office (CGE-RJ), Extreme Digital Solutions, ProRaiz Sistema de Ensino, Cursology, Prodígio Educação, ProEnem, ProMilitares, ProMedicina, Águia Logística, Breda e Bittencourt Advogados, Raiz Educação.",
      stack_label: 'Stack',
      stack: 'Node.js, TypeScript, Express, React, Next.js, Tailwind CSS, PostgreSQL, MongoDB, DynamoDB, MySQL, AWS (Lambda, S3, CloudFront, Route 53, Cognito, SQS, CloudFormation), Serverless Framework, Docker, GitHub Actions, PHP, Python, LDAP/SSO, RAG, Qdrant, embeddings, LLM Guardrails.',
      education_label: 'Education',
      education: 'Certificate in AI and Digital Transformation in Government, Saïd Business School, University of Oxford (2026); 7 AWS knowledge badges (2026); AWS Essentials (JStack, 2025); Technologist in Systems Analysis and Development, Universidade Unigranrio | Afya (2021–2023).',
      where_label: 'Where',
      where: 'Duque de Caxias · Rio de Janeiro, Brazil. Remote and hybrid work.',
      langs_label: 'Languages',
      langs: 'Portuguese (native), English (professional).',
    },
    footer: {
      label: '',
      role: 'Full Stack & AI Engineer',
      location: 'Duque de Caxias · Rio de Janeiro',
      nav_label: 'Navigate',
      channels_label: 'Signatures',
      back_to_top: 'Back to top',
      made_label: '',
      made_line: 'Opened, written and checked by Abel Magnago.',
    },
  },
};
