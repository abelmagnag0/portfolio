import { Container } from '@/library/components/layout';
import { TrackedLink } from '@/library/components/tracked-link';
import { Github } from '@/library/icons';
import { PORTFOLIO_REPO } from '@/library/seo/site';
import type { Lang } from '@/library/utils/dictionary';
import { dictionary } from '@/library/utils/dictionary';

/**
 * Anexo III — O código deste site. Lista de módulos à esquerda, o repositório
 * à direita; continua sendo onde qualquer afirmação da página pode ser
 * conferida no código público.
 */
export function SourceSection({ lang }: { lang: Lang }) {
  const copy = dictionary[lang].source;

  return (
    <section id="source" data-decision-anchor="source" className="border-t border-rule py-16 lg:py-24">
      <Container>
        <header className="border-t border-rule pt-8" data-decision-anchor="source">
          <p className="seat-label">{copy.label}</p>
          <div className="mt-5 grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 className="display-lg text-ink-strong lg:col-span-6">{copy.title}</h2>
            <p className="max-w-[46ch] text-base leading-relaxed text-ink-soft lg:col-span-6 lg:pt-2">{copy.subtitle}</p>
          </div>
        </header>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <dl className="lg:col-span-7">
            {copy.entries.map((entry) => (
              <div
                key={entry.label}
                className="grid gap-x-8 gap-y-2 border-t border-rule py-5 sm:grid-cols-12"
              >
                <dt className="seat-mark sm:col-span-3 sm:pt-1">{entry.label}</dt>
                <dd className="max-w-[58ch] font-serif text-base leading-relaxed text-ink-soft sm:col-span-9">
                  {entry.line}
                </dd>
              </div>
            ))}
          </dl>

          <aside className="lg:col-span-5">
            <div className="border border-rule-strong bg-paper-raised">
              <div className="flex items-center gap-2 border-b border-rule px-5 py-4">
                <Github className="size-4 shrink-0 text-ink-faint" aria-hidden="true" />
                <span className="seat-mark">{copy.repo_label}</span>
                <span className="seat-mark ml-auto">{copy.repo_visibility}</span>
              </div>

              <div className="px-5 py-5">
                <p className="mono-num text-sm text-ink-strong">abelmagnag0/portfolio</p>
                <p className="mono-num mt-2 text-xs leading-relaxed text-ink-faint">
                  {copy.repo_stack}
                </p>
              </div>

              <div className="border-t border-rule px-5 py-4">
                <p className="seat-mark">{copy.tree_label}</p>
                <ul className="mt-3 space-y-1.5">
                  {copy.tree.map((node) => (
                    <li key={node.path} className="mono-num flex gap-4 text-xs leading-relaxed">
                      <span className="w-20 shrink-0 text-ink-strong">{node.path}</span>
                      <span className="text-ink-faint">{node.note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-rule p-4">
                <TrackedLink
                  href={PORTFOLIO_REPO}
                  target="_blank"
                  rel="noreferrer noopener"
                  event="outbound_click"
                  eventName="portfolio-repo"
                  className="link-underline flex min-h-11 items-center justify-center gap-2 bg-accent px-4 py-3 text-sm font-semibold text-accent-ink decoration-accent no-underline hover:bg-paper hover:text-accent"
                >
                  {copy.cta}
                </TrackedLink>
              </div>
            </div>

            <p className="mono-num mt-4 text-xs leading-relaxed text-ink-faint">
              {copy.readme_note}
            </p>
          </aside>
        </div>
      </Container>
    </section>
  );
}
