import { useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCT_BY_ID, STORE, SWATCH_BY_ID } from '../data/products';
import { useCurrency } from '../context/currencyContext';
import { useBag, type ReserveMode } from '../context/bagContext';
import { gsap, lockScroll } from '../lib/smoothScroll';
import { href } from '../lib/router';
import ProductVisual from './ProductVisual';

const AREAS = ['Ahangama', 'Kabalana', 'Weligama', 'Midigama'] as const;
const SLOTS: Record<ReserveMode, string[]> = {
  tryon: ['Today, before 1 PM', 'Today, 1 – 5 PM', 'Today, after 5 PM', 'Tomorrow'],
  delivery: ['Within 2 hours', 'This afternoon', 'At sunset, 5 – 7 PM', 'Tomorrow morning'],
};

/**
 * Slide-in bag. No online checkout: the "checkout" hands a clean summary to the
 * boutique's WhatsApp concierge, for an in-store try-on hold or villa tuk-tuk delivery.
 */
export default function BagDrawer() {
  const { items, open, setOpen, mode, setMode, setQty, remove, subtotalUSD, count } = useBag();
  const { format, currency } = useCurrency();
  const panel = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(open);
  const [name, setName] = useState('');
  const [villa, setVilla] = useState('');
  const [area, setArea] = useState<(typeof AREAS)[number]>('Ahangama');
  const [slot, setSlot] = useState(0);

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  useEffect(() => {
    if (!mounted) return;
    lockScroll(open);
    if (open) {
      gsap.fromTo(panel.current, { xPercent: 100 }, { xPercent: 0, duration: 0.75, ease: 'expo.out' });
      gsap.fromTo(backdrop.current, { opacity: 0 }, { opacity: 1, duration: 0.4 });
    } else {
      gsap.to(panel.current, { xPercent: 100, duration: 0.45, ease: 'power3.in' });
      gsap.to(backdrop.current, { opacity: 0, duration: 0.4, onComplete: () => setMounted(false) });
    }
  }, [open, mounted]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const nav = () => setOpen(false);
    window.addEventListener('keydown', esc);
    window.addEventListener('hashchange', nav);
    return () => {
      window.removeEventListener('keydown', esc);
      window.removeEventListener('hashchange', nav);
    };
  }, [open, setOpen]);

  const message = useMemo(() => {
    const lines: (string | null)[] = [
      'Hello Slow Days Ahangama!',
      mode === 'tryon' ? "I'd like to *reserve these to try on in store*:" : "I'd like *same-day villa delivery* for:",
      '',
      ...items.map((i) => {
        const p = PRODUCT_BY_ID[i.productId];
        return `• ${i.qty} × ${p.name} — ${SWATCH_BY_ID[i.swatch].name}, size ${i.size} — ${format(p.priceUSD * i.qty)}`;
      }),
      '',
      `Total: ${format(subtotalUSD)}${currency.code !== 'USD' ? ` (≈ $${subtotalUSD} USD)` : ''}`,
      mode === 'tryon' ? `Visit: ${SLOTS.tryon[slot]}` : `Deliver to: ${villa || 'my villa'}, ${area}, ${SLOTS.delivery[slot]}`,
      name ? `Name: ${name}` : null,
      '',
      '(Sent from the Slow Days web store)',
    ];
    return lines.filter((l): l is string => l !== null).join('\n');
  }, [items, mode, format, subtotalUSD, currency.code, slot, villa, area, name]);

  if (!mounted) return null;
  const waHref = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`;
  const choice = (on: boolean) =>
    `h-11 border px-3 text-left text-[12px] transition-colors duration-300 ${on ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'}`;

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Your bag">
      <div ref={backdrop} className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
      <div ref={panel} data-lenis-prevent className="absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-white text-ink">
        <div className="flex h-[76px] items-center justify-between border-b border-line px-6">
          <h2 className="caps">Bag ({count})</h2>
          <button type="button" onClick={() => setOpen(false)} className="caps link-u">Close</button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-10 text-center">
            <p className="editorial text-4xl italic">Your bag is empty.</p>
            <p className="mt-3 text-[13px] text-mute">Take your time. Nothing here is in a hurry.</p>
            <a href={href.collection('all')} onClick={() => setOpen(false)} className="btn-dark mt-8">
              Shop all
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              <ul className="divide-y divide-line">
                {items.map((i) => {
                  const p = PRODUCT_BY_ID[i.productId];
                  return (
                    <li key={i.key} className="flex gap-5 py-6">
                      <a href={href.product(p.id)} className="w-24 shrink-0">
                        <ProductVisual product={p} swatch={i.swatch} className="aspect-[4/5]" pad="p-[10%]" />
                      </a>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <a href={href.product(p.id)} className="text-[13px] leading-snug hover:underline">{p.name}</a>
                          <p className="shrink-0 text-[13px]">{format(p.priceUSD * i.qty)}</p>
                        </div>
                        <p className="mt-1 text-[12px] text-mute">
                          {SWATCH_BY_ID[i.swatch].name} / {i.size}
                        </p>
                        <div className="mt-auto flex items-center justify-between pt-4">
                          <div className="flex h-9 items-center border border-line">
                            <button type="button" aria-label="Decrease quantity" onClick={() => setQty(i.key, i.qty - 1)} className="h-full w-9 text-[15px] hover:bg-bone">−</button>
                            <span className="w-7 text-center text-[12px] tabular-nums">{i.qty}</span>
                            <button type="button" aria-label="Increase quantity" onClick={() => setQty(i.key, i.qty + 1)} className="h-full w-9 text-[15px] hover:bg-bone">+</button>
                          </div>
                          <button type="button" onClick={() => remove(i.key)} className="caps-sm link-u text-mute hover:text-ink">Remove</button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="space-y-7 border-t border-line py-7">
                <div role="tablist" aria-label="How would you like it?" className="grid grid-cols-2 border border-ink">
                  {(
                    [
                      { id: 'tryon', label: 'Try on in store' },
                      { id: 'delivery', label: 'Villa delivery' },
                    ] as const
                  ).map(({ id, label }) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={mode === id}
                      onClick={() => {
                        setMode(id);
                        setSlot(0);
                      }}
                      className={`caps h-11 transition-colors duration-300 ${mode === id ? 'bg-ink text-white' : 'hover:bg-bone'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <p className="text-[12px] leading-relaxed text-mute">
                  {mode === 'tryon'
                    ? 'We hold your pieces at the Galle Road boutique for 24 hours. Try them on, pay only for what you keep.'
                    : 'Delivered by tuk-tuk to villas between Midigama and Weligama. Try on at home, pay the rider.'}
                </p>
                <label className="block">
                  <span className="caps-sm text-mute">Your name (optional)</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="field" />
                </label>
                {mode === 'delivery' && (
                  <>
                    <label className="block">
                      <span className="caps-sm text-mute">Villa or guesthouse</span>
                      <input value={villa} onChange={(e) => setVilla(e.target.value)} placeholder="Villa name or Google Maps pin" className="field" />
                    </label>
                    <fieldset>
                      <legend className="caps-sm text-mute">Area</legend>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {AREAS.map((a) => (
                          <button key={a} type="button" aria-pressed={a === area} onClick={() => setArea(a)} className={choice(a === area)}>
                            {a}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  </>
                )}
                <fieldset>
                  <legend className="caps-sm text-mute">{mode === 'tryon' ? 'When will you drop by?' : 'Delivery window'}</legend>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {SLOTS[mode].map((s, idx) => (
                      <button key={s} type="button" aria-pressed={idx === slot} onClick={() => setSlot(idx)} className={choice(idx === slot)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>
            </div>

            <div className="border-t border-line px-6 pb-6 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="caps">Total</span>
                <span className="text-[15px] tabular-nums">{format(subtotalUSD)}</span>
              </div>
              <p className="mt-1 text-[11px] text-mute">No online payment. Pay in store or on delivery.</p>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-dark mt-5 w-full">
                Reserve via WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
