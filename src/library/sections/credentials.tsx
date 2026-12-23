import { Container } from '@/library/components/layout';
import type { Lang } from '@/library/utils/dictionary';
import { dictionary } from '@/library/utils/dictionary';

/**
 * Anexo I — Formação. Versão enxuta do "que dá para conferir": três grupos
 * em colunas de livro, com fio no topo.
 */
export function CredentialsSection({ lang }: { lang: Lang }) {
  const copy = dictionary[lang].credentials;

  return (
    <section id="credentials" data-decision-anchor="credentials" className="border-t border-rule py-16 lg:py-24">
      <Container>
        <header className="border-t border-rule pt-8" data-decision-anchor="credentials">
          <p className="seat-label">{copy.label}</p>
          <div className="mt-5 grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 className="display-lg text-ink-strong lg:col-span-6">{copy.title}</h2>
            <p className="max-w-[46ch] text-base leading-relaxed text-ink-soft lg:col-span-6 lg:pt-2">{copy.subtitle}</p>
          </div>
        </header>

        <dl className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3">
          {copy.groups.map((group) => (
            <div key={group.label} className="border-t border-rule-strong pt-5">
              <dt className="seat-mark">{group.label}</dt>
              <dd className="mt-4">
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="max-w-[44ch] font-serif text-base leading-relaxed text-ink-soft">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
