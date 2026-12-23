'use client';

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

/**
 * Reveal on scroll.
 *
 * Um único IntersectionObserver (module-level) observa todos os elementos e
 * adiciona `data-reveal="in"` quando cruzam a viewport. O CSS faz a transição
 * (opacity/translate). Respeita `prefers-reduced-motion` porque o estado
 * inicial "escondido" só é aplicado por JS — sem JS, tudo fica visível; com
 * reduced-motion, o observer não esconde nada.
 */
type RevealProps = {
  as?: ElementType;
  id?: string;
  style?: React.CSSProperties;
  children: ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
};

let observer: IntersectionObserver | null = null;
const callbacks = new WeakMap<Element, () => void>();

function getObserver() {
  if (typeof window === 'undefined') return null;
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = callbacks.get(entry.target);
            if (cb) cb();
            observer?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.01 },
    );
  }
  return observer;
}

export function Reveal({
  as: Tag = 'div',
  id,
  children,
  className = '',
  delay = 0,
  threshold,
  style,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setShown(true);
      return;
    }
    setShown(false);
    const obs = getObserver();
    if (!obs) {
      setShown(true);
      return;
    }
    const cb = () => setShown(true);
    callbacks.set(el, cb);
    obs.observe(el);
    return () => {
      obs.unobserve(el);
    };
  }, [threshold]);

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`}
      style={{ ...(style || {}), ...(delay ? { transitionDelay: `${delay}ms` } : {}) }}
    >
      {children}
    </Tag>
  );
}
