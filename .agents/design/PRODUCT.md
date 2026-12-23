# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Um mix: founders/CTOs de empresas pequenas e médias, recrutadores e tech
leads, e empresas reguladas (governo/jurídico/saúde) que precisam de sistemas
internos. Estão decidindo se valem a pena contratar o Abel ou chamá-lo para
conversar. O caso de uso é o próprio portfólio: um lugar para conferir se ele
constrói sistemas de ponta a ponta e aplica IA em produção.

## Product Purpose

Portfólio pessoal de Abel Magnago, Full Stack Engineer no Rio de Janeiro.
Existe para mostrar autoridade técnica: que ele pensa como fundador e constrói
sistemas críticos de infraestrutura a produto. O sucesso é o visitante sair
com uma imagem clara do trabalho e com vontade de entrar em contato.

## Positioning

A combinação de sistemas internos e regulados em produção (governo, jurídico,
educação), AWS serverless, e IA aplicada no cotidiano de engenharia — não como
discurso, mas como parte do fluxo de trabalho.

## Operating Context

Quem avalia lê no celular ou no desktop, muitas vezes durante uma triagem
rápida, antes de conferir o LinkedIn ou o GitHub. O site é bilíngue (PT e EN),
exportado estático para AWS, e mantém SEO/ATS (JSON-LD, metadata, copy
sr-only) e um painel admin existente.

## Capabilities and Constraints

- Rotas `/pt` e `/` (EN), export estático em `out/` para AWS S3/CloudFront.
- SEO/ATS: metadata, JSON-LD, conteúdo acessível a leitor de tela.
- Painel administrativo existente e endpoints de contato/leads.
- O conteúdo real está em `src/library/utils/dictionary.ts`,
  `src/library/sections/work.data.ts` e `experience.data.ts`.
- O site tem um tour de decisões (driver.js) que explica escolhas.
- Ação primária no primeiro viewport: contato direto.
- Sem foto pessoal e sem download de CV: o site vive do trabalho e do
  contato, não de um currículo genérico.
- Restrições de infraestrutura: Next.js configurado para export estático;
  não introduzir API server-side que quebre o export.

## Brand Commitments

- Nome: Abel Magnago. Papel público: Full Stack Engineer.
- Voz: direta, técnica, sem marketing vazio; primeira pessoa.
- Assets: retratos próprios (portrait-4x5 / portrait-square), case studies
  reais com números verificáveis.
- Público e decisor: mix (founders, recrutadores, empresas reguladas).

## Evidence on Hand

- `src/library/sections/work.data.ts` — 6 cases reais com dossiê.
- `src/library/sections/experience.data.ts` — histórico profissional.
- `src/library/utils/dictionary.ts` — toda a copy em PT e EN.
- Números citados na página: 45→8 min de deploy, 500k+ requisições, 30k+
  alunos, −40% no build, ~500 servidores via LDAP/SSO. Foram usados como
  proof band; não há planilha anexada.

## Product Principles

1. Mostrar o trabalho, não descrevê-lo.
2. Autoridade vem de fatos verificáveis, não de adjetivos.
3. IA aplicada é parte do método de engenharia, não uma seção decorativa.
4. O contato é o fim do caminho; tudo deve levar até ele.
5. Conteúdo real; demo/testemunho inventado não existe.

## Accessibility & Inclusion

- WCAG AA (contraste, foco de teclado, alvos de toque ≥44px no mobile).
- Navigation and content remain readable without JavaScript.
- Respeitar `prefers-reduced-motion`.
