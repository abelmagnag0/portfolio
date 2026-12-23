import type { Lang } from '@/library/utils/dictionary';
import { dictionary } from '@/library/utils/dictionary';

/**
 * Ficha — o resumo legível por máquina (buscador, ATS, JSON-LD).
 *
 * Não é para o visitante: a página é editorial e curta de propósito, e um
 * bloco com clientes, stack e formação em lista quebraria a leitura. O texto
 * continua no HTML, para o Google indexar os nomes completos — clientes,
 * tecnologias, instituições — e para quem usa leitor de tela, porque a lista
 * não está com `display:none`: ela sai da tela pelo padrão `sr-only`
 * (posição absoluta, 1px, recorte), que o buscador lê e o olho não vê.
 *
 * O `aria-hidden` fica de fora de propósito: a ficha é o resumo acessível.
 */
export function SummarySection({ lang }: { lang: Lang }) {
  const copy = dictionary[lang].summary;

  const rows = [
    { term: copy.clients_label, value: copy.clients },
    { term: copy.stack_label, value: copy.stack },
    { term: copy.education_label, value: copy.education },
    { term: copy.where_label, value: copy.where },
    { term: copy.langs_label, value: copy.langs },
  ];

  return (
    <section id="summary" data-decision-anchor="summary" className="sr-only">
      <h2>{copy.title}</h2>
      <p>{copy.intro}</p>
      <dl>
        {rows.map((row) => (
          <div key={row.term}>
            <dt>{row.term}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
