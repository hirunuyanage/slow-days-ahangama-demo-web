import { GarmentFlat, type FlatView } from './GarmentFlat';
import { SWATCH_BY_ID, type Product, type SwatchId } from '../data/products';

/** A product "photograph": the garment flat on a soft studio panel. */
export default function ProductVisual({
  product,
  swatch,
  view = 'front',
  tone = 'bone',
  className = '',
  pad = 'p-[9%]',
  breeze = false,
}: {
  product: Product;
  swatch?: SwatchId;
  view?: FlatView;
  tone?: 'bone' | 'stone' | 'ink' | 'white' | 'sand' | 'sea' | 'lagoon' | 'blush';
  className?: string;
  pad?: string;
  breeze?: boolean;
}) {
  const s = SWATCH_BY_ID[swatch ?? product.defaultSwatch];
  const bg = { bone: 'bg-bone', stone: 'bg-stone', ink: 'bg-[#141414]', white: 'bg-white', sand: 'bg-sand', sea: 'bg-sea', lagoon: 'bg-[#DCEAE6]', blush: 'bg-[#F4DDD0]' }[tone];
  return (
    <div className={`grain overflow-hidden ${/\babsolute\b/.test(className) ? "" : "relative"} ${bg} ${className}`}>
      <div className={`absolute inset-0 grid place-items-center ${view === 'detail' ? '' : pad}`}>
        <GarmentFlat
          kind={product.kind}
          color={s.hex}
          weave={s.weave}
          view={view}
          className={`h-full w-full ${breeze ? 'breeze' : ''}`}
          title={`${product.name} in ${s.name}${view === 'back' ? ', back view' : view === 'detail' ? ', close-up' : ''}`}
        />
      </div>
    </div>
  );
}
