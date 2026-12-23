/**
 * O monograma AM — a marca do Abel.
 *
 * Desenho autoral, não é fonte: o A tem o ápice em 36,12 e as pernas até
 * y=78; o M nasce no pé da perna direita do A (62,78), sobe em chevron até
 * 71,54 e fecha em 80,30. A régua vermelha sob o baseline é a margem de
 * registro do livro — o mesmo vermelho do carimbo na seção de contato.
 *
 * Traço único com `currentColor` nos tokens: funciona em claro e escuro, na
 * barra de navegação, no favicon e nos ícones do PWA. O favicon é o mesmo
 * desenho, em SVG estático em `public/favicon.svg`.
 *
 * A viewBox é 96×96 e o desenho ocupa x 10–80, y 12–88: o respiro à direita
 * (80–96) mantém o M alinhado ao centro óptico, não ao geométrico.
 */
export function LogoMark({
  className,
  label = 'Abel Magnago',
}: {
  className?: string;
  label?: string | null;
}) {
  return (
    <svg
      viewBox="0 0 96 96"
      role={label ? 'img' : undefined}
      aria-label={label ?? undefined}
      aria-hidden={label ? undefined : true}
      className={className}
      fill="none"
    >
      <g stroke="currentColor" strokeLinecap="butt" strokeLinejoin="miter">
        <path d="M10 78 L36 12 L62 78" strokeWidth="7" />
        <path d="M21 56 L51 56" strokeWidth="6" />
        <path d="M62 78 L62 30 L71 54 L80 30 L80 78" strokeWidth="7" />
      </g>
      <path d="M8 88 L88 88" stroke="var(--accent)" strokeWidth="2" />
    </svg>
  );
}
