"use client";

import { Container } from '@/library/components/layout';
import { LogoMark } from './logo-mark';
import { Globe, Moon, Sun } from '@/library/icons';
import { track } from '@/library/analytics';
import { LOCALE_PATH } from '@/library/seo/site';
import { useSettings } from '@/library/utils/settings-provider';
import type { Lang } from '@/library/utils/dictionary';

/**
 * Cabeçalho sticky mínimo: nome, três âncoras (Projetos, Experiência, Contato)
 * e os controles (tema, idioma).
 */
export function AnchorNav() {
  const { lang, copy } = useSettings();

  const nextLang: Lang = lang === 'pt-BR' ? 'en' : 'pt-BR';
  const nextLangLabel = nextLang === 'en' ? 'EN' : 'PT';

  const links = [
    { href: '#experience', label: copy.nav.experience },
    { href: '#proof', label: copy.nav.proof },
    { href: '#contact', label: copy.nav.contact },
  ];

  return (
    <>
      <a href="#content" className="skip-link">
        {copy.nav.skip_to_content}
      </a>

      <header className="sticky top-0 z-50 border-b border-rule bg-paper/80 backdrop-blur-md">
        <Container>
          <div className="flex items-center gap-2 py-2 lg:h-14 lg:py-0">
            <a
              href="#home"
              className="flex items-center text-ink-strong"
              aria-label={lang === 'en' ? 'Back to top' : 'Voltar ao topo'}
            >
              <LogoMark className="size-9" label={null} />
            </a>

            <nav aria-label={copy.footer.nav_label} className="ml-6 hidden items-center gap-5 md:flex">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="seat-mark inline-flex min-h-8 items-center transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-1">
              <button
                type="button"
                data-theme-toggle
                aria-label={copy.nav.theme_toggle}
                title={copy.nav.theme_toggle}
                className="grid size-11 place-items-center text-ink-soft transition-colors hover:text-accent"
              >
                <Moon className="size-4 dark:hidden" aria-hidden="true" />
                <Sun className="hidden size-4 dark:block" aria-hidden="true" />
              </button>

              <a
                href={LOCALE_PATH[nextLang]}
                hrefLang={nextLang}
                onClick={() => track('language_switch', nextLang)}
                aria-label={copy.nav.switch_language_title}
                title={copy.nav.switch_language_title}
                className="mono-num flex min-h-11 items-center gap-1.5 px-2 text-xs font-medium text-ink-soft hover:text-accent"
              >
                <Globe className="size-3.5" aria-hidden="true" />
                <span>{nextLangLabel}</span>
              </a>
            </div>
          </div>
        </Container>
      </header>
    </>
  );
}
