import { useRef, useState } from 'react';
import Hero from './Hero';
import ProductCard from './ProductCard';
import ProductVisual from './ProductVisual';
import VisitSection from './VisitSection';
import { CATALOG, PRODUCT_BY_ID, SWATCHES } from '../data/products';
import { href } from '../lib/router';

function SectionHead({ eyebrow, title, action }: { eyebrow: string; title: string; action?: { label: string; to: string } }) {
  return (
    <div className="mb-10 flex items-end justify-between gap-6 sm:mb-14" data-reveal>
      <div>
        <p className="caps text-mute">{eyebrow}</p>
        <h2 className="display mt-4 text-[44px] sm:text-[64px]">{title}</h2>
      </div>
      {action && (
        <a href={action.to} className="caps link-u shrink-0">
          {action.label}
        </a>
      )}
    </div>
  );
}

function NewArrivals() {
  const items = ['frangipani-slip-dress', 'midigama-camp-shirt', 'botanical-kimono', 'galle-road-tee'].map((id) => PRODUCT_BY_ID[id]);
  return (
    <section className="wrap py-24 sm:py-32" aria-label="New arrivals">
      <SectionHead eyebrow="Just in" title="New arrivals" action={{ label: 'View all', to: href.collection('new') }} />
      <div className="grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-5 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

function Categories() {
  const women = PRODUCT_BY_ID['ahangama-shirt-dress'];
  const men = PRODUCT_BY_ID['ahangama-overshirt'];
  const tiles = [
    { label: 'Women', sub: 'Kimonos, slip dresses and featherweight linen', to: href.collection('women'), product: women, swatch: 'terracotta' as const, tone: 'sand' as const, dark: false },
    { label: 'Men', sub: 'Overshirts, camp collars and surf-ready shorts', to: href.collection('men'), product: men, swatch: 'sand' as const, tone: 'sea' as const, dark: true },
  ];
  return (
    <section className="grid gap-[2px] bg-white md:grid-cols-2" aria-label="Shop by category">
      {tiles.map((t) => (
        <a key={t.label} href={t.to} className="group relative block aspect-[4/5] overflow-hidden md:aspect-[5/6]" data-reveal>
          <ProductVisual
            product={t.product}
            swatch={t.swatch}
            tone={t.tone}
            pad="p-[16%]"
            breeze
            className="absolute inset-0 transition-transform duration-[1.6s] ease-silk group-hover:scale-[1.03]"
          />
          <div className={`absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-6 sm:p-10 ${t.dark ? 'text-white' : 'text-ink'}`}>
            <div>
              <h3 className="display text-[56px] sm:text-[88px]">{t.label}</h3>
              <p className="mt-3 max-w-[28ch] text-[13px] opacity-75">{t.sub}</p>
            </div>
            <span className="caps link-u">Shop now</span>
          </div>
        </a>
      ))}
    </section>
  );
}

function Statement() {
  return (
    <section className="bg-shell" aria-label="About Slow Days">
      <div className="wrap py-28 text-center sm:py-40">
      <p className="caps text-sea" data-reveal>
        Made on the south coast
      </p>
      <p className="editorial mx-auto mt-8 max-w-[18ch] text-[44px] sm:text-[72px] lg:text-[96px]" data-reveal>
        Loomed slowly, for days that <em className="text-sunset">don&apos;t hurry.</em>
      </p>
      <p className="mx-auto mt-10 max-w-[52ch] text-[14px] leading-7 text-ink/75" data-reveal>
        Every Slow Days piece starts as Ceylon cotton or linen, woven on hand looms, block-printed by artisans and salt-washed until it
        feels like it has already had a summer. Light enough for the carry-on, made to be lived in.
      </p>
      </div>
    </section>
  );
}

function LinenEdit() {
  const items = CATALOG.filter((p) => /linen/i.test(p.material) || p.kind === 'coord').slice(0, 8);
  const scroller = useRef<HTMLDivElement>(null);
  const nudge = (dir: number) => scroller.current?.scrollBy({ left: dir * scroller.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <section className="border-t border-line py-24 sm:py-32" aria-label="The linen edit">
      <div className="wrap">
        <div className="mb-10 flex items-end justify-between gap-6 sm:mb-14" data-reveal>
          <div>
            <p className="caps text-mute">Collection</p>
            <h2 className="mt-4">
              <span className="display text-[44px] sm:text-[64px]">The </span>
              <span className="editorial text-[48px] italic text-sea sm:text-[70px]">linen</span>
              <span className="display text-[44px] sm:text-[64px]"> edit</span>
            </h2>
          </div>
          <div className="flex shrink-0 items-center gap-6">
            <a href={href.collection('linen')} className="caps link-u hidden sm:inline-block">
              Shop the edit
            </a>
            <div className="flex">
              <button type="button" onClick={() => nudge(-1)} aria-label="Previous" className="grid h-11 w-11 place-items-center border border-line transition hover:border-ink">
                <span aria-hidden>←</span>
              </button>
              <button type="button" onClick={() => nudge(1)} aria-label="Next" className="-ml-px grid h-11 w-11 place-items-center border border-line transition hover:border-ink">
                <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div ref={scroller} data-lenis-prevent-wheel className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-5 sm:gap-5 sm:px-8 lg:px-12">
        {items.map((p) => (
          <div key={p.id} className="w-[68vw] shrink-0 snap-start sm:w-[38vw] lg:w-[23vw]">
            <ProductCard product={p} priority />
          </div>
        ))}
      </div>
    </section>
  );
}

function ColourStory() {
  const [active, setActive] = useState(0);
  return (
    <section className="wrap py-24 sm:py-32" aria-label="Colour story">
      <SectionHead eyebrow="Colour story" title="Eight colours of the coast" />
      <div className="flex h-[52vh] min-h-[320px] gap-[2px]" data-reveal>
        {SWATCHES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            aria-label={`${s.name}, ${s.weaveLabel}`}
            aria-pressed={active === i}
            className="grain relative overflow-hidden text-left transition-[flex-grow] duration-700 ease-silk"
            style={{ background: s.hex, flexGrow: active === i ? 6 : 1, flexBasis: 0 }}
          >
            <span
              className={`absolute bottom-0 left-0 z-10 p-4 transition-opacity duration-500 sm:p-6 ${active === i ? 'opacity-100' : 'opacity-0'} ${
                ['palm', 'teal', 'terracotta'].includes(s.id) ? 'text-white' : 'text-ink'
              }`}
            >
              <span className="editorial block whitespace-nowrap text-[28px] italic sm:text-[40px]">{s.name}</span>
              <span className="caps-sm mt-2 block whitespace-nowrap opacity-80">{s.weaveLabel}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

const SERVICES = [
  { n: '01', title: 'Reserve to try on', body: 'Add pieces to your bag and we will hold them at the Galle Road store for you to try.' },
  { n: '02', title: 'Same-day villa delivery', body: 'Tuk-tuk delivery to villas in Ahangama, Kabalana and Weligama, often within hours.' },
  { n: '03', title: 'Your currency', body: 'Every price shown in USD, EUR, GBP, AUD or LKR. No mental maths on holiday.' },
  { n: '04', title: 'Packs light', body: 'Breathable linen and cotton, chosen to survive a carry-on and a long-haul flight home.' },
];

function Services() {
  return (
    <section className="bg-sand" aria-label="Services">
      <div className="wrap grid sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s) => (
          <div key={s.n} className="border-b border-ink/10 py-10 sm:border-r sm:px-8 sm:first:pl-0 lg:border-b-0 lg:[&:nth-child(4)]:border-r-0" data-reveal>
            <p className="caps-sm text-sunset tabular-nums">{s.n}</p>
            <h3 className="mt-6 text-[17px] font-medium tracking-[-0.01em]">{s.title}</h3>
            <p className="mt-3 max-w-[34ch] text-[13px] leading-6 text-ink/70">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <NewArrivals />
      <Categories />
      <Statement />
      <LinenEdit />
      <ColourStory />
      <Services />
      <VisitSection />
    </>
  );
}
