# Surface — Abel Magnago portfolio (home)

## Scope

- Mode: **Experience** (portfólio — o artefato lidera, a moldura recua),
  com primária de ação de contato no fim do caminho.
- Audience: mix — founders/CTOs de PMEs, recrutadores/tech leads e empresas
  reguladas (governo, jurídico, educação).
- Primary action: contato direto (e-mail visível, sem formulário como porta
  única). Secundária: abrir o dossiê de cada projeto; terciária: GitHub.
- Constraints: rotas `/pt` e `/` (EN); export estático (`out/`) para AWS;
  SEO/ATS (JSON-LD, metadata, copy sr-only); painel admin e endpoints de
  lead existentes; tour de decisões (driver.js); WCAG AA;
  `prefers-reduced-motion`; sem foto pessoal, sem download de CV.

## Direction contract

**THESIS:** O portfólio como **livro de registro**: o Abel não descreve o
que sabe — está *registrado* o que fez. Quem contrata engenharia de sistemas
regulados vive de assento, rastro e verificabilidade; a página adota o
sistema visual do registro (papel pautado, colunas com régua, margem,
carimbo) e recusa os dois defaults da categoria: o portfólio de dev
quase-preto + mono + tags de versão, e o editorial revival de IA (creme +
serifa fina + terracota). Um assento registrado não é reivindicação; é fato.

**OWN-WORLD:** Papel frio de sulfite (`#F7F5F0` light / `#16181B` dark,
não-creme, não-quase-preto), tinta preta de registro, pauta azul de guia
(`repeating-linear-gradient`, sem fios de 1px sobre fundo escuro), margem
vermelha de registro à esquerda como fio estrutural persistente, e **um só**
acento de ação — o vermelho-almagre do carimbo — reservado a: carimbo,
estados ativos e contato. Sem raio, sem sombra, sem gradiente decorativo.
Tipografia: **Archivo** (grotesk contemporânea, display e corpo, variável,
com Archivo Expanded no nome) + **Literata** *apenas* como voz do assento —
o texto registrado —, com **Spline Sans Mono** reservado a datas e números
tabulares. Literata e não Fraunces/Playfair (faces-default vetadas pela
skill): é uma serifa de livro feita para leitura longa, com o mesmo caráter
de assento. Nenhuma cor secundária: hierarquia por peso, escala e pauta.
**STORY:** O visitante abre o livro (primeiro viewport: o carimbo cai no
assento de abertura — "sistemas internos e regulados em produção, de ponta a
ponta" — e o contato carimbado ao lado). Folheia os **assentos de projetos**:
cada case real como um lançamento no livro — objeto, período, decisão e
resultado com número verificável (45→8 min, 500k+ req, 30k+ alunos, −40%
build, ~500 servidores). Segue para a **ficha do titular** (experiência como
lançamentos cronológicos) e fecha com **o carimbo de contato** — e-mail como
única ação primária. Crer: "este registro existe, posso verificar"; agir:
escrever para o Abel.

**FIRST VIEWPORT:** A página **é** uma página do livro, ocupando a dobra
inteira: papel sulfite com pauta azul de guia; margem vermelha fina à
esquerda com o índice do assento ("Assento nº 1 — Abertura"); no centro, o
assento de abertura escrito à mão tipográfica: "ABEL MAGNAGO" em Archivo
Expanded e a frase-assinatura em Literata regular grande — "Sistemas internos
e regulados em produção, de ponta a ponta." Abaixo, linha de data e local
("Rio de Janeiro · registro corrente"). No canto inferior direito, **o
carimbo** (SVG autoral, duplo anel, texto circular "REGISTRO · ABEL MAGNAGO ·
SISTEMAS EM PRODUÇÃO ·", ao centro "EM PRODUÇÃO" + ano) que **desce e assenta
com rotação de ~7°** na carga — o único momento orquestrado da página, com
`prefers-reduced-motion` o colocando estático. Ação primária (contato) é um
link tipográfico na margem inferior, sublinhado com o vermelho de carimbo.

**FORM:** `livro-registro-cartorio` — hand local derivada do universo de
quem contrata engenharia de sistemas regulados; seed: `3f9a1c7e`; dealt
`livro-registro-cartorio` (alternativas na ordem do sorteio:
`prancha-asbuilt`, `calcadao-onda`, `concretismo-poema`, `planta-cadastral-rio`,
`modulo-azulejo-athos`, `diario-oficial-gazeta`).

**FINISH:** "unreviewed and undocumented is unfinished; this build ends
with the finish review, the verdict, and DESIGN.md."
