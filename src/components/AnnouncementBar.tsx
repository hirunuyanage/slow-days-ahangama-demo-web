import { useEffect, useState } from 'react';

const MESSAGES = [
  'Reserve online, try on at our Galle Road store',
  'Same-day tuk-tuk delivery to Ahangama, Kabalana and Weligama villas',
  'Prices shown in your currency',
  'Open daily, 9:00 AM – 10:00 PM',
];

export default function AnnouncementBar() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % MESSAGES.length), 4200);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="relative z-50 h-9 overflow-hidden bg-deep text-white" role="region" aria-label="Store news">
      {MESSAGES.map((m, n) => (
        <p
          key={m}
          aria-hidden={n !== i}
          className={`caps-sm absolute inset-0 grid place-items-center px-4 text-center transition-all duration-700 ease-silk ${
            n === i ? 'translate-y-0 opacity-100' : n === (i + MESSAGES.length - 1) % MESSAGES.length ? '-translate-y-3 opacity-0' : 'translate-y-3 opacity-0'
          }`}
        >
          {m}
        </p>
      ))}
    </div>
  );
}
