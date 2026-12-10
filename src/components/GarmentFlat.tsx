import { useId } from 'react';
import type { GarmentKind, WeaveKind } from '../data/products';

/**
 * Fashion "technical flats": clean vector line drawings of each garment,
 * filled with the chosen colourway. Drawn on a 400 × 480 canvas.
 */

export type FlatView = 'front' | 'back' | 'detail';

interface Shape {
  outline: string;
  /** Seams, plackets, pockets: drawn as fine lines. */
  lines: string[];
  /** Lines shown only on the front view. */
  front?: string[];
  /** Lines shown only on the back view. */
  back?: string[];
  buttons?: [number, number][];
  /** viewBox used for the close-up crop. */
  detail: string;
  /** Hand block-print motifs. */
  print?: boolean;
}

const SHIRT_OUTLINE =
  'M163 86C178 97 222 97 237 86L284 101C293 104 298 110 301 119L337 214L301 229L277 170L279 392C240 399 160 399 121 392L123 170L99 229L63 214L99 119C102 110 107 104 116 101Z';

const SHAPES: Record<Exclude<GarmentKind, 'coord'>, Shape> = {
  overshirt: {
    outline: SHIRT_OUTLINE,
    lines: [
      'M116 101C119 125 121 148 123 170',
      'M284 101C281 125 279 148 277 170',
      'M107 205L92 199M293 205L308 199',
      'M123 382C160 388 240 388 277 382',
    ],
    front: [
      'M163 86L176 125L200 133L224 125L237 86',
      'M163 86L200 133L237 86',
      'M200 133V395',
      'M209 133V394',
      'M226 168H262V204C250 209 238 209 226 204Z',
      'M226 176H262',
    ],
    back: ['M118 132C160 140 240 140 282 132', 'M200 138V150', 'M163 86C178 92 222 92 237 86'],
    buttons: [[204.5, 160], [204.5, 205], [204.5, 250], [204.5, 295], [204.5, 340]],
    detail: '140 70 140 168',
  },
  tee: {
    outline:
      'M168 84C178 103 222 103 232 84L282 99C291 102 296 108 299 116L326 178L292 192L276 158L278 392C240 399 160 399 122 392L124 158L108 192L74 178L101 116C104 108 109 102 118 99Z',
    lines: [
      'M118 99C121 120 122 140 124 158',
      'M282 99C279 120 278 140 276 158',
      'M88 172L104 179M312 172L296 179',
      'M124 382C160 388 240 388 276 382',
    ],
    front: ['M176 86C186 98 214 98 224 86', 'M188 148C192 144 198 144 202 148C206 152 212 152 216 148M196 140A5 5 0 0 1 206 140'],
    back: ['M168 84C180 90 220 90 232 84', 'M176 88C188 93 212 93 224 88'],
    detail: '150 70 140 168',
  },
  tank: {
    outline:
      'M168 76C174 122 226 122 232 76L250 76C252 110 262 140 284 158L286 392C240 399 160 399 114 392L116 158C138 140 148 110 150 76Z',
    lines: ['M157 78C160 112 170 136 186 146', 'M243 78C240 112 230 136 214 146', 'M116 382C160 388 240 388 284 382'],
    front: ['M174 78C182 112 218 112 226 78'],
    back: ['M170 78C180 98 220 98 230 78'],
    detail: '140 66 120 144',
  },
  kimono: {
    outline:
      'M166 82C180 95 220 95 234 82L344 98L350 232L272 232L276 402C240 409 160 409 124 402L128 232L50 232L56 98Z',
    lines: ['M128 101L128 232', 'M272 101L272 232', 'M54 218L128 218M346 218L272 218', 'M126 390C160 396 240 396 274 390'],
    front: ['M166 82C181 150 187 260 190 405', 'M234 82C219 150 213 260 210 405', 'M178 84C190 150 196 260 200 405'],
    back: ['M166 82C182 90 218 90 234 82', 'M200 92V404'],
    detail: '150 70 150 180',
    print: true,
  },
  trousers: {
    outline: 'M138 66H262L270 120L294 412H212L200 172L188 412H106L130 120Z',
    lines: ['M138 86H262', 'M106 398H188M212 398H294', 'M162 66V86M238 66V86M200 66V86'],
    front: ['M170 86L174 160', 'M230 86L226 160', 'M200 86V158C200 166 196 170 190 172', 'M140 94L160 130', 'M260 94L240 130'],
    back: ['M150 110H182V128H150ZM218 110H250V128H218Z', 'M200 86V172'],
    detail: '120 50 160 190',
  },
  shorts: {
    outline: 'M126 132H274L289 330H210L200 236L190 330H111Z',
    lines: ['M126 152H274', 'M112 316H190M210 316H288'],
    front: ['M200 152V230', 'M192 152C188 172 182 178 176 182M208 152C212 172 218 178 224 182', 'M131 160L148 196M269 160L252 196'],
    back: ['M150 172H180V190H150ZM220 172H250V190H220Z', 'M200 152V236'],
    detail: '120 110 160 190',
  },
  dress: {
    outline: 'M176 118L200 150L224 118L232 200C250 280 280 352 302 418C240 432 160 432 98 418C120 352 150 280 168 200Z',
    lines: ['M168 200C190 207 210 207 232 200', 'M100 408C160 420 240 420 300 408'],
    front: ['M176 118L172 62M224 118L228 62', 'M200 207C196 280 188 350 180 424', 'M182 124L200 148L218 124'],
    back: ['M176 118L184 62M224 118L216 62', 'M176 118C190 124 210 124 224 118', 'M200 207V426'],
    detail: '140 50 120 160',
  },
  skirt: {
    outline: 'M148 118H252L254 140C270 236 290 330 306 412C240 424 160 424 94 412C110 330 130 236 146 140Z',
    lines: ['M146 140H254', 'M96 400C160 412 240 412 304 400'],
    front: ['M228 140C220 240 214 330 212 420', 'M252 148L276 182M252 148L262 194'],
    back: ['M200 140V422', 'M176 118V140M224 118V140'],
    detail: '120 100 170 200',
  },
};

