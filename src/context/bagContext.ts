import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { PRODUCT_BY_ID, type Size, type SwatchId } from '../data/products';

export interface BagItem {
  key: string;
  productId: string;
  swatch: SwatchId;
  size: Size;
  qty: number;
}

export type ReserveMode = 'tryon' | 'delivery';

interface BagContextValue {
  items: BagItem[];
  count: number;
  subtotalUSD: number;
  open: boolean;
  mode: ReserveMode;
  setOpen: (o: boolean) => void;
  setMode: (m: ReserveMode) => void;
  add: (productId: string, swatch: SwatchId, size: Size, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
}

const BagContext = createContext<BagContextValue | null>(null);
const KEY = 'slowdays.bag';

function load(): BagItem[] {
  try {
    const raw = JSON.parse(window.localStorage.getItem(KEY) ?? '[]') as BagItem[];
    return raw.filter((i) => PRODUCT_BY_ID[i.productId]);
  } catch {
    return [];
  }
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>(load);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ReserveMode>('tryon');

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);

  const add = useCallback((productId: string, swatch: SwatchId, size: Size, qty = 1) => {
    const key = `${productId}|${swatch}|${size}`;
    setItems((prev) => {
      const hit = prev.find((i) => i.key === key);
      if (hit) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(9, i.qty + qty) } : i));
      return [...prev, { key, productId, swatch, size, qty }];
    });
  }, []);
  const setQty = useCallback((key: string, qty: number) => {
    setItems((prev) => (qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty: Math.min(9, qty) } : i))));
  }, []);
  const remove = useCallback((key: string) => setItems((prev) => prev.filter((i) => i.key !== key)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<BagContextValue>(() => {
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotalUSD = items.reduce((n, i) => n + PRODUCT_BY_ID[i.productId].priceUSD * i.qty, 0);
    return { items, count, subtotalUSD, open, mode, setOpen, setMode, add, setQty, remove, clear };
  }, [items, open, mode, add, setQty, remove, clear]);

  return createElement(BagContext.Provider, { value }, children);
}

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error('useBag must be used inside <BagProvider>');
  return ctx;
}
