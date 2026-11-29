import type { CSSProperties, ReactNode } from "react";

/**
 * Hand-drawn studio details (inline SVG, palette colours only).
 * All of these are decorative: aria-hidden, no text, no client logos.
 */
export const C = {
  cream: "#F6F1EA",
  petrol: "#1D4A5E",
  coral: "#E06A4E",
  sea: "#A9C3C5",
  butter: "#F2D27A",
  ink: "#16232B",
  paper: "#FFFAF3",
};

const S = { fill: "none", stroke: C.ink, strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

type Deco = { className?: string; style?: CSSProperties };

function Svg({ vb, children, className = "", style }: { vb: string; children: ReactNode } & Deco) {
  return (
    <svg className={`art ${className}`} style={style} viewBox={vb} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

/* ---------- loose graphic bits ---------- */

/** Torn coloured paper piece. */
export function PaperTear({ color = "coral", variant = 0, className, style }: { color?: keyof typeof C; variant?: 0 | 1 | 2 } & Deco) {
  const d = [
    "M6 22 18 8 40 14 66 4 92 12 116 6 134 24 126 52 136 78 112 96 82 90 52 100 24 92 8 70 14 44Z",
    "M4 30 30 6 58 16 88 2 118 14 138 40 124 66 134 92 98 100 70 88 40 102 14 84 20 56Z",
    "M10 12 48 4 74 14 112 6 132 30 120 58 134 84 104 98 70 90 36 100 6 76 18 44Z",
  ][variant];
  return (
    <Svg vb="0 0 142 106" className={className} style={style}>
      <path d={d} fill={C[color]} />
      <path d={d} fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2" strokeDasharray="2 5" />
    </Svg>
  );
}

/** Dry brush stroke. */
export function Brush({ color = "butter", className, style }: { color?: keyof typeof C } & Deco) {
  return (
    <Svg vb="0 0 260 44" className={className} style={style}>
      <path
        d="M6 26C34 12 70 14 104 18c40 4 72-8 110-6 20 1 34 6 42 10-12 4-30 4-48 6-34 3-62 12-100 12-36 0-66-4-92-6-4-1-8-3-10-8Z"
        fill={C[color]}
      />
      <path d="M20 32c30 3 66 5 100 3" stroke="rgba(255,255,255,.4)" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M236 14l10-4M242 22l12-1M232 30l9 2" stroke={C[color]} strokeWidth="2.4" strokeLinecap="round" />
    </Svg>
  );
}

/** Masking tape. */
export function Tape({ className, style, color = "butter" }: { color?: keyof typeof C } & Deco) {
  return (
    <span className={`tape tape-${color} ${className ?? ""}`} style={style} aria-hidden="true" />
  );
}

/** Hand-drawn arrow; draws itself when scrolled into view. */
export function HandArrow({ variant = 0, color = "ink", className, style }: { variant?: 0 | 1 | 2; color?: keyof typeof C } & Deco) {
  const p = [
    { vb: "0 0 150 80", line: "M6 12C34 70 100 76 140 40", head: "M118 34 141 40 128 60" },
    { vb: "0 0 150 80", line: "M8 64C40 8 100 6 142 36", head: "M122 24 143 37 120 46" },
    { vb: "0 0 100 120", line: "M18 6C-6 54 40 80 70 108", head: "M52 100 71 110 74 88" },
  ][variant];
  return (
    <Svg vb={p.vb} className={`draw-svg ${className ?? ""}`} style={style}>
      <g data-draw="" stroke={C[color]} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={p.line} pathLength={1} />
        <path d={p.head} pathLength={1} className="draw-head" />
      </g>
    </Svg>
  );
}

/** Little sparks / star accents. */
export function Sparks({ color = "coral", className, style }: { color?: keyof typeof C } & Deco) {
  return (
    <Svg vb="0 0 60 60" className={className} style={style}>
      <g stroke={C[color]} strokeWidth="3.2" strokeLinecap="round" fill="none">
        <path d="M26 4 30 20" />
        <path d="M8 14 22 24" />
        <path d="M4 36 20 36" />
        <path d="M46 8 38 20" />
      </g>
    </Svg>
  );
}

export function Star({ color = "butter", className, style }: { color?: keyof typeof C } & Deco) {
  return (
    <Svg vb="0 0 60 60" className={className} style={style}>
      <path d="M30 4 36 24 56 30 36 36 30 56 24 36 4 30 24 24Z" fill={C[color]} />
    </Svg>
  );
}

/** Wavy connecting line that draws on scroll. */
const WAVE = (() => {
  let d = "M4 22";
  for (let x = 4; x < 1290; x += 86) d += `C${x + 20} ${x % 172 === 4 ? 4 : 40} ${x + 46} ${x % 172 === 4 ? 40 : 4} ${x + 86} 22`;
  return d;
})();
export function Squiggle({ color = "coral", className, style }: { color?: keyof typeof C } & Deco) {
  return (
    <Svg vb="0 0 1300 44" className={`draw-svg ${className ?? ""}`} style={style}>
      <g data-draw="" stroke={C[color]} strokeWidth="3" strokeLinecap="round" fill="none">
        <path d={WAVE} pathLength={1} />
      </g>
    </Svg>
  );
}

/* ---------- drawing primitives for the compositions ---------- */

const Magnifier = ({ x = 0, y = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <circle cx="26" cy="26" r="20" {...S} fill={C.paper} fillOpacity=".7" />
    <path d="M40 41 58 60" {...S} strokeWidth="5" />
    <path d="M14 20c3-6 8-9 14-9" {...S} strokeWidth="1.8" />
  </g>
);

const Notebook = ({ x = 0, y = 0, r = 0, fill = C.petrol }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x="0" y="0" width="46" height="60" rx="4" {...S} fill={fill} />
    <path d="M34 0v60" stroke={C.ink} strokeWidth="2" opacity=".5" />
    <path d="M8 16h18M8 24h14" stroke={C.cream} strokeWidth="2" strokeLinecap="round" />
  </g>
);

const Camera = ({ x = 0, y = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M10 14 16 4h22l6 10" {...S} fill={C.coral} />
    <rect x="0" y="12" width="70" height="46" rx="7" {...S} fill={C.paper} />
    <rect x="2" y="12" width="66" height="14" rx="5" fill={C.coral} stroke="none" />
    <circle cx="35" cy="38" r="15" {...S} fill={C.petrol} />
    <circle cx="35" cy="38" r="6" fill={C.sea} stroke={C.ink} strokeWidth="1.8" />
    <circle cx="60" cy="20" r="2.6" fill={C.butter} stroke={C.ink} strokeWidth="1.4" />
  </g>
);

const Frame = ({ x = 0, y = 0, r = 0, fill = C.sea }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x="0" y="0" width="50" height="60" rx="2" {...S} fill={C.paper} />
    <rect x="6" y="6" width="38" height="38" fill={fill} stroke={C.ink} strokeWidth="1.6" />
    <path d="M8 40 20 26l10 10 6-6 8 10" fill="none" stroke={C.ink} strokeWidth="1.8" strokeLinejoin="round" />
    <circle cx="33" cy="16" r="4" fill={C.butter} stroke={C.ink} strokeWidth="1.5" />
  </g>
);

const Browser = ({ x = 0, y = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x="0" y="0" width="84" height="62" rx="5" {...S} fill={C.paper} />
    <path d="M0 14h84" {...S} strokeWidth="1.8" />
    <circle cx="8" cy="7" r="2.2" fill={C.coral} />
    <circle cx="16" cy="7" r="2.2" fill={C.butter} />
    <circle cx="24" cy="7" r="2.2" fill={C.sea} />
    <rect x="8" y="22" width="34" height="22" fill={C.butter} stroke={C.ink} strokeWidth="1.6" />
    <path d="M8 22 42 44M42 22 8 44" stroke={C.ink} strokeWidth="1.2" opacity=".55" />
    <path d="M50 24h26M50 32h20M50 40h24M8 52h50" {...S} strokeWidth="1.8" />
  </g>
);

const Cursor = ({ x = 0, y = 0 }) => (
  <path transform={`translate(${x} ${y})`} d="M0 0 0 22 6 17 10 27 15 25 11 15 19 14Z" {...S} fill={C.coral} strokeWidth="1.8" />
);

const Chart = ({ x = 0, y = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="0" y="34" width="16" height="26" {...S} fill={C.sea} />
    <rect x="22" y="20" width="16" height="40" {...S} fill={C.butter} />
    <rect x="44" y="4" width="16" height="56" {...S} fill={C.coral} />
    <path d="M-4 62h70" {...S} strokeWidth="1.8" />
  </g>
);

const Swatches = ({ x = 0, y = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x="0" y="0" width="64" height="84" rx="3" {...S} fill={C.paper} />
    <rect x="6" y="6" width="52" height="18" fill={C.coral} stroke={C.ink} strokeWidth="1.5" />
    <rect x="6" y="26" width="52" height="16" fill={C.butter} stroke={C.ink} strokeWidth="1.5" />
    <rect x="6" y="44" width="52" height="14" fill={C.sea} stroke={C.ink} strokeWidth="1.5" />
    <rect x="6" y="60" width="52" height="14" fill={C.petrol} stroke={C.ink} strokeWidth="1.5" />
  </g>
);

const Bezier = ({ x = 0, y = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M4 52C14 4 54 4 64 40" {...S} />
    <path d="M4 52 18 22M64 40 52 14" stroke={C.coral} strokeWidth="1.6" strokeLinecap="round" fill="none" />
    <rect x="1" y="49" width="7" height="7" fill={C.paper} stroke={C.ink} strokeWidth="1.8" />
    <rect x="61" y="37" width="7" height="7" fill={C.paper} stroke={C.ink} strokeWidth="1.8" />
    <circle cx="18" cy="22" r="3.4" fill={C.coral} />
    <circle cx="52" cy="14" r="3.4" fill={C.coral} />
  </g>
);

const Rise = ({ x = 0, y = 0 }) => (
  <g transform={`translate(${x} ${y})`} {...S} strokeWidth="2.6">
    <path d="M2 54C22 50 34 30 54 24 66 20 76 12 88 4" data-draw="" pathLength={1} />
    <path d="M70 2 90 3 86 22" data-draw="" pathLength={1} className="draw-head" />
  </g>
);

/* ---------- service compositions (kept asymmetric on purpose) ---------- */

export function ServiceArt({ name, className }: { name: "branding" | "social" | "web" | "growth"; className?: string }) {
  if (name === "branding")
    return (
      <Svg vb="0 0 150 110" className={`sart ${className ?? ""}`}>
        <path d="M14 30 36 12 70 18 92 8 126 24 120 70 134 96 90 102 52 96 18 100 8 66Z" fill={C.sea} opacity=".75" />
        <Swatches x={74} y={10} r={7} />
        <Bezier x={14} y={34} />
        <path d="M16 92h46" {...S} strokeWidth="1.8" strokeDasharray="1 7" />
      </Svg>
    );
  if (name === "social")
    return (
      <Svg vb="0 0 150 110" className={`sart ${className ?? ""}`}>
        <path d="M70 18 104 6 138 28 130 64 142 92 100 100 60 92Z" fill={C.butter} opacity=".85" />
        <Frame x={86} y={14} r={9} />
        <Camera x={8} y={30} r={-6} />
      </Svg>
    );
  if (name === "web")
    return (
      <Svg vb="0 0 150 110" className={`sart ${className ?? ""}`}>
        <path d="M6 28 40 8 76 16 112 4 142 30 130 74 140 98 96 104 54 98 14 102 12 64Z" fill={C.coral} opacity=".7" />
        <Browser x={20} y={20} r={-3} />
        <Cursor x={86} y={58} />
        <path d="M112 12 100 24l12 12M124 12l12 12-12 12" {...S} strokeWidth="2.4" transform="translate(-4 4)" />
      </Svg>
    );
  return (
    <Svg vb="0 0 150 110" className={`sart ${className ?? ""}`}>
      <path d="M8 40 30 14 64 22 94 6 128 22 142 56 124 92 82 100 40 96 12 80Z" fill={C.sea} opacity=".8" />
      <Chart x={26} y={30} />
      <Magnifier x={86} y={30} r={8} />
      <Rise x={16} y={8} />
    </Svg>
  );
}

/* ---------- process compositions ---------- */

export function StepArt({ name, className }: { name: "listen" | "plan" | "make" | "grow"; className?: string }) {
  const cls = `stepart ${className ?? ""}`;
  if (name === "listen")
    return (
      <Svg vb="0 0 140 100" className={cls}>
        <Notebook x={14} y={20} r={-6} />
        <Magnifier x={64} y={18} r={6} />
        <path d="M104 12c6-8 20-6 18 6-1 6-10 6-10 14" {...S} strokeWidth="2" />
        <circle cx="112" cy="46" r="2.4" fill={C.ink} />
      </Svg>
    );
  if (name === "plan")
    return (
      <Svg vb="0 0 140 100" className={cls}>
        <rect x="10" y="22" width="60" height="50" {...S} fill={C.butter} transform="rotate(-8 40 47)" />
        <rect x="42" y="14" width="60" height="50" {...S} fill={C.coral} transform="rotate(5 72 39)" />
        <rect x="64" y="34" width="58" height="48" {...S} fill={C.paper} transform="rotate(-3 93 58)" />
        <path d="M74 48h36M74 58h28M74 68h34" {...S} strokeWidth="1.8" />
        <path d="M52 30 66 24" {...S} strokeWidth="1.8" />
      </Svg>
    );
  if (name === "make")
    return (
      <Svg vb="0 0 140 100" className={cls}>
        <Camera x={6} y={26} r={-5} />
        <Browser x={64} y={14} r={4} />
        <Cursor x={104} y={52} />
      </Svg>
    );
  return (
    <Svg vb="0 0 140 100" className={cls}>
      <Chart x={18} y={22} />
      <Rise x={44} y={4} />
      <path d="M108 14 112 26 124 30 112 34 108 46 104 34 92 30 104 26Z" {...S} fill={C.butter} strokeWidth="1.8" />
    </Svg>
  );
}
