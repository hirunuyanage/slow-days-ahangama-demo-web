import { useState } from 'react';
import ProductVisual from './ProductVisual';
import { SWATCH_BY_ID, type Product, type SwatchId } from '../data/products';
import { useCurrency } from '../context/currencyContext';
import { href } from '../lib/router';

const BADGE: Record<string, string> = {
  New: 'bg-sea text-white',
  Bestseller: 'bg-sunset text-white',
  Handloom: 'bg-amber text-ink',
  'Last few': 'bg-white text-sunset',
};

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { format } = useCurrency();
  const [swatch, setSwatch] = useState<SwatchId>(product.defaultSwatch);
  return (
    <article className="group" data-reveal={priority ? undefined : ''}>
      <a href={href.product(product.id)} className="relative block" aria-label={product.name}>
        <div className="relative aspect-[4/5] overflow-hidden">
          <ProductVisual product={product} swatch={swatch} className="absolute inset-0 transition-transform duration-[1.2s] ease-silk group-hover:scale-[1.035]" />
          <ProductVisual
            product={product}
            swatch={swatch}
            view="back"
            tone="stone"
            className="absolute inset-0 opacity-0 transition-opacity duration-700 ease-silk group-hover:opacity-100"
          />
          {product.badge && (
            <span className={`caps-sm absolute left-3 top-3 z-10 px-2 py-1 ${BADGE[product.badge]}`}>{product.badge}</span>
          )}
          <span className="caps-sm absolute inset-x-3 bottom-3 z-10 translate-y-2 bg-white/95 py-3 text-center opacity-0 transition duration-500 ease-silk group-hover:translate-y-0 group-hover:opacity-100">
            Quick view
          </span>
        </div>
      </a>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <a href={href.product(product.id)} className="block truncate text-[13px] leading-5 hover:underline">
            {product.name}
          </a>
          <p className="mt-0.5 text-[12px] text-mute">{SWATCH_BY_ID[swatch].name}</p>
        </div>
        <p className="shrink-0 text-[13px] tabular-nums">{format(product.priceUSD)}</p>
      </div>
      <div className="mt-3 flex gap-1.5" role="radiogroup" aria-label="Colour">
        {product.colors.map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={swatch === c}
            aria-label={SWATCH_BY_ID[c].name}
            onClick={() => setSwatch(c)}
            className={`grid h-6 w-6 place-items-center transition ${swatch === c ? 'ring-1 ring-ink' : 'ring-1 ring-transparent hover:ring-line'}`}
          >
            <span className="h-3.5 w-3.5 border border-black/10" style={{ background: SWATCH_BY_ID[c].hex }} />
          </button>
        ))}
      </div>
    </article>
  );
}
