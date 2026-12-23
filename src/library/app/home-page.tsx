import { AnchorNav } from '@/library/sections/anchor-nav';
import { ContactSection } from '@/library/sections/contact';
import { CoverSection } from '@/library/sections/cover';
import { CompaniesSection } from '@/library/sections/companies';
import { ProofSection } from '@/library/sections/proof';
import { SummarySection } from '@/library/sections/summary';
import { Footer } from '@/library/sections/footer';
import { NavigationJsonLd } from '@/library/seo/navigation-jsonld';
import { WebsiteJsonLd } from '@/library/seo/website-jsonld';
import { WorkJsonLd } from '@/library/seo/work-jsonld';
import { workData } from '@/library/sections/work.data';
import type { Lang } from '@/library/utils/dictionary';

/**
 * A página inicial — uma página só, curta e editorial:
 *
 *   Abertura → Empresas → O que mudou → Contato
 *
 * Tudo é server component; o idioma entra por prop, então o HTML sai
 * completo no build.
 */
export function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <WebsiteJsonLd lang={lang} />
      <NavigationJsonLd lang={lang} />
      <WorkJsonLd work={workData} lang={lang} />

      <div className="min-h-screen">
        <AnchorNav />
        <main id="content">
          <CoverSection lang={lang} />
          <CompaniesSection lang={lang} />
          <ProofSection lang={lang} />
          <SummarySection lang={lang} />
          <ContactSection lang={lang} />
        </main>
        <Footer lang={lang} />
      </div>
    </>
  );
}
