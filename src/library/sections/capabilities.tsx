import { Container } from '@/library/components/layout';
import type { Lang } from '@/library/utils/dictionary';
import { dictionary } from '@/library/utils/dictionary';

/**
 * Anexo II — Stack. Cada área é um lançamento do anexo: nome, uma linha do
 * que uso ali e a legenda das ferramentas.
 */
export function CapabilitiesSection({ lang }: { lang: Lang }) {
  const copy = dictionary[lang].capabilities;

  return (
    <section id="capabilities" data-decision-anchor="capabilities" className="border-t border-rule py-16 lg:py-24">
      <Container>
        <header className="border-t border-rule pt-8" data-decision-anchor="capabilities">
          <p className="seat-label">{copy.label}</p>
          <div className="mt-5 grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 className="display-lg text-ink-strong lg:col-span-6">{copy.title}</h2>
            <p className="max-w-[46ch] text-base leading-relaxed text-ink-soft lg:col-span-6 lg:pt-2">{copy.subtitle}</p>
          </div>
        </header>

        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {copy.groups.map((group) => (
            <li key={group.name} className="border-t border-rule-strong pt-5">
              <h3 className="display-md text-ink-strong">{group.name}</h3>
              <p className="mt-3 max-w-[36ch] font-serif text-base leading-relaxed text-ink-soft">
                {group.line}
              </p>
              <p className="mono-num mt-4 text-xs leading-relaxed text-ink-faint">
                {group.tools.join(' · ')}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
