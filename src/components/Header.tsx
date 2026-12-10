import { useEffect, useRef, useState } from 'react';
import { Logo } from './Logo';
import { CURRENCIES, CURRENCY_ORDER, useCurrency } from '../context/currencyContext';
import { useBag } from '../context/bagContext';
import { href, type Route } from '../lib/router';

const NAV = [
  { label: 'Women', to: href.collection('women'), match: 'women' },
  { label: 'Men', to: href.collection('men'), match: 'men' },
  { label: 'Sets', to: href.collection('sets'), match: 'sets' },
  { label: 'Linen', to: href.collection('linen'), match: 'linen' },
  { label: 'New', to: href.collection('new'), match: 'new' },
];

export function CurrencySwitcher({ className = '', up = false }: { className?: string; up?: boolean }) {
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('mousedown', close);
    window.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('mousedown', close);
      window.removeEventListener('keydown', esc);
    };
  }, [open]);
  return (
    <div ref={ref} className={`relative ${className}`}>
      <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="caps link-h h-10">
        {currency.code} <span className="opacity-60">{currency.symbol}</span>
      </button>
      <ul
        role="listbox"
        aria-label="Currency"
        className={`absolute right-0 ${up ? 'bottom-full mb-2' : 'top-full mt-2'} z-50 w-56 border border-line bg-white py-2 text-ink shadow-[0_20px_40px_-24px_rgba(0,0,0,0.25)] transition duration-300 ease-silk ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
        }`}
      >
        {CURRENCY_ORDER.map((c) => (
          <li key={c}>
            <button
              type="button"
              role="option"
              aria-selected={currency.code === c}
              onClick={() => {
                setCurrency(c);
                setOpen(false);
              }}
              className="flex w-full items-center justify-between px-4 py-2.5 text-left text-[13px] hover:bg-bone"
            >
              <span>{CURRENCIES[c].label}</span>
              <span className={`caps-sm ${currency.code === c ? 'text-ink' : 'text-mute'}`}>{c}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Header({ route, onSearch }: { route: Route; onSearch: () => void }) {
  const { count, setOpen } = useBag();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = route.name === 'collection' ? route.slug : '';

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    setMenu(false);
  }, [route]);

  return (
    <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-shadow duration-500 ${scrolled ? 'shadow-[0_1px_0_#E4E1DC]' : ''}`}>
      <div className="wrap grid h-[68px] grid-cols-[1fr_auto_1fr] items-center sm:h-[76px]">
        <nav aria-label="Main" className="flex items-center gap-7">
          <button type="button" className="caps -ml-1 h-10 px-1 lg:hidden" aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu((m) => !m)}>
            {menu ? 'Close' : 'Menu'}
          </button>
          {NAV.map((n) => (
            <a key={n.label} href={n.to} aria-current={active === n.match ? 'page' : undefined} className="caps link-h hidden lg:inline-block">
              {n.label}
            </a>
          ))}
        </nav>

        <a href={href.home()} aria-label="Slow Days, home" className="justify-self-center">
          <Logo />
        </a>

        <div className="flex items-center justify-end gap-5 sm:gap-7">
          <a href={href.section('visit')} className="caps link-h hidden xl:inline-block">
            Store
          </a>
          <CurrencySwitcher className="hidden sm:block" />
          <button type="button" onClick={onSearch} className="caps link-h hidden h-10 sm:inline-block">
            Search
          </button>
          <button type="button" onClick={() => setOpen(true)} className="caps link-h h-10" aria-label={`Bag, ${count} items`}>
            Bag <span className="tabular-nums">({count})</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-t border-line bg-white transition-[grid-template-rows] duration-500 ease-silk lg:hidden ${menu ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] border-transparent'}`}
      >
        <div className="min-h-0">
          <nav aria-label="Mobile" className="wrap flex flex-col py-6">
            {[...NAV, { label: 'Shop all', to: href.collection('all'), match: 'all' }, { label: 'Visit the store', to: href.section('visit'), match: '' }].map((n) => (
              <a key={n.label} href={n.to} className="display border-b border-line py-4 text-[34px]">
                {n.label}
              </a>
            ))}
            <div className="mt-6 flex items-center justify-between">
              <button type="button" onClick={onSearch} className="caps link-u">
                Search
              </button>
              <CurrencySwitcher />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
