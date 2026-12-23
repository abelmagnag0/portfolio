import { Container } from '@/library/components/layout';
import type { ReactNode } from 'react';

/**
 * Cabeçalho de seção do dark editorial: rótulo mono pequeno acima, título
 * grande e, opcional, uma linha de subtítulo à direita. Fio no topo e respiro.
 */
export function SectionHeader({
  label,
  title,
  subtitle,
  anchor,
  id,
  children,
}: {
  label: string;
  title: string;
  subtitle?: string;
  anchor?: string;
  id?: string;
  children?: ReactNode;
}) {
  return (
    <header className="border-t border-rule pt-8" data-decision-anchor={anchor}>
      <p className="seat-mark" id={id}>{label}</p>
      <div className="mt-5 grid gap-x-12 gap-y-4 lg:grid-cols-12">
        <h2 className="display-lg text-ink-strong lg:col-span-6">{title}</h2>
        {subtitle ? (
          <p className="max-w-[46ch] text-base leading-relaxed text-ink-soft lg:col-span-6 lg:pt-2">
            {subtitle}
          </p>
        ) : null}
      </div>
      {children}
    </header>
  );
}
