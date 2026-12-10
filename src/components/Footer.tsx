import { useState } from 'react';
import { STORE } from '../data/products';
import { href } from '../lib/router';
import { Wordmark } from './Logo';
import { CurrencySwitcher } from './Header';

const COLS: { title: string; links: [string, string][] }[] = [
  { title: 'Shop', links: [['Women', href.collection('women')], ['Men', href.collection('men')], ['Resort sets', href.collection('sets')], ['The linen edit', href.collection('linen')], ['New arrivals', href.collection('new')]] },
  { title: 'Services', links: [['Try on in store', href.section('services')], ['Villa delivery', href.section('services')], ['Exchanges', href.section('services')], ['Size guide', href.collection('all')]] },
  { title: 'Visit', links: [['Galle Road, Ahangama', href.section('visit')], ['Open daily, 9 AM – 10 PM', href.section('visit')], ['Google Maps', STORE.mapsUrl]] },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  return (
    <footer className="bg-deep pt-20 text-white">
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="caps text-white/50">The slow list</p>
            <p className="editorial mt-4 max-w-md text-[34px] italic leading-tight sm:text-[40px]">New pieces, restocks and the odd sunset session.</p>
            {done ? (
              <p className="mt-8 border-b border-white/30 pb-3 text-sm text-white/80">Thank you. See you on the south coast. (Demo: nothing was sent.)</p>
            ) : (
              <form
                className="mt-8 flex max-w-md items-end gap-4 border-b border-white/30 focus-within:border-white"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.includes('@')) setDone(true);
                }}
              >
                <label className="flex-1">
                  <span className="sr-only">Email address</span>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-white/40" />
                </label>
                <button type="submit" className="caps h-12">Subscribe</button>
              </form>
            )}
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="caps text-white/50">{c.title}</p>
                <ul className="mt-5 space-y-3 text-[13px]">
                  {c.links.map(([label, to]) => (
                    <li key={label}>
                      <a href={to} {...(to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="link-h text-white/85 hover:text-white">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 text-white" aria-hidden>
          <Wordmark className="h-auto w-full" strokeWidth={1.2} title="" />
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/15 py-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="caps-sm bg-amber px-2 py-1 text-ink">Demo Mode</span>
            <span className="text-[12px] text-white/80">Concept Experience Crafted for Slow Days Ahangama</span>
          </div>
          <div className="flex items-center gap-8">
            <CurrencySwitcher className="text-white" up />
            <span className="caps-sm text-white/50">© {new Date().getFullYear()} Slow Days</span>
          </div>
        </div>
        <p className="max-w-3xl pb-10 text-[11px] leading-relaxed text-white/45">
          Unofficial concept prototype prepared as a design proposal; not the official Slow Days website. Products, prices, stock, imagery and exchange rates are illustrative and generated in the browser.
        </p>
      </div>
    </footer>
  );
}
