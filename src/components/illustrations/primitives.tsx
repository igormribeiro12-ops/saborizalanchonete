import type { ReactNode } from "react";

export interface Ids {
  id: (name: string) => string;
  url: (name: string) => string;
}

export function makeIds(raw: string): Ids {
  const base = `sz${raw.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return {
    id: (name) => `${base}-${name}`,
    url: (name) => `url(#${base}-${name})`,
  };
}

export const C = {
  creme: "#F6EBDC",
  cremeSuave: "#EFE2D0",
  cremeDestaque: "#E7D4BC",
  linha: "#D9C5AE",
  cafe: "#3B2314",
  cafeClaro: "#7A5C43",
  caramelo: "#C87D32",
  espresso: "#23140B",
  branco: "#FFF9F0",
} as const;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface Pt {
  x: number;
  y: number;
  r: number;
  a: number;
}

const round = (n: number) => Math.round(n * 100) / 100;

export function scatter(seed: number, count: number): Pt[] {
  const rand = mulberry32(seed);
  return Array.from({ length: count }, () => ({
    x: round(rand()),
    y: round(rand()),
    r: round(rand()),
    a: round(rand() * 360),
  }));
}

export const CRUMBS = scatter(11, 70);
export const GRAINS = scatter(23, 120);
export const SHREDS = scatter(37, 26);
export const SPOTS = scatter(51, 14);
export const BUBBLES = scatter(73, 16);

export function CommonDefs({ ids }: { ids: Ids }) {
  return (
    <defs>
      <radialGradient id={ids.id("golden")} cx="0.38" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#F5CB85" />
        <stop offset="0.5" stopColor="#DE9849" />
        <stop offset="1" stopColor="#A9591B" />
      </radialGradient>
      <radialGradient id={ids.id("goldenLight")} cx="0.38" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#FAE2AE" />
        <stop offset="0.6" stopColor="#EDBC70" />
        <stop offset="1" stopColor="#C4833A" />
      </radialGradient>
      <radialGradient id={ids.id("mandioca")} cx="0.36" cy="0.28" r="0.82">
        <stop offset="0" stopColor="#F8D886" />
        <stop offset="0.55" stopColor="#E6A947" />
        <stop offset="1" stopColor="#B26C26" />
      </radialGradient>
      <linearGradient id={ids.id("ceramic")} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#DCC8AC" />
        <stop offset="0.32" stopColor="#FCF6EE" />
        <stop offset="0.68" stopColor="#F2E4D0" />
        <stop offset="1" stopColor="#CDB593" />
      </linearGradient>
      <radialGradient id={ids.id("plate")} cx="0.5" cy="0.4" r="0.7">
        <stop offset="0" stopColor="#FCF7EF" />
        <stop offset="0.72" stopColor="#F1E4D2" />
        <stop offset="1" stopColor="#D8C2A5" />
      </radialGradient>
      <linearGradient id={ids.id("shine")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.65" />
        <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={ids.id("cylinder")} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#000000" stopOpacity="0.28" />
        <stop offset="0.22" stopColor="#FFFFFF" stopOpacity="0.28" />
        <stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0" />
        <stop offset="0.8" stopColor="#000000" stopOpacity="0.08" />
        <stop offset="1" stopColor="#000000" stopOpacity="0.32" />
      </linearGradient>
      <linearGradient id={ids.id("toast")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#F0C47E" />
        <stop offset="1" stopColor="#C4843B" />
      </linearGradient>
      <linearGradient id={ids.id("cuscuz")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#F6CF5A" />
        <stop offset="1" stopColor="#D2952A" />
      </linearGradient>
      <radialGradient id={ids.id("cuscuzTop")} cx="0.45" cy="0.4" r="0.7">
        <stop offset="0" stopColor="#FCE592" />
        <stop offset="1" stopColor="#ECBB46" />
      </radialGradient>
      <radialGradient id={ids.id("tapioca")} cx="0.42" cy="0.35" r="0.8">
        <stop offset="0" stopColor="#FFFDF8" />
        <stop offset="0.7" stopColor="#F7EEDF" />
        <stop offset="1" stopColor="#E6D3B4" />
      </radialGradient>
      <radialGradient id={ids.id("coffee")} cx="0.4" cy="0.4" r="0.7">
        <stop offset="0" stopColor="#6B3B1E" />
        <stop offset="0.75" stopColor="#3E1F0F" />
        <stop offset="1" stopColor="#9A6438" />
      </radialGradient>
    </defs>
  );
}

export function GroundShadow({ cx = 100, cy = 174, rx = 60, ry = 7 }: { cx?: number; cy?: number; rx?: number; ry?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={C.cafe} opacity={0.13} />;
}

export function Plate({ ids, cy = 150, rx = 82, ry = 22 }: { ids: Ids; cy?: number; rx?: number; ry?: number }) {
  return (
    <g>
      <ellipse cx={100} cy={cy + 5} rx={rx} ry={ry} fill={C.cafe} opacity={0.12} />
      <ellipse cx={100} cy={cy} rx={rx} ry={ry} fill={ids.url("plate")} />
      <ellipse
        cx={100}
        cy={cy - 2}
        rx={rx * 0.72}
        ry={ry * 0.66}
        fill="none"
        stroke={C.linha}
        strokeWidth={1.2}
        opacity={0.9}
      />
    </g>
  );
}

export function Steam({ x, y, scale = 1, color = C.cafeClaro }: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="none" stroke={color} strokeLinecap="round" strokeWidth={2.4} opacity={0.6}>
      <path className="steam-path" d="M-10 0 C -18 -10, -2 -16, -10 -28" />
      <path className="steam-path" d="M0 -2 C 8 -10, -8 -18, 0 -32 C 4 -38, 12 -36, 10 -30 C 8 -26, 2 -28, 0 -32" />
      <path className="steam-path" d="M10 0 C 2 -10, 18 -16, 10 -28" />
    </g>
  );
}

export function Svg({
  children,
  label,
  className,
  viewBox = "0 0 200 200",
}: {
  children: ReactNode;
  label: string;
  className?: string;
  viewBox?: string;
}) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className={className} xmlns="http://www.w3.org/2000/svg">
      {children}
    </svg>
  );
}
