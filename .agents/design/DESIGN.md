# Design — Livro-registro-cartório

<!-- world: livro-registro-cartório, seed 3f9a1c7e, hand local -->

## Tokens

| token | Light (padrão) | Dark |
|---|---|---|
| `--paper` | `#f7f5f0` (sulfite frio) | `#16181b` |
| `--paper-raised` | `#ffffff` | `#1e2126` |
| `--paper-elevated` | `#efebe2` | `#23262c` |
| `--ink` / `--ink-strong` | `#1b1d21` / `#111214` | `#e8e7e2` / `#ffffff` |
| `--ink-soft` / `--ink-faint` | `#4a4e55` / `#5f646b` | `#a9acb0` / `#8e9297` |
| `--rule` / `--rule-strong` | `#cdc8bc` / `#a9a499` | `#343841` / `#4b505a` |
| `--guide` (pauta azul) | `#b9c6de` | `#39415a` |
| `--margin-line` (margem) | `#c94f3d` | `#c45441` |
| `--accent` (carimbo/ação) | `#b03a28` | `#e06a55` |

Tema padrão: **claro** (papel sulfite). O escuro continua pelo botão de tema
(`THEME_SCRIPT` grava `light`/`dark` em `<html>`, lembrando a escolha em
`localStorage`; sem escolha, `light`).

Fontes (via `next/font/google`): **Archivo** (display + corpo, variável; nome em
Archivo Expanded com eixo `wdth` 125 via `display-name`), **Literata** (voz do
assento — `seat-text`), **Spline Sans Mono** (datas/períodos/números,
`mono-num` com `tabular-nums`). Sem Space Grotesk, JetBrains Mono, Inter, Plex.

## Como aplicar

- **Papel pautado:** `body` carrega `repeating-linear-gradient` de 1px a cada
  2rem na cor `--guide`. A **margem de registro** é um fio vertical duplo fino
  e persistente à esquerda (`body::before`/`body::after`), em `--margin-line`.
- **Sem raio >2px, sem sombra, sem gradiente decorativo, sem glow**, sem
  `transition: all`. Hovers são sublinhado/cor.
- **Acento único** `--accent`: carimbo, sublinhado do contato, estado ativo e
  hover. Em mais nenhum lugar.
- **Assentos:** seções abrem com o índice do assento na margem (`.seat-mark`)
  e o título ao lado; coluna de conteúdo à direita. Sequência do livro:
  1. Assento nº 1 — Abertura (cover)
  2. Assentos de projetos (work, lista em coluna única, dossiê sob clique)
  3. Ficha do titular (experience, colunas cargo | período | termo)
  4. Termos de verificação (proof: tabela de resultados — medida, antes → depois
     em mono tabular, e onde aconteceu; coluna "onde" desce no celular)
  5. Anexos: Formação, Stack e Código
  6. Carimbo de fecho (contact): convite em Literata, e-mail grande no
     vermelho de carimbo, GitHub/LinkedIn como assinaturas, formulário ao lado,
     carimbo pequeno e estático.
- **Marca (logo):** `<LogoMark />` (`src/library/sections/logo-mark.tsx`) — o
  monograma **AM** desenhado à mão em SVG: o A tem ápice em 36,12 e pernas até
  y=78; o M nasce na perna direita do A e sobe em chevron (62,78 → 71,54 →
  80,30). Régua vermelha sob o baseline em `--accent`. Mesmo desenho no
  favicon (`public/favicon.svg`, adaptativo por `prefers-color-scheme`), nos
  ícones PNG (`icon-192`, `icon-512`, `apple-icon`), no cartão OG e na barra de
  navegação. No hero, o monograma forma um lockup à esquerda do nome em
  `.display-name` (o nome segue em Archivo Expanded). O traço usa
  `currentColor` + `--accent`: lê em claro e escuro.
- **Momento assinatura:** `<Stamp />` — SVG autoral, duplo anel, texto circular
  "REGISTRO · ABEL MAGNAGO · SISTEMAS EM PRODUÇÃO ·", centro "EM PRODUÇÃO" +
  ano; animação única `stamp-drop` (450ms, ease-out, assenta em ~7°); estático
  em `prefers-reduced-motion`.
- **Rodapé:** colofão com assinatura, índice e canais.
- **Tour de decisões:** popover restilizado em papel, quadrado, sem sombra,
  com Archivo e botões em `--accent`.
- **Sem foto pessoal, sem CV/download, sem skill bars, sem screenshots no
  assento, sem vocabulário anterior** (`// 01`, diff, tag-version, status-dot,
  v2027.1, release, changelog).

## Do's / Don'ts

- Do: números verificáveis de `work.data.ts`/`dictionary.ts`, primeira pessoa.
- Do: contraste AA em dark e light, foco visível, alvos de toque ≥44px.
- Don't: cards lado a lado ou grid de métricas; eyebrow ALL-CAPS decorativo;
  `→` colado em link; middle dot em meta (exceto data · local).
- Don't: inventar números, depoimentos ou "trusted by".

## Verificado (final)

- `tsc --noEmit` exit 0.
- Contraste AA: 0 falhas em `/pt` e `/` (EN), light e dark.
- Overflow horizontal: 0 em 360/390/768/1024/1440.
- 1 `<h1>`; 0 erros de JS de página; tour de decisões abre; dossiê abre/fecha.
- Capturas: `.agents/design/review/desktop.png` (1440) e `mobile.png` (390).
