import { Container } from '@/library/components/layout';
import { TrackedLink } from '@/library/components/tracked-link';
import { Github, Linkedin } from '@/library/icons';
import type { Lang } from '@/library/utils/dictionary';
import { dictionary } from '@/library/utils/dictionary';

/**
 * Rodapé enxuto: uma linha de canais, uma linha de crédito.
 */
export function Footer({ lang }: { lang: Lang }) {
  const copy = dictionary[lang].footer;
  const year = new Date().getFullYear();

  const channels = [
    { href: 'https://www.linkedin.com/in/abel-magnago1', label: 'LinkedIn', value: 'LinkedIn', icon: Linkedin, external: true },
    { href: 'https://github.com/abelmagnag0', label: 'GitHub', value: 'GitHub', icon: Github, external: true },
  ];

  return (
    <footer className="border-t border-rule bg-[var(--bg-elevated)] py-8">
      <Container>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="seat-mark">Abel Magnago</span>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <li key={channel.label}>
                  <TrackedLink
                    href={channel.href}
                    event="social_click"
                    eventName={`footer-${channel.label}`}
                    {...(channel.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                    className="inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-accent"
                  >
                    <Icon className="size-4 text-ink-faint" aria-hidden="true" />
                    <span>{channel.value}</span>
                  </TrackedLink>
                </li>
              );
            })}
          </ul>
          <span className="mono-num ml-auto text-xs text-ink-faint">© {year}</span>
        </div>
      </Container>
    </footer>
  );
}
