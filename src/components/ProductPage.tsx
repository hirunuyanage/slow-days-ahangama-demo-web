import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { CATALOG, PRODUCT_BY_ID, SIZES, SWATCH_BY_ID, type Size, type SwatchId } from '../data/products';
import { useCurrency } from '../context/currencyContext';
import { useBag } from '../context/bagContext';
import { href } from '../lib/router';
import ProductCard from './ProductCard';
import ProductVisual from './ProductVisual';

const SIZE_GUIDE: Record<Size, [string, string]> = {
  XS: ['81–86', '6'],
  S: ['86–91', '8'],
  M: ['91–97', '10–12'],
  L: ['97–104', '14'],
  XL: ['104–112', '16'],
};

export function stockText(n: number) {
  if (n <= 0) return 'Sold out in this size';
  if (n <= 3) return `Only ${n} left at the Ahangama store`;
  return 'In stock at the Ahangama store';
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-line">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between py-5 text-left">
        <span className="caps">{title}</span>
        <span aria-hidden className={`relative h-3 w-3 transition-transform duration-500 ease-silk ${open ? 'rotate-45' : ''}`}>
          <span className="absolute left-0 top-1/2 h-px w-3 bg-ink" />
          <span className="absolute left-1/2 top-0 h-3 w-px bg-ink" />
        </span>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-500 ease-silk ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0 overflow-hidden">
          <div className="pb-6 text-[13px] leading-6 text-ink/75">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function ProductPage({ id }: { id: string }) {
  const product = PRODUCT_BY_ID[id];
  const { format } = useCurrency();
  const { add, setOpen, setMode } = useBag();
  const [color, setColor] = useState<SwatchId>(product?.defaultSwatch ?? 'coconut');
  const [size, setSize] = useState<Size | null>(null);
  const [nudge, setNudge] = useState(false);
  const [guide, setGuide] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setColor(product.defaultSwatch);
      setSize(null);
    }
  }, [product]);

  const related = useMemo(
    () =>
      product
        ? CATALOG.filter((p) => p.id !== product.id && (p.gender === product.gender || p.gender === 'unisex' || p.category === product.category)).slice(0, 4)
        : [],
    [product],
  );

  if (!product) {
    return (
      <div className="wrap py-40 text-center">
        <h1 className="display text-[56px]">Not found</h1>
        <a href={href.collection('all')} className="btn-dark mt-8">
          Shop all
        </a>
      </div>
    );
  }

  const sw = SWATCH_BY_ID[color];
  const addToBag = (openMode?: 'tryon' | 'delivery') => {
    if (!size) {
      setNudge(true);
      window.setTimeout(() => setNudge(false), 1400);
      return;
    }
    add(product.id, color, size);
    if (openMode) setMode(openMode);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
    setOpen(true);
  };

  const shots = [
    { view: 'front' as const, tone: 'bone' as const },
    { view: 'back' as const, tone: 'stone' as const },
    { view: 'detail' as const, tone: 'bone' as const },
    { view: 'front' as const, tone: 'ink' as const },
  ];
  const parentSlug = product.gender === 'women' ? 'women' : product.gender === 'men' ? 'men' : 'all';

  return (
    <div>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_480px] xl:grid-cols-[minmax(0,1fr)_540px]">
        {/* Gallery */}
        <div className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto lg:grid lg:grid-cols-2 lg:content-start lg:gap-[2px] lg:overflow-visible">
          {shots.map((s, i) => (
            <div key={i} className="w-full shrink-0 snap-start lg:w-auto">
              <ProductVisual product={product} swatch={color} view={s.view} tone={s.tone} pad="p-[12%]" breeze={i === 0} className="aspect-[4/5] w-full" />
            </div>
          ))}
        </div>

        {/* Buy panel */}
        <div className="px-5 pb-16 pt-8 sm:px-8 lg:sticky lg:top-[76px] lg:self-start lg:px-12 lg:pt-14">
          <nav className="caps-sm text-mute" aria-label="Breadcrumb">
            <a href={href.home()} className="hover:text-ink">
              Home
            </a>
            <span className="mx-2">/</span>
            <a href={href.collection(parentSlug)} className="hover:text-ink">
              {product.category}
            </a>
          </nav>

          {product.badge && <p className="caps-sm mt-8 text-mute">{product.badge}</p>}
          <h1 className="mt-3 font-display text-[30px] font-light leading-[1.08] tracking-[-0.02em] sm:text-[36px]">{product.name}</h1>
          <p className="mt-4 text-[16px] tabular-nums">{format(product.priceUSD)}</p>
          <p className="mt-1 text-[12px] text-mute">Reserve online. Pay in store or on delivery.</p>

          <div className="mt-10">
            <p className="text-[13px]">
              <span className="caps-sm text-mute">Colour</span>
              <span className="ml-3">{sw.name}</span>
            </p>
            <div className="mt-4 flex gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  aria-label={SWATCH_BY_ID[c].name}
                  aria-pressed={c === color}
                  className={`w-[64px] p-[3px] transition ${c === color ? 'ring-1 ring-ink' : 'ring-1 ring-transparent hover:ring-line'}`}
                >
                  <ProductVisual product={product} swatch={c} className="aspect-[4/5] w-full" pad="p-[10%]" />
                </button>
              ))}
            </div>
            <p className="mt-3 text-[12px] text-mute">{sw.weaveLabel}</p>
          </div>

          <div className="mt-10">
            <div className="flex items-center justify-between">
              <span className={`caps-sm transition-colors ${nudge ? 'text-[#B3261E]' : 'text-mute'}`} role={nudge ? 'alert' : undefined}>
                {nudge ? 'Please choose a size' : 'Size'}
              </span>
              <button type="button" onClick={() => setGuide((g) => !g)} aria-expanded={guide} className="caps-sm link-u">
                Size guide
              </button>
            </div>
            <div className={`mt-4 grid grid-cols-5 border-l border-t ${nudge ? 'border-[#B3261E]' : 'border-line'}`}>
              {SIZES.map((s) => {
                const out = product.stock[s] <= 0;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    aria-label={`${s}${out ? ', sold out' : ''}`}
                    className={`h-12 border-b border-r text-[13px] transition ${nudge ? 'border-[#B3261E]' : 'border-line'} ${
                      size === s ? 'bg-ink text-white' : 'hover:bg-bone'
                    } ${out && size !== s ? 'text-mute/60 line-through' : ''}`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            <div className={`grid transition-[grid-template-rows] duration-500 ease-silk ${guide ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="min-h-0 overflow-hidden">
                <table className="mt-4 w-full text-[12px]">
                  <thead>
                    <tr className="caps-sm border-b border-line text-left text-mute">
                      <th className="py-2 font-medium">Size</th>
                      <th className="py-2 font-medium">Chest / hip cm</th>
                      <th className="py-2 font-medium">UK</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZES.map((s) => (
                      <tr key={s} className="border-b border-line">
                        <td className="py-2">{s}</td>
                        <td className="py-2 tabular-nums">{SIZE_GUIDE[s][0]}</td>
                        <td className="py-2 tabular-nums">{SIZE_GUIDE[s][1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="mt-4 flex h-5 items-center gap-2 text-[12px]">
              {size && (
                <>
                  <span className={`h-1.5 w-1.5 rounded-full ${product.stock[size] <= 0 ? 'bg-[#B3261E]' : product.stock[size] <= 3 ? 'bg-[#B7791F]' : 'bg-[#2F6B4F]'}`} />
                  {stockText(product.stock[size])}
                </>
              )}
            </p>
          </div>

          <div className="mt-6 space-y-2">
            <button type="button" onClick={() => addToBag()} className="btn-dark w-full">
              {added ? 'Added' : 'Add to bag'}
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => addToBag('tryon')} className="btn-line w-full !px-3">
                Reserve to try on
              </button>
              <button type="button" onClick={() => addToBag('delivery')} className="btn-line w-full !px-3">
                Villa delivery
              </button>
            </div>
          </div>

          <div className="mt-10 border-t border-line">
            <Accordion title="Description" defaultOpen>
              <p>{product.description}</p>
              <ul className="mt-4 space-y-1">
                {[...product.details, product.material].map((d) => (
                  <li key={d} className="flex gap-3">
                    <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-ink/40" />
                    {d}
                  </li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Try-on and villa delivery">
              Reserve online and we hold your size at the Galle Road store, or send it by tuk-tuk to villas in Ahangama, Kabalana, Weligama and Midigama
              the same day. Pay in store or on delivery.
            </Accordion>
            <Accordion title="Care">
              Cold hand wash or gentle cycle. Line dry in the shade. Linen softens with every wash, so a few creases are part of the charm.
            </Accordion>
            <Accordion title="Exchanges">Exchange any piece in store during your stay. Bring it back unworn with the tag on.</Accordion>
          </div>
        </div>
      </div>

      <section className="wrap border-t border-line py-20 sm:py-28" aria-label="You may also like">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="display text-[36px] sm:text-[48px]">You may also like</h2>
          <a href={href.collection('all')} className="caps link-u">
            Shop all
          </a>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-5 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
