# Redesign Brief — constituição de execução (home, mundo `livro-registro-cartorio`)

Para o agente de implementação. Vale como contrato: nada aqui é sugestão.
Fontes de verdade: `PRODUCT.md`, `DESIGN.md` (a reescrever no fim),
`surfaces/home.md` (contrato), `DIRECTION.md` (origem da decisão).
Seed: `3f9a1c7e` · Dealt: `livro-registro-cartorio` · Modo: Experience.

## 1. O que buildar — seções, nesta ordem

1. **Assento de abertura (primeira dobra).** A página abre como uma folha de
   livro: papel pautado, margem vermelha à esquerda com "Assento nº 1".
   Nome (Archivo Expanded), frase-assinatura (Fraunces), data/local em mono,
   **o carimbo** descendo e assentando (~7°) no canto inferior direito,
   link de contato sublinhado no fim da folha. Sem navbar cheia: só o nome
   pequeno e o seletor PT/EN no topo, como cabeçalho de formulário.
2. **Assentos de projetos (6 casos reais).** Cada case é um lançamento:
   rótulo do objeto (empresa/sistema), período em mono, texto do assento em
   Fraunces (2–4 frases: problema → decisão → o que ele ownou → resultado
   com número verificável de `work.data.ts`), e link "verificar dossiê".
   Coluna única, uma entrada abaixo da outra, separadas pela régua da
   pauta — nunca cards lado a lado, nunca grid de cards.
3. **Ficha do titular (experiência).** Lançamentos cronológicos em colunas
   de livro (cargo | período | termo de verificação com o número). Sem
   rail, sem timeline vertical, sem `// 01`.
4. **Termos de verificação (prova).** Os 5 números (45→8 min, 500k+ req,
   30k+ alunos, −40% build, ~500 servidores) como rubricas preenchidas em
   mono tabular dentro da pauta — não como cards de métrica.
5. **Carimbo de contato (fecho).** Seção final: convite direto em Fraunces,
   e-mail como link grande sublinhado no vermelho de carimbo, GitHub e
   LinkedIn como linhas de assinatura. O carimbo reaparece pequeno e
   estático, como folha de rosto.
6. **Manter:** tour de decisões (driver.js), painel admin, endpoints de
   lead, JSON-LD, metadata, copy sr-only. Nada de: CV/download, foto
   pessoal, screenshot de app, skill bar, lista de todas as tecnologias.

## 2. Tipografia (via `next/font/google`)

| Uso | Fonte | Detalhe |
|---|---|---|
| Display + corpo | **Archivo** (variável) | pesos 400–800; o nome em `Archivo Expanded` (eixo `wdth` 125) |
| Voz do assento (texto registrado, convites) | **Literata** | opsz auto, pesos 400/500, **sem itálico decorativo**; não Fraunces/Playfair (faces-default vetadas) |
| Datas, números, períodos | **Spline Sans Mono** | sempre `font-variant-numeric: tabular-nums` |

Escalas: display clamp(2.6rem→5.2rem); assento 1.15–1.35rem; corpo ≤75ch.
Sem Space Grotesk, sem Inter, sem IBM Plex, sem JetBrains Mono.

## 3. Paleta (hex; contraste AA verificado nos pares indicados)

| Papel | Light | Dark |
|---|---|---|
| Papel (fundo) | `#F7F5F0` (sulfite frio) | `#16181B` |
| Papel elevado | `#FFFFFF` | `#1E2126` |
| Tinta (texto) | `#1B1D21` | `#E8E7E2` |
| Tinta secundária | `#4A4E55` (≥7:1) | `#A9ACB0` (≥4.5:1) |
| Pauta (linha guia azul) | `#B9C6DE` | `#39415A` |
| Margem de registro | `#C94F3D` (uso estrutural, não texto) | `#C4544133` + fio `#C45441` |
| Acento — carimbo/ação | `#B03A28` (≥4.5:1 sobre `#F7F5F0`) | `#E06A55` (≥4.5:1 sobre `#16181B`) |

Regras: pauta azul via `repeating-linear-gradient` no fundo do papel
(guia de 8px de padrão, 1px de linha); margem vermelha como fio vertical
duplo fino à esquerda (estrutura, não decoração). O acento de carimbo
aparece em: carimbo, sublinhado do contato, estado ativo/hover. Em mais
nenhum lugar. Sem raio >2px, sem sombra, sem gradiente decorativo, sem
glow, sem `transition: all`, só `transform`/`opacity`, `prefers-reduced-motion`
respeitado (carimbo estático, sem animação de entrada).

## 4. Momento assinatura (único)

**O carimbo caindo.** SVG autoral (duplo anel, texto circular "REGISTRO ·
ABEL MAGNAGO · SISTEMAS EM PRODUÇÃO ·", centro "EM PRODUÇÃO" + ano), na cor
do acento, opacidade ~0.9, rotação final ~7°. Animação de entrada única
(~450ms, ease-out: sobe de scale 1.06 + opacidade 0, assenta com leve
"thud" de rotação). Não há outra animação de entrada na página; hovers são
sublinhado/cor, sem scale. Em `prefers-reduced-motion`: aparece estático.

## 5. Regras anti-slop (bloqueantes)

1. Nenhum cluster-default: nada de creme `#F4F1EA`+terracota, quase-preto
   `#0B0B0B`+ácido, glass, gradiente, orbe, glow.
2. Nada do vocabulário anterior: sem `// 01`, sem diff `+/-`, sem tag de
   versão, sem mono em labels decorativos, sem `→` colado em link, sem
   middle dots em meta (exceto data · local, com espaço), sem eyebrow
   ALL-CAPS acima de título.
3. Copy na voz do Abel: primeira pessoa, direta, sem "apaixonado por
   tecnologia", sem "elevate/seamless". CTA diz o que acontece ("Escrever
   para o Abel", não "Contato").
4. Nada inventado: só números de `work.data.ts`/`dictionary.ts`. Sem
   depoimento, sem "trusted by".
5. Uma família de ícones (ou nenhum); `currentColor`; sem emoji como ícone.
6. Números de seção só se a sequência for informação — aqui o "Assento nº"
   é informação de registro, usado apenas nos assentos, nunca como decoração.

## 6. Checks de aceite

- **Contraste:** AA (≥4.5:1 corpo, ≥3:1 display) em `/pt` e `/` (EN), dark
  e light — medido, não estimado; 0 falhas.
- **Overflow:** 0 em 360/390/768/1024/1440; a folha respira em mobile (o
  carimbo escala, nunca corta texto; alvos de toque ≥44px).
- **Mobile-first real:** testar como o recrutador chega — link do LinkedIn
  em conexão lenta; 1 `<h1>`; navegação legível sem JS.
- **Copy:** PT e EN completos em `dictionary.ts`, sem placeholder, aspas
  tipográficas, `&nbsp;` entre número e unidade.
- **Redesign sem perda:** nenhum link, handler ou conteúdo que existe hoje
  pode sumir (cases, dossiês, tour, admin, JSON-LD).
- **Capturas:** `.agents/design/review/desktop.png` (1440) e `mobile.png`
  (390), revisadas contra este brief antes do veredito.
- Fechar atualizando `DESIGN.md` com os tokens deste mundo.
