import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Horizontal product rail that works with every input:
 * trackpad swipe and touch (native scroll + snap), mouse drag, arrow buttons,
 * and keyboard (focus the rail, then use the arrow keys).
 * A progress bar under the rail shows where you are and how much is left.
 */
export default function Rail({ children, label }: { children: ReactNode; label: string }) {
  const el = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState({ start: 0, size: 1 });
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ active: false, x: 0, left: 0, moved: 0 });

  const measure = useCallback(() => {
    const s = el.current;
    if (!s) return;
    const max = s.scrollWidth - s.clientWidth;
    const size = s.scrollWidth ? s.clientWidth / s.scrollWidth : 1;
    setProgress({ start: max > 0 ? (s.scrollLeft / max) * (1 - size) : 0, size });
    setEdges({ atStart: s.scrollLeft <= 4, atEnd: s.scrollLeft >= max - 4 });
  }, []);

  useEffect(() => {
    measure();
    const s = el.current;
    if (!s) return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(s);
    return () => ro.disconnect();
  }, [measure]);

  const page = (dir: number) => {
    const s = el.current;
    if (!s) return;
    const card = s.firstElementChild as HTMLElement | null;
    const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(s).columnGap || '0') : s.clientWidth * 0.8;
    const perView = Math.max(1, Math.floor((s.clientWidth + 1) / step));
    s.scrollBy({ left: dir * step * perView, behavior: 'smooth' });
  };

  // Mouse drag (touch and trackpad already scroll natively).
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !el.current) return;
    drag.current = { active: true, x: e.clientX, left: el.current.scrollLeft, moved: 0 };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active || !el.current) return;
    const dx = e.clientX - d.x;
    d.moved = Math.max(d.moved, Math.abs(dx));
    if (d.moved > 4 && !dragging) {
      setDragging(true);
      el.current.setPointerCapture(e.pointerId);
    }
    if (d.moved > 4) el.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    if (dragging) {
      setDragging(false);
    }
  };
  // A drag should never also open the product it ended on.
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved > 4) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = 0;
    }
  };

  const arrow = (dir: -1 | 1, disabled: boolean) => (
    <button
      type="button"
      onClick={() => page(dir)}
      disabled={disabled}
      aria-label={dir < 0 ? 'Previous pieces' : 'Next pieces'}
      className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full bg-white/95 text-ink shadow-[0_8px_24px_-12px_rgba(18,59,57,0.45)] ring-1 ring-ink/10 transition duration-300 ease-silk hover:bg-deep hover:text-white disabled:pointer-events-none disabled:opacity-0"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d={dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
      </svg>
    </button>
  );

  return (
    <div className="group/rail relative">
      <div
        ref={el}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={measure}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className={`no-scrollbar flex gap-3 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 outline-none sm:scroll-px-8 sm:gap-5 sm:px-8 lg:scroll-px-12 lg:px-12 ${
          dragging ? 'cursor-grabbing select-none' : 'cursor-grab snap-x snap-mandatory scroll-smooth'
        } focus-visible:ring-1 focus-visible:ring-ink/30`}
      >
        {children}
      </div>

      {/* Edge arrows, centred on the product images (4:5, so ~40% of the card height). */}
      <div className="pointer-events-none absolute inset-x-0 top-[38%] hidden -translate-y-1/2 justify-between px-3 md:flex lg:px-6">
        {arrow(-1, edges.atStart)}
        {arrow(1, edges.atEnd)}
      </div>

      {/* Progress: how far along the rail you are. */}
      <div className="mx-5 mt-10 flex items-center gap-6 sm:mx-8 lg:mx-12">
        <div className="relative h-[2px] flex-1 overflow-hidden bg-ink/10" aria-hidden="true">
          <div
            className="absolute inset-y-0 bg-deep transition-[left] duration-150 ease-out"
            style={{ left: `${progress.start * 100}%`, width: `${progress.size * 100}%` }}
          />
        </div>
        <div className="flex gap-2 md:hidden">
          {arrow(-1, edges.atStart)}
          {arrow(1, edges.atEnd)}
        </div>
      </div>
    </div>
  );
}
