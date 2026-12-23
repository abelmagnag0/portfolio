import { Container } from '@/library/components/layout';
import { Reveal } from '@/library/components/reveal';
import type { Lang } from '@/library/utils/dictionary';
import { dictionary } from '@/library/utils/dictionary';
import { WorkBoard } from './work-board';
import { getWorkCopy, workData } from './work.data';

/**
 * Assentos de projetos.
 *
 * Coluna única de lançamentos: o assento numerado, objeto (empresa) e período
 * em mono, o texto do assento em Literata (problema → decisão → o que eu
 * assumi → resultado com número), e o link "verificar dossiê" que abre o
 * dossiê (`work-board.tsx`/`work-dossier.tsx`). Sem cards lado a lado, sem
 * grid, sem screenshots aqui.
 */
export function WorkSection({ lang }: { lang: Lang }) {
  const copy = dictionary[lang].work;

  return (
    <section id="work" className="border-t border-rule py-16 lg:py-24">
      <Container>
        <header className="pt-2" data-decision-anchor="work">
          <p className="seat-label">{copy.label}</p>
          <div className="mt-5 grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 className="display-lg text-ink-strong lg:col-span-6">{copy.title}</h2>
            <p className="max-w-[46ch] text-base leading-relaxed text-ink-soft lg:col-span-6 lg:pt-2">{copy.subtitle}</p>
          </div>
        </header>

        <WorkBoard lang={lang}>
          <ol className="mt-12 border-t border-rule-strong lg:mt-16">
            {workData.map((item, index) => {
              const c = getWorkCopy(item, lang);
              const logo = item.logo;
              const stack = lang === 'en' && item.stack_en ? item.stack_en : item.stack;
              const outcome = c.outcomes[0];

              return (
                <Reveal
                  as="li"
                  id={`work-${item.key}`}
                  key={item.key}
                  delay={index * 60}
                  className="grid scroll-mt-24 gap-x-12 gap-y-2 border-b border-rule py-6 lg:grid-cols-12 lg:py-7"
                >
                  {copy.seat_prefix ? (
                    <p className="seat-mark mono-num lg:col-span-2">
                      {copy.seat_prefix} {String(index + 1).padStart(2, '0')}
                    </p>
                  ) : null}

                  <div className={`min-w-0 ${copy.seat_prefix ? 'lg:col-span-10' : 'lg:col-span-12'}`}>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      {logo ? (
                        <span className="flex h-12 w-20 shrink-0 items-center justify-center rounded-sm bg-white p-1.5">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={logo.src}
                            alt=""
                            width={logo.width}
                            height={logo.height}
                            loading="lazy"
                            decoding="async"
                            aria-hidden="true"
                            className="max-h-9 w-auto max-w-full object-contain"
                          />
                        </span>
                      ) : null}
                      <h3 className="display-md text-ink-strong">{item.client}</h3>
                      <span className="mono-num ml-auto text-sm text-ink-soft">
                        {c.period}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-ink-faint">{c.subtitle}</p>

                    {outcome ? (
                      <p className="mt-3 max-w-[60ch] text-base text-ink-soft">
                        <span className="mono-num font-medium text-ink-strong">
                          {outcome.metric}
                        </span>
                        {' — '}
                        {outcome.text}
                      </p>
                    ) : null}

                    <div className="mt-3">
                      <button
                        type="button"
                        data-work-open={item.key}
                        aria-label={`${copy.open_label}: ${item.client}`}
                        className="link-underline inline-flex min-h-11 items-center text-sm font-medium text-ink hover:text-accent"
                      >
                        {copy.dossier_label}
                      </button>
                    </div>

                    <div className="sr-only" data-work-index={item.key}>
                      <p>{`${c.title}. ${c.subtitle}. ${c.period}.`}</p>
                      <p>{`${item.client}${item.via ? `, ${item.via}` : ''}.`}</p>
                      <p>{`${copy.role_label}: ${c.role}`}</p>
                      <ul>
                        <li>{copy.outcome_label}</li>
                        {c.outcomes.map((o) => (
                          <li key={o.metric}>{`${o.metric}: ${o.text}`}</li>
                        ))}
                      </ul>
                      <p>{`${copy.stack_label}: ${stack.join(', ')}`}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </WorkBoard>
      </Container>
    </section>
  );
}
