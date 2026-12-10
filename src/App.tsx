import { useCallback, useEffect, useState } from 'react';
import { CurrencyProvider } from './context/currencyContext';
import { BagProvider } from './context/bagContext';
import { gsap, initSmoothScroll, ScrollTrigger, scrollToId, scrollToTop } from './lib/smoothScroll';
import { useRoute } from './lib/router';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import HomePage from './components/HomePage';
import CollectionPage from './components/CollectionPage';
import ProductPage from './components/ProductPage';
import BagDrawer from './components/BagDrawer';
import SearchOverlay from './components/SearchOverlay';
import Footer from './components/Footer';

function Experience() {
  const route = useRoute();
  const [search, setSearch] = useState(false);

  useEffect(() => initSmoothScroll(), []);

  const routeKey = route.name === 'home' ? 'home' : route.name === 'collection' ? `c:${route.slug}` : `p:${route.id}`;
  const anchor = route.name === 'home' ? route.anchor : undefined;

  useEffect(() => {
    if (anchor) {
      const t = window.setTimeout(() => scrollToId(anchor), 60);
      return () => window.clearTimeout(t);
    }
    scrollToTop();
    return undefined;
  }, [routeKey, anchor]);

  // Quiet editorial reveals: each [data-reveal] block rises in once as it enters.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          delay: Number(el.dataset.reveal || 0) || 0,
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        });
      });
    });
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
  }, [routeKey]);

  const closeSearch = useCallback(() => setSearch(false), []);

  return (
    <div className="relative min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <AnnouncementBar />
      <Header route={route} onSearch={() => setSearch(true)} />
      <main id="main" key={routeKey}>
        {route.name === 'home' && <HomePage />}
        {route.name === 'collection' && <CollectionPage slug={route.slug} />}
        {route.name === 'product' && <ProductPage id={route.id} />}
      </main>
      <Footer />
      <BagDrawer />
      {search && <SearchOverlay onClose={closeSearch} />}
    </div>
  );
}

export default function App() {
  return (
    <CurrencyProvider>
      <BagProvider>
        <Experience />
      </BagProvider>
    </CurrencyProvider>
  );
}
