'use client';

import { useEffect, useRef, useState } from 'react';
import type { CompanyItem } from './companies';

/**
 * Tira de logos dos clientes rolando em loop. Pausa no hover/foco; arrastável
 * com o ponteiro (mouse/touch) e com a roda do trackpad. Em
 * `prefers-reduced-motion` fica parada.
 *
 * A tira é decorativa: a lista real (nome + o que foi entregue) fica em
 * `<ul class="sr-only">` para leitores de tela e buscadores.
 */
function readTranslateX(el: HTMLElement): number {
  const t = getComputedStyle(el).transform;
  if (!t || t === 'none') return 0;
  const m = t.match(/matrix3d\(([^)]+)\)/) || t.match(/matrix\(([^)]+)\)/);
  if (!m) return 0;
  const parts = m[1].split(',').map(Number);
  return parts.length === 16 ? parts[12] : parts[4];
}

const DURATION = 42;

export function CompaniesMarquee({ items, caption }: { items: CompanyItem[]; caption: string }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ active: boolean; startX: number; startTranslate: number }>({
    active: false,
    startX: 0,
    startTranslate: 0,
  });
  const [dragging, setDragging] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    setReduced(!!mq?.matches);
    const onChange = () => setReduced(!!mq?.matches);
    mq?.addEventListener?.('change', onChange);
    return () => mq?.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    const marqueeEl = el?.parentElement;
    if (!el || !marqueeEl || reduced) return;

    let wheelTimer: number | null = null;
    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (delta === 0) return;
      e.preventDefault();
      if (el.style.animation !== 'none') {
        const cur = readTranslateX(el);
        el.style.animation = 'none';
        el.style.transform = `translateX(${cur}px)`;
      }
      const next = readTranslateX(el) - delta;
      el.style.transform = `translateX(${next}px)`;
      if (wheelTimer) window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        const widthHalf = el.scrollWidth / 2;
        const pos = readTranslateX(el);
        const pct = widthHalf > 0 ? (((-pos % widthHalf) + widthHalf) % widthHalf) / widthHalf : 0;
        el.style.transform = '';
        el.style.animation = '';
        el.style.animationDelay = `${-pct * DURATION}s`;
      }, 220);
    };
    marqueeEl.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      marqueeEl.removeEventListener('wheel', onWheel);
      if (wheelTimer) window.clearTimeout(wheelTimer);
    };
  }, [reduced]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const el = trackRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startTranslate: readTranslateX(el),
    };
    setDragging(true);
    el.style.animation = 'none';
    el.style.transform = `translateX(${dragRef.current.startTranslate}px)`;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragRef.current;
    if (!st.active) return;
    const el = trackRef.current;
    if (!el) return;
    el.style.transform = `translateX(${st.startTranslate + (e.clientX - st.startX)}px)`;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragRef.current;
    if (!st.active) return;
    st.active = false;
    setDragging(false);
    (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
    const el = trackRef.current;
    if (!el) return;
    const widthHalf = el.scrollWidth / 2;
    const current = readTranslateX(el);
    const pct = widthHalf > 0 ? ((((-current % widthHalf) + widthHalf) % widthHalf) / widthHalf) : 0;
    el.style.animation = '';
    el.style.transform = '';
    el.style.animationDelay = `${-pct * DURATION}s`;
    requestAnimationFrame(() => {
      if (trackRef.current) trackRef.current.style.animationDelay = `${-pct * DURATION}s`;
    });
  };

  return (
    <div className="mt-8">
      <p className="text-sm leading-relaxed text-ink-faint">{caption}</p>

      <div
        className="marquee mt-6 py-2 select-none"
        style={{ cursor: dragging ? 'grabbing' : 'grab' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
      >
        <div ref={trackRef} className="marquee-track">
          {[0, 1].map((col) => (
            <ul key={col} className="flex shrink-0 items-center" aria-hidden={col === 1 ? 'true' : undefined}>
              {items.map((item) => (
                <li key={`${col}-${item.key}`} className="px-6">
                  <span className="flex h-16 w-32 items-center justify-center border border-rule bg-white p-3">
                    {item.logo ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={item.logo.src}
                        alt=""
                        width={item.logo.width}
                        height={item.logo.height}
                        loading="lazy"
                        decoding="async"
                        aria-hidden="true"
                        className="max-h-10 w-auto max-w-full object-contain"
                        draggable={false}
                      />
                    ) : (
                      <span className="text-xs text-ink-soft">{item.name}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Lista real para leitores de tela e buscadores (a tira é decorativa). */}
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item.key}>
            {item.name}: {item.solution}
          </li>
        ))}
      </ul>
    </div>
  );
}
