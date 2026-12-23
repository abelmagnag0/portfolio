import { Container } from '@/library/components/layout';
import type { Lang } from '@/library/utils/dictionary';
import { dictionary } from '@/library/utils/dictionary';
import { StackGlyph, stackMarks } from './stack-marks';

/**
 * Abertura — o momento da página.
 *
 * À esquerda, o nome, a frase-assinatura e os CTAs. À direita, a stack em
 * que trabalho: cada ferramenta é uma anotação na margem (glifo + nome +
 * uso), não um adesivo colorido. O bloco de stack equilibra a composição e
 * responde na hora "com o que ele trabalha".
 */
export function CoverSection({ lang }: { lang: Lang }) {
  const copy = dictionary[lang].cover;

  return (
    <section id="home" data-decision-anchor="home" className="relative isolate overflow-hidden">
      <Container className="relative z-10 pb-10 pt-12 lg:pb-12 lg:pt-16">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="display-name rise d-2 text-[clamp(3rem,8vw,6.5rem)] leading-[0.92] text-ink-strong">
              Abel
              <br />
              Magnago
            </h1>

            <p className="seat-text rise d-3 mt-5 max-w-[38ch] text-ink-soft">
              {copy.statement}
            </p>

            <div className="rise d-4 mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="group inline-flex h-12 items-center gap-2 bg-accent px-6 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
              >
                {copy.cta_contact}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
              <a
                href="#experience"
                className="inline-flex h-12 items-center border border-rule-strong px-6 text-sm font-semibold text-ink transition-colors hover:border-ink hover:text-ink-strong"
              >
                {copy.cta_work}
              </a>
            </div>
          </div>

          {/* A stack, em anotações de margem: glifo, nome, uso. */}
          <aside className="lg:col-span-5" aria-label={copy.stack_label}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-0">
              {stackMarks.map((mark) => (
                <li
                  key={mark.id}
                  className="flex items-center gap-3 py-2.5 text-ink-soft"
                >
                  <span className="shrink-0 text-ink-soft">
                    <StackGlyph id={mark.id} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-ink">{mark.label}</span>
                    <span className="mono-num block text-[0.65rem] uppercase tracking-[0.08em] text-ink-faint">
                      {mark.note}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>
    </section>
  );
}
