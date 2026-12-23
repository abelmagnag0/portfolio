import * as React from 'react';
import { cn } from './utils';

/**
 * Coluna de conteúdo. Uma única largura para o site inteiro: largura de
 * leitura confortável e margens que crescem com a tela.
 */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn('mx-auto w-full max-w-[78rem] px-5 sm:px-8 lg:px-12', className)}>
      {children}
    </div>
  );
}

/** Fio de 1px — a única separação entre blocos, no lugar de sombra e card. */
export function Rule({ className }: { className?: string }) {
  return <div className={cn('h-px w-full bg-rule', className)} aria-hidden="true" />;
}
