import { useEffect, useState } from 'react';

export type Route =
  | { name: 'home'; anchor?: string }
  | { name: 'collection'; slug: string }
  | { name: 'product'; id: string };

/** Tiny hash router: #/, #/collections/:slug, #/products/:id, #/#section */
export function parseHash(hash: string): Route {
  const h = hash.replace(/^#/, '');
  const m1 = h.match(/^\/collections\/([\w-]+)/);
  if (m1) return { name: 'collection', slug: m1[1] };
  const m2 = h.match(/^\/products\/([\w-]+)/);
  if (m2) return { name: 'product', id: m2[1] };
  const anchor = h.match(/^\/?#?([\w-]+)$/)?.[1];
  return { name: 'home', anchor: anchor && anchor !== '' ? anchor : undefined };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  useEffect(() => {
    const on = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export const href = {
  home: () => '#/',
  collection: (slug: string) => `#/collections/${slug}`,
  product: (id: string) => `#/products/${id}`,
  section: (id: string) => `#/${id}`,
};

export function navigate(to: string) {
  if (window.location.hash === to) window.dispatchEvent(new HashChangeEvent('hashchange'));
  else window.location.hash = to;
}
