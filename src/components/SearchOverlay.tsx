import { useEffect, useMemo, useRef, useState } from 'react';
import { CATALOG } from '../data/products';
import { useCurrency } from '../context/currencyContext';
import { href } from '../lib/router';
import { gsap, lockScroll } from '../lib/smoothScroll';
import ProductVisual from './ProductVisual';

const SUGGEST = ['Linen', 'Kimono', 'Dress', 'Shorts', 'Handloom', 'Sets'];

export default function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const { format } = useCurrency();

  useEffect(() => {
    lockScroll(true);
    input.current?.focus();
    gsap.fromTo(panel.current, { yPercent: -6, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'expo.out' });
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    window.addEventListener('hashchange', onClose);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', esc);
      window.removeEventListener('hashchange', onClose);
    };
  }, [onClose]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return CATALOG.slice(0, 4);
    return CATALOG.filter((p) => `${p.name} ${p.category} ${p.material} ${p.gender}`.toLowerCase().includes(t)).slice(0, 8);
  }, [q]);

  return (
    <div className="fixed inset-0 z-[85]" role="dialog" aria-modal="true" aria-label="Search">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" onClick={onClose} />
      <div ref={panel} data-lenis-prevent className="relative max-h-[90svh] overflow-y-auto bg-white pb-12 pt-6">
        <div className="wrap">
          <div className="flex items-center justify-between">
            <span className="caps text-mute">Search</span>
            <button type="button" onClick={onClose} className="caps link-u">Close</button>
          </div>
          <label className="mt-8 block border-b border-ink pb-3">
            <span className="sr-only">Search the store</span>
            <input
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="What are you looking for?"
              className="display w-full bg-transparent text-[9vw] outline-none placeholder:text-ink/20 sm:text-[56px]"
            />
          </label>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {SUGGEST.map((s) => (
              <button key={s} type="button" onClick={() => setQ(s)} className="caps link-h text-mute hover:text-ink">
                {s}
              </button>
            ))}
          </div>
          <p className="caps mt-10 text-mute">{q ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Most wanted'}</p>
          {results.length === 0 ? (
            <p className="editorial mt-6 text-3xl italic">Nothing yet. Try “linen”.</p>
          ) : (
            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
              {results.map((p) => (
                <a key={p.id} href={href.product(p.id)} className="group block">
                  <ProductVisual product={p} className="aspect-[4/5] transition-transform duration-700 ease-silk group-hover:scale-[1.01]" />
                  <p className="mt-3 text-[13px]">{p.name}</p>
                  <p className="text-[13px] text-mute">{format(p.priceUSD)}</p>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