/** Camp shirt over a drawstring short, drawn as one composition. */
function CoordFlat({ view, lineColor, fill, uid }: { view: FlatView; lineColor: string; fill: string; uid: string }) {
  return (
    <>
      <g transform="translate(78 4) scale(0.61)">
        <GarmentPaths shape={SHAPES.overshirt} view={view} lineColor={lineColor} fill={fill} uid={uid} />
      </g>
      <g transform="translate(86 184) scale(0.57)">
        <GarmentPaths shape={SHAPES.shorts} view={view} lineColor={lineColor} fill={fill} uid={uid} />
      </g>
    </>
  );
}

function GarmentPaths({ shape, view, lineColor, fill, uid }: { shape: Shape; view: FlatView; lineColor: string; fill: string; uid?: string }) {
  const extra = view === 'back' ? shape.back ?? [] : shape.front ?? [];
  return (
    <g>
      <path d={shape.outline} fill={fill} />
      {uid && <path d={shape.outline} fill={`url(#${uid}-weave)`} />}
      {uid && shape.print && (
        <g clipPath={`url(#${uid}-clip)`}>
          <rect x="0" y="0" width="400" height="480" fill={`url(#${uid}-print)`} />
        </g>
      )}
      {uid && <path d={shape.outline} fill={`url(#${uid}-shade)`} />}
      <g fill="none" stroke={lineColor} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        {[...shape.lines, ...extra].map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      {view !== 'back' &&
        shape.buttons?.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.4" fill="none" stroke={lineColor} strokeWidth="1" />
        ))}
      <path d={shape.outline} fill="none" stroke={lineColor} strokeWidth="1.5" strokeLinejoin="round" />
    </g>
  );
}

function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function WeavePattern({ id, weave, dark }: { id: string; weave: WeaveKind; dark: boolean }) {
  const c = dark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.07)';
  switch (weave) {
    case 'twill':
      return (
        <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 0V6" stroke={c} strokeWidth="1.4" />
        </pattern>
      );
    case 'herringbone':
      return (
        <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 0L5 5L0 10M5 0L10 5L5 10" fill="none" stroke={c} strokeWidth="0.9" />
        </pattern>
      );
    case 'slub':
      return (
        <pattern id={id} width="18" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 2H7M10 2H13M3 5.5H11M14 5.5H18" stroke={c} strokeWidth="1.1" />
        </pattern>
      );
    default:
      return (
        <pattern id={id} width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0.5H4M0.5 0V4" stroke={c} strokeWidth="0.5" />
        </pattern>
      );
  }
}

export function GarmentFlat({
  kind,
  color,
  weave = 'plain',
  view = 'front',
  className = '',
  title,
}: {
  kind: GarmentKind;
  color: string;
  weave?: WeaveKind;
  view?: FlatView;
  className?: string;
  title?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const dark = luminance(color) < 0.32;
  const lineColor = dark ? 'rgba(255,255,255,0.55)' : 'rgba(20,18,16,0.62)';
  const shape = kind === 'coord' ? null : SHAPES[kind];
  const viewBox = view === 'detail' ? (shape ? shape.detail : '120 40 160 190') : '0 0 400 480';

  return (
    <svg viewBox={viewBox} className={className} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <WeavePattern id={`${uid}-weave`} weave={weave} dark={dark} />
        <linearGradient id={`${uid}-shade`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.14" />
        </linearGradient>
        {shape?.print && (
          <>
            <clipPath id={`${uid}-clip`}>
              <path d={shape.outline} />
            </clipPath>
            <pattern id={`${uid}-print`} width="54" height="54" patternUnits="userSpaceOnUse">
              <g fill="none" stroke={dark ? 'rgba(255,255,255,0.35)' : 'rgba(30,20,14,0.32)'} strokeWidth="1">
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cx="14" cy="9" rx="3.2" ry="5.5" transform={`rotate(${a} 14 15)`} />
                ))}
                <circle cx="14" cy="15" r="1.6" />
                <path d="M36 34C40 42 44 46 50 48M40 40L46 36M43 44L49 42" />
              </g>
            </pattern>
          </>
        )}
      </defs>
      {kind === 'coord' ? (
        <CoordFlat view={view} lineColor={lineColor} fill={color} uid={uid} />
      ) : (
        shape && <GarmentPaths shape={shape} view={view} lineColor={lineColor} fill={color} uid={uid} />
      )}
    </svg>
  );
}
