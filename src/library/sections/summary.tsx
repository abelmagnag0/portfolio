import { Container } from '@/library/components/layout';
import type { Lang } from '@/library/utils/dictionary';
import { dictionary } from '@/library/utils/dictionary';

/**
 * Ficha — o resumo legível por máquina e por gente de uma olhada.
 *
 * O resto da página é editorial e curto: problema, número, imagem. Quem chega
 * por busca ("Abel Magnago Node.js", "sistema de auditoria CGE", "ProRaiz") ou
 * por um ATS precisa de uma ficha com os nomes completos — clientes, stack,
 * formação, local, idiomas — no texto visível, não só em `sr-only`. Aqui é uma
 * `<dl>` de registro: termo em caixa alta pequena, valor em corpo de leitura.
 * Nada de escondido: o texto é o mesmo que o JSON-LD declara.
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
    <section
      id="summary"
      data-decision-anchor="summary"
      className="border-t border-rule py-16 lg:py-24"
    >
      <Container>
        <header className="pt-2">
          <p className="seat-label">{copy.label}</p>
          <div className="mt-5 grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 className="display-lg text-ink-strong lg:col-span-6">{copy.title}</h2>
            <p className="max-w-[46ch] text-base leading-relaxed text-ink-soft lg:col-span-6 lg:pt-2">
              {copy.intro}
            </p>
          </div>
        </header>

        <dl className="mt-12 grid gap-x-12 gap-y-6 lg:mt-16 lg:grid-cols-2">
          {rows.map((row) => (
            <div key={row.term} className="border-t border-rule-strong pt-4">
              <dt className="seat-mark">{row.term}</dt>
              <dd className="mt-2 max-w-[62ch] text-sm leading-relaxed text-ink-soft">{row.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
