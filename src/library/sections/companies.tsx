import { Container } from '@/library/components/layout';
import type { Lang } from '@/library/utils/dictionary';
import { dictionary } from '@/library/utils/dictionary';
import { PROJECT_LOGOS } from './logos.generated';
import { experienceData, getExperienceCopy } from './experience.data';
import { CompaniesMarquee } from './companies-marquee';

/** O id da experiência nem sempre é o id do logo (ex.: `eds` -> `extreme-digital`). */
const LOGO_KEY: Record<string, keyof typeof PROJECT_LOGOS> = {
  cge: 'cge',
  eds: 'extreme-digital',
  proraiz: 'proraiz',
  prodigio: 'prodigio',
  qa: 'prodigio',
  cursology: 'cursology',
  proenem: 'proenem',
  eumilitar: 'eumilitar',
  promedicina: 'promedicina',
  'aguia-logistica': 'aguia-logistica',
  bittencourt: 'bittencourt',
};

export type CompanyItem = {
  key: string;
  name: string;
  solution: string;
  logo: { src: string; width: number; height: number } | null;
};

/**
 * Clientes — a tira de logos rolando, com a lista real em sr-only.
 *
 * A tira pausa no hover/foco e é arrastável; cada logo é um cliente real
 * (mesma fonte de `experience.data.ts`). A lista textual fica no HTML para
 * leitores de tela e buscadores.
 */
export function CompaniesSection({ lang }: { lang: Lang }) {
  const main = experienceData.filter((role) => !role.minor);
  const clients = dictionary[lang].clients;

  const items: CompanyItem[] = main.map((role) => {
    const c = getExperienceCopy(role, lang);
    const logo = PROJECT_LOGOS[LOGO_KEY[role.key] ?? (role.key as keyof typeof PROJECT_LOGOS)] ?? null;
    return { key: role.key, name: role.company, solution: c.line, logo };
  });

  return (
    <section
      id="experience"
      data-decision-anchor="experience"
      className="py-12 lg:py-16"
    >
      <Container>
        <CompaniesMarquee items={items} caption={clients} />
      </Container>
    </section>
  );
}
