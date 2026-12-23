import { Container } from '@/library/components/layout';
import { TrackedLink } from '@/library/components/tracked-link';
import { Github, Linkedin, Mail } from '@/library/icons';
import type { Lang } from '@/library/utils/dictionary';
import { dictionary } from '@/library/utils/dictionary';
import { ContactForm } from './contact-form';

/**
 * Carimbo de contato — fecho do livro.
 *
 * Convite direto em Literata, GitHub e LinkedIn como linhas de assinatura e o
 * formulário como única via de contato — o e-mail do Abel não fica exposto na
 * página. Quem escreve recebe uma confirmação e o lead cai no painel.
 */
export function ContactSection({ lang }: { lang: Lang }) {
  const dict = dictionary[lang];
  const copy = dict.contact;

  const signatures = [
    {
      icon: Github,
      label: 'GitHub',
      value: 'abelmagnag0',
      href: 'https://github.com/abelmagnag0',
      external: true,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'in/abel-magnago1',
      href: 'https://www.linkedin.com/in/abel-magnago1',
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      data-decision-anchor="contact"
      className="border-t border-rule py-16 lg:py-24"
    >
      <Container>
        <header className="pt-2" data-decision-anchor="contact">
          <p className="seat-label">{copy.label}</p>
          <div className="mt-5 grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 className="display-lg text-ink-strong lg:col-span-6">{copy.title}</h2>
            
          </div>
        </header>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="seat-text max-w-[42ch] text-ink">{copy.subtitle}</p>

            <div className="mt-10 border-t border-rule pt-6">
              <span className="seat-mark">{copy.channels_label}</span>
              <ul className="mt-3">
                {signatures.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <li key={channel.label} className="border-b border-rule">
                      <TrackedLink
                        href={channel.href}
                        event="social_click"
                        eventName={channel.label}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group flex min-h-11 items-center gap-4 py-3"
                      >
                        <Icon className="size-4 shrink-0 text-ink-soft" aria-hidden="true" />
                        <span className="text-sm font-medium text-ink">{channel.label}</span>
                        <span className="mono-num ml-auto truncate text-sm text-ink-soft group-hover:text-accent">
                          {channel.value}
                        </span>
                      </TrackedLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
