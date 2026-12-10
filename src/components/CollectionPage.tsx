import { useMemo, useState } from 'react';
import { CATALOG, COLLECTIONS, COLLECTION_BY_SLUG } from '../data/products';
import { href } from '../lib/router';
import ProductCard from './ProductCard';

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'name';
const SORTS: [Sort, string][] = [
  ['featured', 'Featured'],
  ['price-asc', 'Price, low to high'],
  ['price-desc', 'Price, high to low'],
  ['name', 'A to Z'],
];

export default function CollectionPage({ slug }: { slug: string }) {
  const collection = COLLECTION_BY_SLUG[slug] ?? COLLECTION_BY_SLUG.all;
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState<Sort>('featured');
  const [cols, setCols] = useState<2 | 4>(4);

  const base = useMemo(() => CATALOG.filter(collection.filter), [collection]);
  const categories = useMemo(() => ['All', ...Array.from(new Set(base.map((p) => p.category)))], [base]);
  const list = useMemo(() => {
    const l = base.filter((p) => category === 'All' || p.category === category);
    if (sort === 'price-asc') return [...l].sort((a, b) => a.priceUSD - b.priceUSD);
    if (sort === 'price-desc') return [...l].sort((a, b) => b.priceUSD - a.priceUSD);
    if (sort === 'name') return [...l].sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [base, category, sort]);

  return (
    <div className="pb-28">
      <header className="wrap pb-10 pt-14 sm:pt-20">
        <nav aria-label="Breadcrumb" className="caps-sm text-mute">
          <a href={href.home()} className="link-h hover:text-ink">Home</a>
          <span className="mx-2">/</span>
          <span className="text-ink">{collection.title}</span>
        </nav>
        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="display text-[15vw] sm:text-[96px] lg:text-[128px]">{collection.title}</h1>
          <p className="editorial max-w-sm text-2xl italic text-ink/80 lg:pb-3 lg:text-right">{collection.blurb}</p>
        </div>
        <nav aria-label="Collections" className="no-scrollbar -mx-5 mt-10 flex gap-8 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          {COLLECTIONS.map((c) => (
            <a key={c.slug} href={href.collection(c.slug)} aria-current={c.slug === collection.slug ? 'page' : undefined} className="caps link-h shrink-0 text-mute hover:text-ink aria-[current=page]:text-ink">
              {c.title}
            </a>
          ))}
        </nav>
      </header>

      <div className="sticky top-[68px] z-20 border-y border-line bg-white/90 backdrop-blur-md sm:top-[76px]">
        <div className="wrap flex h-14 items-center justify-between gap-6">
          <div className="no-scrollbar flex gap-6 overflow-x-auto">
            {categories.map((c) => (
              <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)} className={`caps shrink-0 transition-colors ${c === category ? 'text-ink' : 'text-mute hover:text-ink'}`}>
                {c}
                {c === category && <span className="ml-1 align-top text-[9px]">●</span>}
              </button>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-6">
            <span className="caps hidden text-mute sm:inline">{list.length} pieces</span>
            <label className="caps flex items-center gap-2">
              <span className="sr-only sm:not-sr-only text-mute">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="cursor-pointer appearance-none bg-transparent pr-1 uppercase tracking-caps outline-none">
                {SORTS.map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </label>
            <div className="hidden items-center gap-3 lg:flex" role="group" aria-label="Grid density">
              {([2, 4] as const).map((n) => (
                <button key={n} type="button" aria-pressed={cols === n} aria-label={`${n} per row`} onClick={() => setCols(n)} className={`flex gap-[3px] p-1 ${cols === n ? 'text-ink' : 'text-mute/60 hover:text-ink'}`}>
                  {Array.from({ length: n }).map((_, i) => (
                    <span key={i} className="block h-3 w-[5px] bg-current" />
                  ))}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="wrap pt-8">
        <div className={`grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-4 md:grid-cols-3 ${cols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-2 lg:gap-x-6'}`}>
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
        {list.length === 0 && <p className="editorial py-24 text-center text-3xl italic">Nothing in this edit yet.</p>}
      </div>
    </div>
  );
}
