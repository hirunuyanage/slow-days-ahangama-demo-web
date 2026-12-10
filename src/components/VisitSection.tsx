import { STORE } from '../data/products';

const PLACES = [
  { name: 'Ahangama surf breaks', time: '2 min', x: 438, y: 228 },
  { name: 'Kabalana Beach', time: '3 min', x: 320, y: 256 },
  { name: 'Weligama Bay', time: '10 min', x: 742, y: 150 },
];

/** Line map of the south coast: Galle Road hugging the shoreline. */
function CoastMap() {
  return (
    <svg viewBox="0 0 900 420" className="h-full w-full" role="img" aria-label="Map: Slow Days on Galle Road, Ahangama, near Kabalana Beach, the Ahangama surf breaks and Weligama Bay">
      {/* ocean hatching */}
      <g stroke="#1E5F5B" strokeWidth="0.6" opacity="0.35">
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M0 ${300 + i * 10}C220 ${286 + i * 10} 380 ${304 + i * 10} 560 ${262 + i * 10}S800 ${188 + i * 10} 900 ${180 + i * 10}`} fill="none" />
        ))}
      </g>
      {/* shoreline */}
      <path d="M0 290C120 282 220 300 320 262C380 240 410 250 450 232C540 196 600 236 680 176C720 146 770 132 820 150C850 160 880 150 900 140" fill="none" stroke="#0A0A0A" strokeWidth="1.2" />
      {/* Galle Road */}
      <path d="M0 252C130 246 230 262 330 228C390 208 420 214 470 198C550 170 610 200 690 146C730 120 780 108 900 112" fill="none" stroke="#0A0A0A" strokeWidth="1" strokeDasharray="5 6" />
      <text x="96" y="238" className="fill-mute" style={{ font: '500 10px Inter, sans-serif', letterSpacing: '0.18em' }}>
        GALLE ROAD · A2
      </text>
      <text x="80" y="366" className="fill-mute" style={{ font: 'italic 18px "Instrument Serif", serif' }}>
        Indian Ocean
      </text>
      {PLACES.map((p) => (
        <g key={p.name}>
          <circle cx={p.x} cy={p.y} r="3.5" fill="#fff" stroke="#0A0A0A" strokeWidth="1" />
          <text x={p.x + 10} y={p.y + 22} style={{ font: '500 10px Inter, sans-serif', letterSpacing: '0.14em' }}>
            {p.name.toUpperCase()}
          </text>
          <text x={p.x + 10} y={p.y + 36} className="fill-mute" style={{ font: '400 11px Inter, sans-serif' }}>
            {p.time} from the store
          </text>
        </g>
      ))}
      {/* the store */}
      <g>
        <circle cx="402" cy="214" r="15" fill="none" stroke="#C4553A" strokeWidth="0.8">
          <animate attributeName="r" values="8;22;8" dur="4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;0;0.7" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="402" cy="214" r="6" fill="#C4553A" />
        <line x1="402" y1="208" x2="402" y2="120" stroke="#0A0A0A" strokeWidth="0.8" />
        <text x="410" y="118" style={{ font: '500 11px Inter, sans-serif', letterSpacing: '0.2em' }}>
          SLOW DAYS
        </text>
        <text x="410" y="134" className="fill-mute" style={{ font: '400 11px Inter, sans-serif' }}>
          Galle Road, Ahangama
        </text>
      </g>
      {/* compass */}
      <g transform="translate(850 54)" stroke="#0A0A0A" strokeWidth="0.8" fill="none">
        <circle r="16" />
        <path d="M0 -12V12M-4 -6L0 -12L4 -6" />
        <text y="-22" textAnchor="middle" stroke="none" fill="#0A0A0A" style={{ font: '500 9px Inter, sans-serif' }}>
          N
        </text>
      </g>
    </svg>
  );
}

export default function VisitSection() {
  return (
    <section id="visit" className="border-t border-line bg-white py-24 sm:py-32" aria-labelledby="visit-title">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4" data-reveal>
          <p className="caps text-sea">The store</p>
          <h2 id="visit-title" className="mt-6">
            <span className="display block text-[13vw] sm:text-[64px] lg:text-[72px]">Visit us</span>
            <span className="editorial block text-[13vw] italic text-sunset sm:text-[64px] lg:text-[72px]">in Ahangama</span>
          </h2>
          <dl className="mt-10 space-y-6 text-[14px] leading-6">
            <div>
              <dt className="caps-sm text-mute">Address</dt>
              <dd className="mt-1">{STORE.address}</dd>
            </div>
            <div>
              <dt className="caps-sm text-mute">Hours</dt>
              <dd className="mt-1">{STORE.hours}</dd>
            </div>
            <div>
              <dt className="caps-sm text-mute">Coordinates</dt>
              <dd className="mt-1 tabular-nums">{STORE.coordinates}</dd>
            </div>
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={STORE.mapsUrl} target="_blank" rel="noreferrer" className="btn-dark">
              Open in Google Maps
            </a>
            <a href={STORE.directionsUrl} target="_blank" rel="noreferrer" className="btn-line">
              Directions
            </a>
          </div>
        </div>
        <div className="lg:col-span-8" data-reveal>
          <div className="grain relative aspect-[900/420] w-full bg-shell">
            <CoastMap />
          </div>
          <ul className="mt-6 grid grid-cols-3 divide-x divide-line border-y border-line">
            {PLACES.map((p) => (
              <li key={p.name} className="px-4 py-5 first:pl-0 sm:px-6">
                <p className="display text-[34px] sm:text-[44px]">{p.time.replace(' min', '')}<span className="text-[0.4em] tracking-normal"> min</span></p>
                <p className="caps-sm mt-2 text-mute">{p.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
