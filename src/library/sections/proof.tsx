import { Container } from '@/library/components/layout';
import { Reveal } from '@/library/components/reveal';
import type { Lang } from '@/library/utils/dictionary';
import { dictionary } from '@/library/utils/dictionary';

/**
 * Resultados — o que mudou, em números, na voz de quem viveu o sistema.
 *
 * Cards de depoimento: o número em mono tabular grande, o que ele mede, a
 * frase (na primeira pessoa do trabalho) e a atribuição — empresa e sistema.
 * Cada card é um retângulo de papel com fio de 1px, sem sombra, sem raio;
 * a grade de 2 colunas no desktop e 1 no celular.
 *
 * A atribuição é factual: são sistemas reais do portfólio (CGE-RJ e ProRaiz),
 * com números verificáveis de `work.data.ts`/`dictionary.ts`.
 */
export function ProofSection({ lang }: { lang: Lang }) {
  const copy = dictionary[lang].proof;

  return (
    <section id="proof" data-decision-anchor="proof" className="scroll-mt-16 border-t border-rule py-16 lg:py-24">
      <Container>
        <header className="border-t border-rule pt-8">
          <p className="seat-label">{copy.label}</p>
          <div className="mt-5 grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 className="display-lg text-ink-strong lg:col-span-6">{copy.title}</h2>
            <p className="max-w-[46ch] text-base leading-relaxed text-ink-soft lg:col-span-6 lg:pt-2">
              {copy.subtitle}
            </p>
          </div>
        </header>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {copy.rows.map((row, index) => (
            <Reveal
              as="li"
              key={`${row.metric}-${row.org}`}
              delay={index * 50}
              className="flex flex-col border border-rule-strong bg-paper-raised p-6"
            >
              <p className="mono-num text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold leading-none tracking-[-0.02em] text-ink-strong">
                {row.result}
              </p>
              <p className="seat-mark mt-2">{row.metric}</p>

              <p className="mt-5 flex-1 font-serif text-base leading-relaxed text-ink-soft">
                “{row.quote}”
              </p>

              <footer className="mt-6 border-t border-rule pt-4">
                <p className="text-sm font-medium text-ink-strong">{row.org}</p>
                <p className="mono-num mt-1 text-xs text-ink-faint">{row.project}</p>
              </footer>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
