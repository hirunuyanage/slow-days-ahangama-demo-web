import { createContext, createElement, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'AUD' | 'LKR';

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  label: string;
  /** Units of this currency per 1 USD. Indicative demo rates. */
  rate: number;
  decimals: number;
  flag: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  USD: { code: 'USD', symbol: '$', label: 'US Dollar', rate: 1, decimals: 0, flag: '🇺🇸' },
  EUR: { code: 'EUR', symbol: '€', label: 'Euro', rate: 0.92, decimals: 0, flag: '🇪🇺' },
  GBP: { code: 'GBP', symbol: '£', label: 'British Pound', rate: 0.79, decimals: 0, flag: '🇬🇧' },
  AUD: { code: 'AUD', symbol: 'A$', label: 'Australian Dollar', rate: 1.52, decimals: 0, flag: '🇦🇺' },
  LKR: { code: 'LKR', symbol: 'Rs.', label: 'Sri Lankan Rupee', rate: 298, decimals: 0, flag: '🇱🇰' },
};

export const CURRENCY_ORDER: CurrencyCode[] = ['USD', 'EUR', 'GBP', 'AUD', 'LKR'];

interface CurrencyContextValue {
  currency: CurrencyMeta;
  setCurrency: (code: CurrencyCode) => void;
  /** Convert a USD amount to the active currency, as a number. */
  convert: (usd: number) => number;
  /** Format a USD amount in the active currency, e.g. "€44" or "Rs. 14,304". */
  format: (usd: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

const STORAGE_KEY = 'slowdays.currency';

function readInitial(): CurrencyCode {
  if (typeof window === 'undefined') return 'USD';
  const saved = window.localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
  return saved && saved in CURRENCIES ? saved : 'USD';
}

export function formatAmount(usd: number, meta: CurrencyMeta): string {
  const value = usd * meta.rate;
  // Round LKR to the nearest 10 so it reads like a real shelf price.
  const rounded = meta.code === 'LKR' ? Math.round(value / 10) * 10 : Math.round(value);
  const number = rounded.toLocaleString('en-US', {
    minimumFractionDigits: meta.decimals,
    maximumFractionDigits: meta.decimals,
  });
  return meta.code === 'LKR' ? `${meta.symbol} ${number}` : `${meta.symbol}${number}`;
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [code, setCode] = useState<CurrencyCode>(readInitial);

  const setCurrency = useCallback((next: CurrencyCode) => {
    setCode(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode: ignore */
    }
  }, []);

  const value = useMemo<CurrencyContextValue>(() => {
    const meta = CURRENCIES[code];
    return {
      currency: meta,
      setCurrency,
      convert: (usd) => usd * meta.rate,
      format: (usd) => formatAmount(usd, meta),
    };
  }, [code, setCurrency]);

  return createElement(CurrencyContext.Provider, { value }, children);
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used inside <CurrencyProvider>');
  return ctx;
}
