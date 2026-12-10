import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../lib/smoothScroll';
import { href } from '../lib/router';
import { STORE } from '../data/products';

function useLocalTime() {
  const fmt = () =>
    new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Colombo' });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = window.setInterval(() => setT(fmt()), 20_000);
    return () => window.clearInterval(id);
  }, []);
  return t;
}

/** Full-screen opener: a line-drawn sun setting into the Indian Ocean. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const time = useLocalTime();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
      intro
        .from('[data-h-line]', { scaleX: 0, transformOrigin: '50% 50%', duration: 2.2 }, 0.1)
        .from('[data-h-sun]', { y: 120, opacity: 0, duration: 2.6 }, 0.25)
        .from('[data-h-ripple]', { scaleX: 0, opacity: 0, stagger: 0.08, duration: 1.6 }, 0.8)
        .from('[data-h-word]', { yPercent: 110, duration: 1.5, stagger: 0.08 }, 0.5)
        .from('[data-h-fade]', { opacity: 0, y: 14, duration: 1.2, stagger: 0.08 }, 1.0);
      if (reduce) intro.progress(1);

      if (!reduce) {
        gsap.to('[data-h-sun]', {
          y: 150,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to('[data-h-copy]', {
          y: -60,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        });
      }
    }, el);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="grain relative h-[calc(100svh-104px)] min-h-[600px] overflow-hidden bg-sand sm:h-[calc(100svh-112px)]" aria-label="Slow Days">
      <svg className="absolute inset-x-0 top-0 h-[46%] w-full sm:h-full" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F6EBDD" />
            <stop offset="1" stopColor="#F1C9A5" />
          </linearGradient>
          <linearGradient id="hero-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9CC3BC" />
            <stop offset="1" stopColor="#EFE3D0" />
          </linearGradient>
          <radialGradient id="hero-sun" cx="0.5" cy="0.35" r="0.7">
            <stop offset="0" stopColor="#F2B654" />
            <stop offset="1" stopColor="#D9643F" />
          </radialGradient>
          <clipPath id="above-horizon">
            <rect x="0" y="0" width="1000" height="300" />
          </clipPath>
        </defs>
        <rect x="-500" y="-200" width="2000" height="500" fill="url(#hero-sky)" />
        <rect x="-500" y="300" width="2000" height="540" fill="url(#hero-sea)" opacity="0.75" />
        <g clipPath="url(#above-horizon)">
          <g data-h-sun>
            <circle cx="500" cy="282" r="150" fill="url(#hero-sun)" />
            <circle cx="500" cy="282" r="150" fill="none" stroke="#B9472F" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
          </g>
        </g>
        <line data-h-line x1="0" y1="300" x2="1000" y2="300" stroke="#1E5F5B" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
        {[
          [316, 230],
          [330, 170],
          [344, 118],
          [358, 74],
          [372, 38],
        ].map(([y, w]) => (
          <line
            key={y}
            data-h-ripple
            x1={500 - w / 2}
            x2={500 + w / 2}
            y1={y}
            y2={y}
            stroke="#D9643F"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
            opacity="0.7"
          />
        ))}
      </svg>

      <div className="wrap relative z-10 flex h-full flex-col justify-between py-6 sm:py-8">
        <div className="flex items-start justify-between">
          <p data-h-fade className="caps-sm max-w-[16ch] leading-5 sm:max-w-none">
            Season 27 <span className="text-sea">— The linen edit</span>
          </p>
          <p data-h-fade className="caps-sm text-right leading-5">
            <span className="hidden sm:inline">{STORE.coordinates} · </span>Ahangama {time}
          </p>
        </div>

        <div data-h-copy className="grid items-end gap-8 lg:grid-cols-12">
          <h1 className="lg:col-span-8">
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-h-word className="display block text-[15vw] sm:text-[11vw] lg:text-[8.2vw]">
                The art of
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.24em] -mb-[0.1em]">
              <span data-h-word className="editorial block text-[17vw] italic text-sunset sm:text-[12.5vw] lg:text-[9.4vw]">
                slowing down
              </span>
            </span>
          </h1>
          <div className="lg:col-span-4 lg:pb-[1.4vw]">
            <p data-h-fade className="max-w-[34ch] text-[14px] leading-6 text-ink/80">
              Handcrafted coastal apparel and island resort wear for the modern traveller. Loomed, dyed and sewn on the south coast of Sri
              Lanka.
            </p>
            <div data-h-fade className="mt-6 flex flex-wrap gap-3">
              <a href={href.collection('women')} className="btn-dark">
                Shop women
              </a>
              <a href={href.collection('men')} className="btn-line">
                Shop men
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
