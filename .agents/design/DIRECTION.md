# Direction — decisão de direção de arte (redesign da home)

Data: 2026-12-22 · Modo: Experience · Produto: portfólio Abel Magnago

## 1. Rut (o que esta categoria sempre entrega)

- **A página que a categoria sempre shipa:** o portfólio de dev "sóbrio" —
  quase-preto neutro + um acento ácido, mono em labels, fios de 1px,
  numeração `// 01`, tags de versão, hero com nome gigante, 3 cards iguais.
  (É exatamente o mundo atual, "Changelog Runner".)
- **Seu oposto previsível:** o editorial revival de IA — creme quente
  `#F4F1EA` + serifa display fina + terracota `#D97757` + hairlines de
  broadsheet. O segundo default do modelo.

Ambos ficam fora da lista de candidatos.

## 2. Sete mundos concretos do universo do público

Quem contrata engenharia de sistemas internos regulados no Brasil (governo,
jurídico, educação, AWS serverless) conhece de cor estes sistemas visuais:

1. **`prancha-asbuilt`** — prancha técnica de "como construído": sulfite
   branco, linework fino, hachura, legenda (title block) persistente, marcas
   de revisão. Ressonância: prova de obra entregue, não prometida.
2. **`livro-registro-cartorio`** — livro de registro de cartório: papel
   pautado, colunas com régua, margem vermelha, carimbo de validez. Cada
   projeto é um assento; o que está registrado existe. É a linguagem nativa
   de quem opera em ambiente regulado.
3. **`calcadao-onda`** — o calçadão de Burle Marx: calcário preto e branco,
   a onda como linha gráfica contínua costurando o chão. Rio + modernismo.
4. **`diario-oficial-gazeta`** — gazeta oficial: papel de jornal, fios
   grossos de masthead, extratos em caixa, selo de aprovação. Onde ato
   regulatório vira público.
5. **`concretismo-poema`** — poesia concreta (Campos, Gullar): o texto como
   composição geométrica, campo de cor única, o layout como conteúdo.
6. **`modulo-azulejo-athos`** — Athos Bulcão: um módulo, variação controlada
   e nunca repetida; grelha com esmalte branco e cobalto.
7. **`planta-cadastral-rio`** — planta de implantação: papel de projeto,
   lotes, cotas, coordenadas; a carreira plotada como lotes num plano.

## 3. Sorteio (o script decide; eu não escolho)

Mão local escrita dos 7 mundos acima. Comando executado da pasta da skill:

```bash
cd /home/abelm/github/qda-home/.agents/skills/qda-design
node scripts/concept-seed.mjs --pick 3f9a1c7e prancha-asbuilt livro-registro-cartorio calcadao-onda diario-oficial-gazeta concretismo-poema modulo-azulejo-athos planta-cadastral-rio
```

Resultado:

- **seed:** `3f9a1c7e`
- **DEALT:** `livro-registro-cartorio`
- ordem sorteada: livro-registro-cartorio, prancha-asbuilt, calcadao-onda,
  concretismo-poema, planta-cadastral-rio, modulo-azulejo-athos,
  diario-oficial-gazeta
- replay: `--pick 3f9a1c7e prancha-asbuilt livro-registro-cartorio diario-oficial-gazeta concretismo-poema modulo-azulejo-athos planta-cadastral-rio` (idem ao comando acima, na ordem impressa)

## 4. Julgamento do DEALT

**PASS — sem reroll.** Checagem por fato (não por gosto):

- Não é o pacote atual nem nenhum cluster-default dos relatórios: papel
  frio de sulfite + pauta azul ≠ creme quente + terracota; topologia de
  livro/colunas ≠ broadsheet de hairlines; nada de quase-preto + acento
  ácido, diff, tags de versão, mono em labels.
- Carrega a verdade do produto literalmente: sistemas regulados em produção
  vivem de registro, auditoria e rastro verificável — o mundo do cartório é
  o deles, não um traje. Os números de prova (45→8 min, 500k+ req, 30k+
  alunos) entram como "termos de verificação", não como métricas de SaaS.
- Viável no orçamento: 100% CSS (pauta com `repeating-linear-gradient` no
  papel, carimbo em SVG/CSS), sem imagem externa, export estático, PT/EN,
  dark e light, AA controlável.
- Risco conhecido (ler como burocracia/velho) é de **execução**, resolvido
  no contrato: tipografia contemporânea, carimbo como único momento
  orquestrado, vocabulário de registro como estrutura — nunca como fantasia.
