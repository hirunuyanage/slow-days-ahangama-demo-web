/**
 * Slow Days wordmark: monoline geometric capitals drawn as SVG strokes
 * (no font dependency), plus a "sun on the horizon" monogram.
 * The same paths are exported as /public/logo.svg for print and social use.
 */

/** Each letter: [x offset, path]. Cap height 24, drawn on a 2px monoline. */
const LETTERS: [number, string][] = [
  // S
  [0, 'M11.6 3.4C10.4 1.3 8.4 0 6 0 2.8 0 .4 2.5.4 5.7c0 6.5 11.4 5.8 11.4 12.6 0 3.3-2.5 5.7-5.8 5.7-2.6 0-4.8-1.5-5.8-3.7'],
  // L
  [22, 'M0 0v24h11'],
  // O
  [41, 'M12 0a12 12 0 1 0 0 24a12 12 0 1 0 0-24z'],
  // W
  [74, 'M0 0l6.2 24L12 5.5 17.8 24 24 0'],
  // D
  [120, 'M0 0v24h5.5C12.9 24 18 18.6 18 12S12.9 0 5.5 0z'],
  // A
  [146, 'M0 24 10 0l10 24M3.9 15.2h12.2'],
  // Y
  [175, 'M0 0l9 11.5L18 0M9 11.5V24'],
  // S
  [202, 'M11.6 3.4C10.4 1.3 8.4 0 6 0 2.8 0 .4 2.5.4 5.7c0 6.5 11.4 5.8 11.4 12.6 0 3.3-2.5 5.7-5.8 5.7-2.6 0-4.8-1.5-5.8-3.7'],
];

export const WORDMARK_WIDTH = 214;

export function Wordmark({
  className = '',
  strokeWidth = 1.9,
  title = 'Slow Days',
}: {
  className?: string;
  strokeWidth?: number;
  title?: string;
}) {
  return (
    <svg
      viewBox={`-2 -2 ${WORDMARK_WIDTH + 4} 28`}
      className={className}
      role="img"
      aria-label={title}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="round"
    >
      {LETTERS.map(([x, d], i) => (
        <path key={i} d={d} transform={`translate(${x} 0)`} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

/** Monogram: a half sun resting on the horizon. */
export function SunMark({ className = '', strokeWidth = 1.6 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
      <circle cx="24" cy="24" r="22" vectorEffect="non-scaling-stroke" />
      <path d="M11 30a13 13 0 0 1 26 0" vectorEffect="non-scaling-stroke" />
      <path d="M6 30h36" vectorEffect="non-scaling-stroke" />
      <path d="M14 35h20M19 39.5h10" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Full lock-up used in the header: wordmark with "Ahangama" set small beneath. */
export function Logo({ className = '', sub = true }: { className?: string; sub?: boolean }) {
  return (
    <span className={`inline-flex flex-col items-center ${className}`}>
      <Wordmark className="h-[15px] w-auto sm:h-[17px]" />
      {sub && <span className="mt-[7px] text-[8.5px] font-medium uppercase leading-none tracking-[0.62em] opacity-80 pl-[0.62em]">Ahangama</span>}
    </span>
  );
}
