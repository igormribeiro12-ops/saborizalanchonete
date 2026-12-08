"use client";

import { useId, type ReactNode } from "react";
import type { IllustrationKind } from "@/data/menu";
import {
  BUBBLES,
  C,
  CRUMBS,
  CommonDefs,
  GRAINS,
  GroundShadow,
  Plate,
  SHREDS,
  SPOTS,
  Steam,
  Svg,
  makeIds,
  type Ids,
} from "./primitives";

export type FillingKey = "manteiga" | "presunto" | "ovo" | "carne" | "frango";

export function fillingFromVariant(variant?: string | null): FillingKey {
  const v = (variant ?? "").toLowerCase();
  if (v.includes("carne")) return "carne";
  if (v.includes("frango")) return "frango";
  if (v.includes("ovo")) return "ovo";
  if (v.includes("presunto")) return "presunto";
  return "manteiga";
}

interface JuiceTone {
  base: string;
  light: string;
  deep: string;
}

export const juiceTones: Record<string, JuiceTone> = {
  Acerola: { base: "#C9351F", light: "#E9694A", deep: "#9C2414" },
  Goiaba: { base: "#E06770", light: "#F3A09A", deep: "#B9434E" },
  Cajá: { base: "#E8A521", light: "#F6CD5E", deep: "#C17F0F" },
  Cupuaçu: { base: "#E4CFA0", light: "#F4E8C8", deep: "#C8A970" },
  Laranja: { base: "#EC8A1F", light: "#F8B655", deep: "#C96A0E" },
  "Abacaxi com hortelã": { base: "#E2C94A", light: "#F2E38C", deep: "#B9A22C" },
};

function juiceTone(variant?: string | null, fallback = "Laranja"): JuiceTone {
  return juiceTones[variant ?? ""] ?? juiceTones[fallback];
}

/* ---------- Salgados ---------- */

function Crumbs({ x, y, w, h, clip, count = 60, light = "#F8D99C", dark = "#94501A" }: { x: number; y: number; w: number; h: number; clip: string; count?: number; light?: string; dark?: string }) {
  return (
    <g clipPath={clip}>
      {CRUMBS.slice(0, count).map((p, i) => (
        <circle
          key={i}
          cx={x + p.x * w}
          cy={y + p.y * h}
          r={i % 3 === 0 ? 0.8 + p.r * 1.1 : 0.9 + p.r * 1.6}
          fill={i % 3 === 0 ? dark : light}
          opacity={i % 3 === 0 ? 0.55 : 0.75}
        />
      ))}
    </g>
  );
}

const COXINHA_PATH =
  "M0 -110 C -4 -96, -40 -62, -40 -32 C -40 -8, -22 3, 0 3 C 22 3, 40 -8, 40 -32 C 40 -62, 4 -96, 0 -110 Z";

function CoxinhaShape({ ids, x, y, s, grad, n }: { ids: Ids; x: number; y: number; s: number; grad: string; n: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <clipPath id={ids.id(`cx-${n}`)}>
        <path d={COXINHA_PATH} />
      </clipPath>
      <path d={COXINHA_PATH} fill={ids.url(grad)} />
      <Crumbs x={-42} y={-108} w={84} h={112} clip={ids.url(`cx-${n}`)} />
      <ellipse cx={-15} cy={-52} rx={7} ry={22} fill="#FFFFFF" opacity={0.22} transform="rotate(18 -15 -52)" />
      <path d="M-34 -14 C -24 0, 24 0, 34 -14" fill="none" stroke="#8A4514" strokeWidth={3} opacity={0.18} />
    </g>
  );
}

function Coxinha({ ids, mandioca }: { ids: Ids; mandioca?: boolean }) {
  const grad = mandioca ? "mandioca" : "golden";
  return (
    <g>
      <Plate ids={ids} cy={154} rx={78} ry={20} />
      <CoxinhaShape ids={ids} x={136} y={150} s={0.62} grad={grad} n="b" />
      <CoxinhaShape ids={ids} x={90} y={158} s={0.92} grad={grad} n="a" />
      {mandioca && (
        <g opacity={0.9}>
          <path d="M146 92 c 4 -8, 12 -8, 14 -2" stroke="#5F7A35" strokeWidth={2.4} fill="none" strokeLinecap="round" />
          <ellipse cx={156} cy={88} rx={7} ry={3.4} fill="#6E8B3D" transform="rotate(-30 156 88)" />
        </g>
      )}
    </g>
  );
}

function Pastel({ ids, vento }: { ids: Ids; vento?: boolean }) {
  const grad = vento ? "goldenLight" : "golden";
  return (
    <g>
      <Plate ids={ids} cy={150} rx={84} ry={22} />
      <g transform="rotate(-7 100 120)">
        <clipPath id={ids.id("pastel")}>
          <rect x={34} y={vento ? 80 : 88} width={132} height={vento ? 66 : 56} rx={vento ? 26 : 14} />
        </clipPath>
        <rect x={34} y={vento ? 80 : 88} width={132} height={vento ? 66 : 56} rx={vento ? 26 : 14} fill={ids.url(grad)} />
        <rect
          x={40}
          y={vento ? 86 : 93}
          width={120}
          height={vento ? 54 : 46}
          rx={vento ? 22 : 10}
          fill="none"
          stroke="#9A5219"
          strokeWidth={3.2}
          strokeDasharray="1.5 5"
          strokeLinecap="round"
          opacity={0.45}
        />
        <g clipPath={ids.url("pastel")}>
          {BUBBLES.map((b, i) => (
            <ellipse
              key={i}
              cx={46 + b.x * 108}
              cy={(vento ? 90 : 98) + b.y * (vento ? 48 : 38)}
              rx={(vento ? 3 : 1.8) + b.r * (vento ? 6 : 3)}
              ry={(vento ? 2.4 : 1.4) + b.r * (vento ? 4.5 : 2.2)}
              fill={i % 4 === 0 ? "#A85A1B" : "#FBE0A8"}
              opacity={i % 4 === 0 ? 0.35 : 0.7}
            />
          ))}
          <rect x={34} y={vento ? 80 : 88} width={132} height={12} fill={ids.url("shine")} opacity={0.6} />
        </g>
      </g>
    </g>
  );
}

function Enroladinho({ ids }: { ids: Ids }) {
  return (
    <g>
      <Plate ids={ids} cy={150} rx={84} ry={22} />
      <g transform="rotate(-8 100 124)">
        <rect x={30} y={110} width={140} height={26} rx={13} fill="#B54A30" />
        <rect x={30} y={110} width={140} height={10} rx={5} fill="#D9735A" opacity={0.6} />
        <clipPath id={ids.id("enr")}>
          <rect x={44} y={100} width={112} height={46} rx={22} />
        </clipPath>
        <rect x={44} y={100} width={112} height={46} rx={22} fill={ids.url("golden")} />
        <g clipPath={ids.url("enr")}>
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M${58 + i * 28} 98 C ${72 + i * 28} 112, ${52 + i * 28} 132, ${68 + i * 28} 150`}
              fill="none"
              stroke="#9C5419"
              strokeWidth={4}
              opacity={0.35}
            />
          ))}
          <rect x={44} y={100} width={112} height={14} fill={ids.url("shine")} opacity={0.55} />
        </g>
        <Crumbs x={44} y={100} w={112} h={46} clip={ids.url("enr")} count={24} light="#F6D294" />
      </g>
    </g>
  );
}

function Empada({ ids }: { ids: Ids }) {
  return (
    <g>
      <Plate ids={ids} cy={156} rx={74} ry={18} />
      <path d="M56 118 L68 158 Q100 166 132 158 L144 118 Z" fill="#D58F45" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${62 + i * 9.5} 120 L${70 + i * 7.6} 159`} stroke="#A5601F" strokeWidth={1.6} opacity={0.45} />
      ))}
      <path d="M56 118 L68 158 Q100 166 132 158 L144 118 Z" fill={ids.url("cylinder")} opacity={0.6} />
      <ellipse cx={100} cy={118} rx={46} ry={13} fill="#E7AB5E" />
      <path d="M58 118 C 58 84, 142 84, 142 118 Q100 130 58 118 Z" fill={ids.url("golden")} />
      {Array.from({ length: 14 }, (_, i) => {
        const t = (i / 13) * Math.PI;
        return (
          <circle
            key={i}
            cx={100 - Math.cos(t) * 44}
            cy={118 + Math.sin(t) * 12}
            r={3.2}
            fill="#C77A2E"
            opacity={0.55}
          />
        );
      })}
      <ellipse cx={86} cy={98} rx={14} ry={6} fill="#FFFFFF" opacity={0.3} transform="rotate(-14 86 98)" />
      <circle cx={100} cy={104} r={2.2} fill="#8A4514" opacity={0.5} />
    </g>
  );
}

/* ---------- Assados ---------- */

function Assados({ ids }: { ids: Ids }) {
  return (
    <g>
      <Plate ids={ids} cy={152} rx={84} ry={22} />
      <ellipse cx={78} cy={116} rx={30} ry={24} fill={ids.url("golden")} />
      <ellipse cx={70} cy={106} rx={12} ry={6} fill="#FFFFFF" opacity={0.25} />
      {SPOTS.slice(0, 10).map((p, i) => (
        <ellipse key={i} cx={60 + p.x * 36} cy={100 + p.y * 22} rx={1.8} ry={0.9} fill={C.branco} transform={`rotate(${p.a} ${60 + p.x * 36} ${100 + p.y * 22})`} />
      ))}
      <path d="M112 146 L146 92 L170 146 Q140 154 112 146 Z" fill={ids.url("goldenLight")} />
      <path d="M122 140 L146 102 M146 102 L160 140" stroke="#B26C26" strokeWidth={2} opacity={0.35} fill="none" />
      <circle cx={146} cy={122} r={6} fill="#B5402A" opacity={0.8} />
      <rect x={52} y={124} width={66} height={30} rx={9} fill={ids.url("golden")} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M56 ${131 + i * 7} Q85 ${128 + i * 7} 114 ${131 + i * 7}`} stroke="#FBE0A8" strokeWidth={1.6} fill="none" opacity={0.7} />
      ))}
    </g>
  );
}

function MiniPizza({ ids }: { ids: Ids }) {
  return (
    <g>
      <Plate ids={ids} cy={146} rx={86} ry={24} />
      <ellipse cx={100} cy={134} rx={64} ry={30} fill="#B26E2E" />
      <ellipse cx={100} cy={128} rx={64} ry={30} fill="#DB9C52" />
      <ellipse cx={100} cy={127} rx={53} ry={23} fill="#B23F28" />
      {SPOTS.map((p, i) => (
        <ellipse
          key={i}
          cx={58 + p.x * 84}
          cy={112 + p.y * 30}
          rx={6 + p.r * 7}
          ry={3 + p.r * 3}
          fill={i % 3 === 0 ? "#E9B65A" : "#F4D684"}
          opacity={0.95}
        />
      ))}
      {[
        [76, 120],
        [118, 116],
        [102, 136],
        [134, 132],
      ].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={5} ry={3.4} fill="#2C1D12" />
          <ellipse cx={x} cy={y} rx={1.8} ry={1.1} fill="#6A5442" />
        </g>
      ))}
      {[
        [92, 118],
        [66, 132],
      ].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={8} ry={4.4} fill="#D2553A" />
          <ellipse cx={x} cy={y} rx={5} ry={2.6} fill="#E8826A" />
        </g>
      ))}
      {GRAINS.slice(0, 22).map((p, i) => (
        <circle key={i} cx={60 + p.x * 80} cy={112 + p.y * 30} r={0.9} fill="#5F7A35" />
      ))}
    </g>
  );
}

function PaoDeQueijo({ ids }: { ids: Ids }) {
  const balls: [number, number, number][] = [
    [100, 112, 22],
    [74, 132, 24],
    [128, 134, 24],
  ];
  return (
    <g>
      <Plate ids={ids} cy={152} rx={80} ry={21} />
      <defs>
        <radialGradient id={ids.id("pq")} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#F7DC96" />
          <stop offset="0.6" stopColor="#E3AE5E" />
          <stop offset="1" stopColor="#B8792F" />
        </radialGradient>
      </defs>
      {balls.map(([x, y, r], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y + r * 0.85} rx={r * 0.9} ry={r * 0.22} fill={C.cafe} opacity={0.12} />
          <circle cx={x} cy={y} r={r} fill={ids.url("pq")} />
          <path d={`M${x - r * 0.5} ${y - r * 0.35} q ${r * 0.25} ${-r * 0.2} ${r * 0.5} 0`} stroke="#A8692A" strokeWidth={1.4} fill="none" opacity={0.55} />
          <path d={`M${x + r * 0.05} ${y + r * 0.2} q ${r * 0.2} ${-r * 0.15} ${r * 0.45} ${r * 0.05}`} stroke="#A8692A" strokeWidth={1.2} fill="none" opacity={0.45} />
          <ellipse cx={x - r * 0.35} cy={y - r * 0.45} rx={r * 0.28} ry={r * 0.14} fill="#FFFFFF" opacity={0.35} transform={`rotate(-25 ${x - r * 0.35} ${y - r * 0.45})`} />
        </g>
      ))}
    </g>
  );
}

function Bolo({ ids }: { ids: Ids }) {
  const A = [46, 104];
  const B = [150, 90];
  const Cc = [164, 116];
  const H = 44;
  const bands: [number, number, string][] = [
    [0, 6, "#5A2E17"],
    [6, 17, "#EBC891"],
    [17, 22, "#7A3D1F"],
    [22, 33, "#E5BE85"],
    [33, 37, "#7A3D1F"],
    [37, 44, "#E0B57A"],
  ];
  const face = (p: number[], q: number[], t0: number, t1: number) =>
    `${p[0]},${p[1] + t0} ${q[0]},${q[1] + t0} ${q[0]},${q[1] + t1} ${p[0]},${p[1] + t1}`;
  return (
    <g>
      <Plate ids={ids} cy={158} rx={80} ry={20} />
      {bands.map(([t0, t1, c], i) => (
        <polygon key={`s${i}`} points={face(Cc, B, t0, t1)} fill={c} />
      ))}
      <polygon points={face(Cc, B, 0, H)} fill="#000000" opacity={0.16} />
      {bands.map(([t0, t1, c], i) => (
        <polygon key={`f${i}`} points={face(A, Cc, t0, t1)} fill={c} />
      ))}
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${Cc[0]},${Cc[1]}`} fill="#5A2E17" />
      <polygon points={`${A[0] + 20},${A[1] - 3} ${B[0] - 18},${B[1] + 3} ${B[0] - 8},${B[1] + 8}`} fill="#8A5236" opacity={0.5} />
      {[70, 98, 128, 150].map((x, i) => {
        const y = A[1] + ((x - A[0]) / (Cc[0] - A[0])) * (Cc[1] - A[1]) + 5;
        return <rect key={i} x={x - 3} y={y - 2} width={6} height={8 + (i % 2) * 6} rx={3} fill="#5A2E17" />;
      })}
      <path d="M106 92 C 96 92, 94 104, 106 110 C 118 104, 116 92, 106 92 Z" fill="#C8321F" />
      <path d="M100 92 Q106 86 112 92 Q106 95 100 92 Z" fill="#5F7A35" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={102 + (i % 2) * 6} cy={98 + Math.floor(i / 2) * 5} r={0.8} fill="#F8D99C" />
      ))}
    </g>
  );
}

/* ---------- Sanduíche ---------- */

function Misto({ ids }: { ids: Ids }) {
  const P1 = [40, 106];
  const P2 = [124, 86];
  const P3 = [162, 108];
  const P4 = [78, 130];
  const T = 26;
  const band = (a: number[], b: number[], t0: number, t1: number) =>
    `${a[0]},${a[1] + t0} ${b[0]},${b[1] + t0} ${b[0]},${b[1] + t1} ${a[0]},${a[1] + t1}`;
  const layers: [number, number, string][] = [
    [0, 9, "#D89B52"],
    [9, 13, "#F2C744"],
    [13, 16, "#E08E8A"],
    [16, 26, "#E8BD7B"],
  ];
  return (
    <g>
      <Plate ids={ids} cy={152} rx={86} ry={22} />
      {layers.map(([t0, t1, c], i) => (
        <polygon key={`l${i}`} points={band(P1, P4, t0, t1)} fill={c} />
      ))}
      {layers.map(([t0, t1, c], i) => (
        <polygon key={`r${i}`} points={band(P4, P3, t0, t1)} fill={c} />
      ))}
      <polygon points={band(P4, P3, 0, T)} fill="#000000" opacity={0.1} />
      {[96, 120, 142].map((x, i) => {
        const y = P4[1] + ((x - P4[0]) / (P3[0] - P4[0])) * (P3[1] - P4[1]) + 12;
        return <rect key={i} x={x - 3} y={y} width={6} height={7 + i * 2} rx={3} fill="#F2C744" />;
      })}
      <clipPath id={ids.id("misto")}>
        <polygon points={`${P1} ${P2} ${P3} ${P4}`} />
      </clipPath>
      <polygon points={`${P1} ${P2} ${P3} ${P4}`} fill={ids.url("toast")} />
      <g clipPath={ids.url("misto")}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line
            key={i}
            x1={30 + i * 22}
            y1={150}
            x2={84 + i * 22}
            y2={70}
            stroke="#8F531C"
            strokeWidth={4}
            strokeLinecap="round"
            opacity={0.45}
          />
        ))}
        <polygon points={`${P1} ${P2} ${P3} ${P4}`} fill="none" stroke="#A9682A" strokeWidth={6} opacity={0.55} />
      </g>
      <line x1={P1[0] + 4} y1={P1[1]} x2={P3[0] - 4} y2={P3[1]} stroke={C.creme} strokeWidth={1.4} opacity={0.5} />
    </g>
  );
}

/* ---------- Recheios ---------- */

export function Filling({ kind, cx, cy, w }: { kind: FillingKey; cx: number; cy: number; w: number }) {
  if (kind === "manteiga") {
    return (
      <g>
        <path d={`M${cx - w * 0.38} ${cy + 3} q ${w * 0.38} ${w * 0.16} ${w * 0.76} 0`} stroke="#F7E39A" strokeWidth={4} fill="none" opacity={0.8} strokeLinecap="round" />
        <rect x={cx - w * 0.16} y={cy - w * 0.14} width={w * 0.32} height={w * 0.22} rx={3} fill="#F9E7A2" transform={`rotate(-10 ${cx} ${cy})`} />
        <rect x={cx - w * 0.16} y={cy - w * 0.14} width={w * 0.32} height={w * 0.07} rx={2} fill="#FFFFFF" opacity={0.5} transform={`rotate(-10 ${cx} ${cy})`} />
      </g>
    );
  }
  if (kind === "ovo") {
    return (
      <g>
        <path
          d={`M${cx - w * 0.42} ${cy + 2} C ${cx - w * 0.48} ${cy - w * 0.18}, ${cx - w * 0.06} ${cy - w * 0.26}, ${cx + w * 0.16} ${cy - w * 0.16} C ${cx + w * 0.46} ${cy - w * 0.2}, ${cx + w * 0.5} ${cy + w * 0.08}, ${cx + w * 0.26} ${cy + w * 0.12} C ${cx} ${cy + w * 0.2}, ${cx - w * 0.3} ${cy + w * 0.16}, ${cx - w * 0.42} ${cy + 2} Z`}
          fill="#FFFDF6"
        />
        <ellipse cx={cx} cy={cy - w * 0.04} rx={w * 0.14} ry={w * 0.1} fill="#F2A71E" />
        <ellipse cx={cx - w * 0.04} cy={cy - w * 0.08} rx={w * 0.05} ry={w * 0.03} fill="#FFFFFF" opacity={0.6} />
        {SHREDS.slice(0, 8).map((p, i) => (
          <rect key={i} x={cx - w * 0.36 + p.x * w * 0.72} y={cy - w * 0.12 + p.y * w * 0.2} width={4} height={1.6} rx={0.8} fill="#F2CB55" transform={`rotate(${p.a} ${cx - w * 0.36 + p.x * w * 0.72} ${cy})`} />
        ))}
      </g>
    );
  }
  if (kind === "presunto") {
    return (
      <g>
        <path d={`M${cx - w * 0.36} ${cy - w * 0.04} q ${w * 0.18} ${-w * 0.18} ${w * 0.4} ${-w * 0.06} q ${w * 0.14} ${w * 0.12} ${w * 0.3} ${w * 0.02} l ${-w * 0.04} ${w * 0.18} q ${-w * 0.3} ${w * 0.12} ${-w * 0.64} ${w * 0.02} Z`} fill="#E79A98" />
        <path d={`M${cx - w * 0.3} ${cy - w * 0.02} q ${w * 0.3} ${-w * 0.08} ${w * 0.56} 0`} stroke="#F6C3BE" strokeWidth={2} fill="none" />
        <path d={`M${cx - w * 0.2} ${cy - w * 0.16} l ${w * 0.36} ${-w * 0.04} l ${w * 0.06} ${w * 0.16} l ${-w * 0.1} ${w * 0.14} q ${-w * 0.08} ${-w * 0.04} ${-w * 0.12} ${w * 0.06} q ${-w * 0.06} ${-w * 0.06} ${-w * 0.16} ${-w * 0.04} Z`} fill="#F3CF6A" opacity={0.95} />
      </g>
    );
  }
  const shredColors = kind === "carne" ? ["#7A3417", "#9C4A22", "#5E2710"] : ["#E3BC86", "#CFA06A", "#F0D2A4"];
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={w * 0.4} ry={w * 0.14} fill={shredColors[1]} opacity={0.9} />
      {SHREDS.map((p, i) => {
        const x = cx - w * 0.38 + p.x * w * 0.76;
        const y = cy - w * 0.14 + p.y * w * 0.22;
        const len = 5 + p.r * 6;
        const rad = (p.a * Math.PI) / 180;
        return (
          <path
            key={i}
            d={`M${x} ${y} q ${Math.cos(rad) * len * 0.5} ${Math.sin(rad) * len * 0.5 - 2} ${Math.cos(rad) * len} ${Math.sin(rad) * len * 0.4}`}
            stroke={shredColors[i % 3]}
            strokeWidth={2.4}
            strokeLinecap="round"
            fill="none"
          />
        );
      })}
      <path d={`M${cx - w * 0.3} ${cy + w * 0.06} q ${w * 0.1} ${w * 0.1} ${w * 0.2} 0 q ${w * 0.1} ${w * 0.12} ${w * 0.22} 0 q ${w * 0.08} ${w * 0.08} ${w * 0.16} -2`} stroke="#F2CB55" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.95} />
      {kind === "frango" &&
        SPOTS.slice(0, 6).map((p, i) => (
          <circle key={i} cx={cx - w * 0.3 + p.x * w * 0.6} cy={cy - w * 0.1 + p.y * w * 0.14} r={1.3} fill="#6E8B3D" />
        ))}
    </g>
  );
}

const fillingStrip: Record<FillingKey, { main: string; accent: string }> = {
  manteiga: { main: "#F7E39A", accent: "#FFF3C4" },
  presunto: { main: "#E79A98", accent: "#F3CF6A" },
  ovo: { main: "#FBF1CF", accent: "#F2A71E" },
  carne: { main: "#843A19", accent: "#F2CB55" },
  frango: { main: "#E1B77F", accent: "#F2CB55" },
};

export function Cuscuz({ ids, filling }: { ids: Ids; filling: FillingKey }) {
  const side = "M46 146 L58 104 A42 11 0 0 0 142 104 L154 146 A54 14 0 0 1 46 146 Z";
  return (
    <g>
      <Plate ids={ids} cy={150} rx={86} ry={22} />
      <clipPath id={ids.id("cz")}>
        <path d={side} />
        <ellipse cx={100} cy={104} rx={42} ry={11} />
      </clipPath>
      <path d={side} fill={ids.url("cuscuz")} />
      <ellipse cx={100} cy={104} rx={42} ry={11} fill={ids.url("cuscuzTop")} />
      <g clipPath={ids.url("cz")}>
        {GRAINS.map((p, i) => (
          <circle key={i} cx={44 + p.x * 112} cy={92 + p.y * 58} r={0.7 + p.r * 0.9} fill={i % 2 ? "#FCE7A0" : "#C48A1E"} opacity={i % 2 ? 0.8 : 0.45} />
        ))}
        <path d={side} fill={ids.url("cylinder")} opacity={0.45} />
      </g>
      <Filling kind={filling} cx={100} cy={102} w={70} />
    </g>
  );
}

export function Tapioca({ ids, filling }: { ids: Ids; filling: FillingKey }) {
  const strip = fillingStrip[filling];
  const top = "M34 122 L162 100 C 176 150, 70 178, 34 122 Z";
  const chordY = (x: number) => 122 - ((x - 34) / 128) * 22;
  return (
    <g>
      <Plate ids={ids} cy={146} rx={90} ry={28} />
      <path d="M34 128 L162 106 C 176 156, 70 184, 34 128 Z" fill="#E6D2B2" />
      <path d={`M36 ${chordY(36) + 1} L160 ${chordY(160) + 1} L158 ${chordY(158) - 7} Q 100 ${chordY(100) - 11} 40 ${chordY(40) - 6} Z`} fill={strip.main} />
      {SHREDS.slice(0, 22).map((p, i) => {
        const x = 42 + p.x * 112;
        return (
          <circle
            key={i}
            cx={x}
            cy={chordY(x) - 3 - p.y * 5}
            r={1.8 + p.r * 2}
            fill={i % 3 === 0 ? strip.accent : strip.main}
          />
        );
      })}
      <clipPath id={ids.id("tp")}>
        <path d={top} />
      </clipPath>
      <path d={top} fill={ids.url("tapioca")} />
      <g clipPath={ids.url("tp")}>
        {SPOTS.map((p, i) => (
          <ellipse key={i} cx={58 + p.x * 96} cy={118 + p.y * 34} rx={3 + p.r * 6} ry={1.6 + p.r * 2.4} fill="#E3C48F" opacity={0.5} transform={`rotate(-10 ${58 + p.x * 96} ${118 + p.y * 34})`} />
        ))}
        {GRAINS.slice(0, 70).map((p, i) => (
          <circle key={i} cx={36 + p.x * 130} cy={100 + p.y * 64} r={0.6} fill="#D9C5AE" opacity={0.8} />
        ))}
        <path d="M70 146 C 100 160, 140 150, 158 126" stroke="#C9A877" strokeWidth={5} opacity={0.25} fill="none" strokeLinecap="round" />
        <path d="M50 124 L150 107" stroke="#FFFFFF" strokeWidth={5} opacity={0.6} strokeLinecap="round" />
      </g>
      <path d="M34 122 L162 100" stroke="#E2CDAA" strokeWidth={1.2} fill="none" />
    </g>
  );
}

/* ---------- Bebidas ---------- */

function Garnish({ tone, variant, x, y }: { tone: JuiceTone; variant: string; x: number; y: number }) {
  if (variant === "Abacaxi com hortelã") {
    return (
      <g>
        <path d={`M${x} ${y} q 10 -18 24 -14 q -6 14 -24 14 Z`} fill="#5E8B3A" />
        <path d={`M${x} ${y} q -4 -20 8 -28 q 6 14 -8 28 Z`} fill="#77A548" />
        <path d={`M${x} ${y} l 18 -12`} stroke="#3F6524" strokeWidth={1} />
      </g>
    );
  }
  if (variant === "Acerola") {
    return (
      <g>
        <circle cx={x} cy={y - 6} r={8} fill={tone.base} />
        <circle cx={x + 11} cy={y - 2} r={6.5} fill={tone.deep} />
        <ellipse cx={x - 2} cy={y - 9} rx={2.6} ry={1.6} fill="#FFFFFF" opacity={0.55} />
        <path d={`M${x} ${y - 14} q 2 -6 7 -7`} stroke="#5F7A35" strokeWidth={1.6} fill="none" />
      </g>
    );
  }
  return (
    <g>
      <circle cx={x} cy={y - 4} r={13} fill={tone.deep} />
      <circle cx={x} cy={y - 4} r={10.5} fill={variant === "Cupuaçu" ? "#F4E8C8" : tone.light} />
      {variant === "Laranja" &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={x} y1={y - 4} x2={x + Math.cos((i * Math.PI) / 3) * 10} y2={y - 4 + Math.sin((i * Math.PI) / 3) * 10} stroke={tone.base} strokeWidth={1.2} />
        ))}
      {variant !== "Laranja" && <circle cx={x} cy={y - 4} r={4} fill={tone.base} opacity={0.6} />}
    </g>
  );
}

function SucoCopo({ ids, variant }: { ids: Ids; variant: string }) {
  const tone = juiceTone(variant, "Laranja");
  const glass = "M64 60 L72 164 Q73 172 81 172 L119 172 Q127 172 128 164 L136 60 Z";
  return (
    <g>
      <GroundShadow rx={44} />
      <clipPath id={ids.id("glass")}>
        <path d={glass} />
      </clipPath>
      <line x1={122} y1={26} x2={104} y2={150} stroke={C.caramelo} strokeWidth={6} strokeLinecap="round" />
      <line x1={122} y1={26} x2={118} y2={54} stroke={C.creme} strokeWidth={6} strokeDasharray="4 6" strokeLinecap="round" />
      <g clipPath={ids.url("glass")}>
        <rect x={60} y={80} width={80} height={100} fill={tone.base} opacity={0.94} />
        <rect x={60} y={80} width={80} height={100} fill={ids.url("cylinder")} opacity={0.6} />
        <rect x={60} y={80} width={80} height={8} fill={tone.light} />
        {BUBBLES.slice(0, 8).map((b, i) => (
          <circle key={i} cx={76 + b.x * 48} cy={96 + b.y * 66} r={1 + b.r * 1.6} fill="#FFFFFF" opacity={0.35} />
        ))}
        <rect x={80} y={84} width={14} height={12} rx={3} fill="#FFFFFF" opacity={0.3} transform="rotate(12 87 90)" />
      </g>
      <path d={glass} fill="#FFFFFF" opacity={0.12} />
      <path d={glass} fill="none" stroke={C.cafe} strokeOpacity={0.22} strokeWidth={1.6} />
      <ellipse cx={100} cy={60} rx={36} ry={4.5} fill="none" stroke={C.cafe} strokeOpacity={0.25} strokeWidth={1.4} />
      <path d="M74 68 L80 160" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.45} />
      <Garnish tone={tone} variant={variant} x={136} y={64} />
    </g>
  );
}

function SucoJarra({ ids, variant }: { ids: Ids; variant: string }) {
  const tone = juiceTone(variant, "Acerola");
  const body = "M64 58 L136 58 L132 68 Q150 108 141 156 Q138 172 122 172 L78 172 Q62 172 59 156 Q50 108 68 68 Z";
  return (
    <g>
      <GroundShadow rx={56} />
      <path d="M137 80 C 172 80, 174 144, 139 148" fill="none" stroke={C.cafe} strokeOpacity={0.22} strokeWidth={10} strokeLinecap="round" />
      <path d="M137 80 C 172 80, 174 144, 139 148" fill="none" stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={6} strokeLinecap="round" />
      <clipPath id={ids.id("jar")}>
        <path d={body} />
      </clipPath>
      <g clipPath={ids.url("jar")}>
        <rect x={40} y={82} width={120} height={100} fill={tone.base} opacity={0.94} />
        <rect x={40} y={82} width={120} height={100} fill={ids.url("cylinder")} opacity={0.55} />
        <rect x={40} y={82} width={120} height={7} fill={tone.light} />
        <rect x={76} y={86} width={20} height={17} rx={4} fill="#FFFFFF" opacity={0.32} transform="rotate(-10 86 94)" />
        <rect x={106} y={90} width={18} height={15} rx={4} fill="#FFFFFF" opacity={0.28} transform="rotate(14 115 97)" />
      </g>
      <path d={body} fill="#FFFFFF" opacity={0.12} />
      <path d={body} fill="none" stroke={C.cafe} strokeOpacity={0.24} strokeWidth={1.6} />
      <path d="M64 58 L46 52 Q48 62 66 70" fill="#FFFFFF" fillOpacity={0.4} stroke={C.cafe} strokeOpacity={0.24} strokeWidth={1.6} />
      <path d="M70 76 Q60 112 68 156" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.45} fill="none" />
      <Garnish tone={tone} variant={variant} x={150} y={170} />
    </g>
  );
}

function Vitamina({ ids }: { ids: Ids }) {
  const glass = "M68 48 L74 164 Q75 172 83 172 L117 172 Q125 172 126 164 L132 48 Z";
  return (
    <g>
      <GroundShadow rx={44} />
      <line x1={116} y1={18} x2={102} y2={150} stroke={C.cafeClaro} strokeWidth={6} strokeLinecap="round" />
      <clipPath id={ids.id("vit")}>
        <path d={glass} />
      </clipPath>
      <g clipPath={ids.url("vit")}>
        <rect x={60} y={64} width={80} height={120} fill="#E6B98A" />
        <rect x={60} y={64} width={80} height={120} fill={ids.url("cylinder")} opacity={0.5} />
        <path d="M60 62 Q70 56 80 62 Q90 56 100 62 Q110 56 120 62 Q130 56 140 62 L140 74 L60 74 Z" fill="#F4E0C4" />
        {BUBBLES.slice(0, 6).map((b, i) => (
          <circle key={i} cx={72 + b.x * 56} cy={66 + b.y * 6} r={1.2 + b.r} fill="#FFFFFF" opacity={0.6} />
        ))}
      </g>
      <path d={glass} fill="#FFFFFF" opacity={0.1} />
      <path d={glass} fill="none" stroke={C.cafe} strokeOpacity={0.22} strokeWidth={1.6} />
      <path d="M76 58 L81 160" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.45} />
      <g transform="translate(132 54)">
        <circle r={13} fill="#E9D27C" />
        <circle r={10.5} fill="#F8EBB8" />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={Math.cos((i * 2 * Math.PI) / 5) * 4} cy={Math.sin((i * 2 * Math.PI) / 5) * 4} r={0.9} fill="#8A6A3A" />
        ))}
      </g>
    </g>
  );
}

function Lata({ ids, slim }: { ids: Ids; slim?: boolean }) {
  const x = slim ? 80 : 70;
  const w = slim ? 40 : 60;
  const top = slim ? 46 : 60;
  const body = slim ? "#2A170C" : "#A83A25";
  const band = slim ? C.caramelo : C.creme;
  return (
    <g>
      <GroundShadow rx={slim ? 30 : 40} />
      <rect x={x} y={top} width={w} height={172 - top} rx={7} fill={body} />
      {slim ? (
        <path d={`M${x} 120 L${x + w} 96 L${x + w} 108 L${x} 132 Z M${x} 140 L${x + w} 116 L${x + w} 122 L${x} 146 Z`} fill={band} />
      ) : (
        <path d={`M${x} 112 Q ${x + w * 0.3} 98 ${x + w * 0.55} 110 T ${x + w} 104 L${x + w} 128 Q ${x + w * 0.7} 140 ${x + w * 0.45} 126 T ${x} 132 Z`} fill={band} />
      )}
      <circle cx={x + w / 2} cy={slim ? 86 : 90} r={slim ? 6 : 8} fill="none" stroke={band} strokeWidth={2} opacity={0.9} />
      <rect x={x} y={top} width={w} height={172 - top} rx={7} fill={ids.url("cylinder")} />
      <ellipse cx={x + w / 2} cy={top + 1} rx={w / 2} ry={slim ? 4 : 6} fill="#CFC7BC" />
      <ellipse cx={x + w / 2} cy={top + 1} rx={w / 2 - 4} ry={slim ? 2.6 : 4} fill="#B4ABA0" />
      <rect x={x + w / 2 - 6} y={top - 2} width={12} height={4} rx={2} fill="#E3DDD5" />
      <rect x={x} y={166} width={w} height={6} rx={3} fill="#B4ABA0" />
      {BUBBLES.slice(0, 7).map((b, i) => (
        <ellipse key={i} cx={x + 6 + b.x * (w - 12)} cy={top + 14 + b.y * 90} rx={1.2} ry={1.8} fill="#FFFFFF" opacity={0.5} />
      ))}
    </g>
  );
}

function Garrafa({ ids, size, tipo }: { ids: Ids; size: "600" | "1l" | "agua"; tipo: "refri" | "agua" | "agua-gas" }) {
  const cx = 100;
  const bottom = 172;
  const h = size === "1l" ? 146 : size === "600" ? 126 : 118;
  const b = size === "1l" ? 28 : size === "600" ? 23 : 22;
  const n = 8;
  const t = bottom - h;
  const capH = 10;
  const neck = t + capH + 12;
  const shoulder = neck + 24;
  const path = `M${cx - n} ${t + capH} L${cx - n} ${neck} C ${cx - n} ${neck + 10}, ${cx - b} ${shoulder - 12}, ${cx - b} ${shoulder} L${cx - b} ${bottom - 10} Q${cx - b} ${bottom} ${cx - b + 10} ${bottom} L${cx + b - 10} ${bottom} Q${cx + b} ${bottom} ${cx + b} ${bottom - 10} L${cx + b} ${shoulder} C ${cx + b} ${shoulder - 12}, ${cx + n} ${neck + 10}, ${cx + n} ${neck} L${cx + n} ${t + capH} Z`;
  const liquid = tipo === "refri" ? "#3B1A0E" : "#D3EAF1";
  const cap = tipo === "refri" ? "#B23F28" : tipo === "agua" ? "#4F8DB3" : "#4E8B57";
  const labelY = shoulder + (bottom - shoulder) * 0.28;
  return (
    <g>
      <GroundShadow rx={b + 14} />
      <clipPath id={ids.id(`bt${size}`)}>
        <path d={path} />
      </clipPath>
      <g clipPath={ids.url(`bt${size}`)}>
        <rect x={cx - b - 2} y={neck + 6} width={b * 2 + 4} height={bottom - neck} fill={liquid} opacity={tipo === "refri" ? 1 : 0.85} />
        {tipo !== "agua" &&
          BUBBLES.map((bb, i) => (
            <circle key={i} cx={cx - b + 4 + bb.x * (b * 2 - 8)} cy={shoulder + bb.y * (bottom - shoulder - 6)} r={0.8 + bb.r * 1.4} fill="#FFFFFF" opacity={tipo === "refri" ? 0.25 : 0.7} />
          ))}
        <rect x={cx - b - 2} y={labelY} width={b * 2 + 4} height={30} fill={C.creme} />
        <rect x={cx - b - 2} y={labelY + 10} width={b * 2 + 4} height={8} fill={tipo === "refri" ? C.caramelo : cap} opacity={0.9} />
        <rect x={cx - b - 2} y={t} width={b * 2 + 4} height={h} fill={ids.url("cylinder")} opacity={0.7} />
      </g>
      <path d={path} fill="none" stroke={C.cafe} strokeOpacity={0.25} strokeWidth={1.4} />
      <path d={`M${cx - b + 6} ${shoulder + 4} L${cx - b + 6} ${bottom - 14}`} stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.45} />
      <rect x={cx - n - 2} y={t} width={(n + 2) * 2} height={capH} rx={2.5} fill={cap} />
      <rect x={cx - n - 4} y={t + capH - 1} width={(n + 4) * 2} height={3} rx={1.5} fill={cap} opacity={0.8} />
    </g>
  );
}

export function Xicara({ ids, steamColor }: { ids: Ids; steamColor?: string }) {
  return (
    <g>
      <ellipse cx={100} cy={164} rx={62} ry={13} fill={C.cafe} opacity={0.12} />
      <ellipse cx={100} cy={158} rx={62} ry={14} fill={ids.url("ceramic")} />
      <ellipse cx={100} cy={156} rx={36} ry={7} fill="none" stroke={C.linha} strokeWidth={1.4} />
      <path d="M134 118 C 156 116, 156 144, 128 146" fill="none" stroke={ids.url("ceramic")} strokeWidth={8} strokeLinecap="round" />
      <path d="M134 118 C 156 116, 156 144, 128 146" fill="none" stroke={C.cafe} strokeOpacity={0.12} strokeWidth={1} />
      <path d="M64 110 Q64 156 100 158 Q136 156 136 110 Z" fill={ids.url("ceramic")} />
      <path d="M68 126 Q100 134 132 126" stroke={C.caramelo} strokeWidth={2.4} fill="none" opacity={0.85} />
      <ellipse cx={100} cy={110} rx={36} ry={8.5} fill="#E9D9C3" />
      <ellipse cx={100} cy={111} rx={31} ry={6.4} fill={ids.url("coffee")} />
      <path d="M100 113 c -3 -4, -9 -1, -5 3 l 5 4 l 5 -4 c 4 -4, -2 -7, -5 -3 z" fill="#C9935F" opacity={0.85} />
      <Steam x={100} y={98} color={steamColor} />
    </g>
  );
}

export function CopoAmericano({ ids, toddy }: { ids: Ids; toddy?: boolean }) {
  if (toddy) {
    return (
      <g>
        <GroundShadow rx={52} />
        <path d="M134 98 C 166 96, 166 150, 134 150" fill="none" stroke={ids.url("ceramic")} strokeWidth={10} strokeLinecap="round" />
        <path d="M64 86 L64 156 Q64 172 80 172 L120 172 Q136 172 136 156 L136 86 Z" fill={ids.url("ceramic")} />
        <path d="M64 136 L136 136" stroke={C.caramelo} strokeWidth={8} />
        <path d="M64 146 L136 146" stroke={C.cafe} strokeWidth={2} opacity={0.6} />
        <ellipse cx={100} cy={86} rx={36} ry={8} fill="#E7D4BC" />
        <ellipse cx={100} cy={87} rx={31} ry={6} fill="#6A3A20" />
        <path d="M84 87 q 8 -5 16 0 t 16 0" stroke="#A8724C" strokeWidth={2} fill="none" />
        <Steam x={100} y={74} />
      </g>
    );
  }
  const glass = "M70 70 L76 166 Q77 172 84 172 L116 172 Q123 172 124 166 L130 70 Z";
  return (
    <g>
      <GroundShadow rx={42} />
      <clipPath id={ids.id("ca")}>
        <path d={glass} />
      </clipPath>
      <g clipPath={ids.url("ca")}>
        <rect x={60} y={84} width={80} height={100} fill="#B27A4C" />
        <rect x={60} y={84} width={80} height={7} fill="#EAD3B4" />
        <rect x={60} y={91} width={80} height={4} fill="#C9935F" />
        <rect x={60} y={70} width={80} height={110} fill={ids.url("cylinder")} opacity={0.55} />
      </g>
      {Array.from({ length: 8 }, (_, i) => (
        <line key={i} x1={78 + i * 6.3} y1={104} x2={80 + i * 5.7} y2={166} stroke="#FFFFFF" strokeOpacity={i % 2 ? 0.18 : 0.32} strokeWidth={1.4} />
      ))}
      <path d={glass} fill="#FFFFFF" opacity={0.1} />
      <path d={glass} fill="none" stroke={C.cafe} strokeOpacity={0.22} strokeWidth={1.6} />
      <line x1={72} y1={100} x2={128} y2={100} stroke={C.cafe} strokeOpacity={0.15} />
      <Steam x={100} y={62} />
    </g>
  );
}

/* ---------- Composição ---------- */

const labels: Record<IllustrationKind, string> = {
  pastel: "Ilustração de pastel dourado",
  "pastel-vento": "Ilustração de pastel de vento",
  coxinha: "Ilustração de coxinha",
  "coxinha-mandioca": "Ilustração de coxinha de mandioca",
  enroladinho: "Ilustração de enroladinho de salsicha",
  empada: "Ilustração de empada",
  assados: "Ilustração de salgados assados",
  "mini-pizza": "Ilustração de mini pizza",
  "pao-de-queijo": "Ilustração de pães de queijo",
  bolo: "Ilustração de fatia de bolo",
  misto: "Ilustração de misto quente",
  cuscuz: "Ilustração de cuscuz",
  tapioca: "Ilustração de tapioca",
  "suco-copo": "Ilustração de copo de suco natural",
  "suco-jarra": "Ilustração de jarra de suco natural",
  vitamina: "Ilustração de vitamina",
  "refri-lata": "Ilustração de refrigerante em lata",
  "refri-600": "Ilustração de refrigerante 600ml",
  "refri-1l": "Ilustração de refrigerante 1 litro",
  agua: "Ilustração de garrafa de água mineral",
  "agua-gas": "Ilustração de garrafa de água com gás",
  energetico: "Ilustração de lata de energético",
  cafe: "Ilustração de xícara de café",
  "cafe-com-leite": "Ilustração de café com leite no copo",
  toddy: "Ilustração de caneca de leite com Toddy",
};

function renderKind(kind: IllustrationKind, ids: Ids, variant?: string | null): ReactNode {
  switch (kind) {
    case "pastel":
      return <Pastel ids={ids} />;
    case "pastel-vento":
      return <Pastel ids={ids} vento />;
    case "coxinha":
      return <Coxinha ids={ids} />;
    case "coxinha-mandioca":
      return <Coxinha ids={ids} mandioca />;
    case "enroladinho":
      return <Enroladinho ids={ids} />;
    case "empada":
      return <Empada ids={ids} />;
    case "assados":
      return <Assados ids={ids} />;
    case "mini-pizza":
      return <MiniPizza ids={ids} />;
    case "pao-de-queijo":
      return <PaoDeQueijo ids={ids} />;
    case "bolo":
      return <Bolo ids={ids} />;
    case "misto":
      return <Misto ids={ids} />;
    case "cuscuz":
      return <Cuscuz ids={ids} filling={fillingFromVariant(variant)} />;
    case "tapioca":
      return <Tapioca ids={ids} filling={fillingFromVariant(variant)} />;
    case "suco-copo":
      return <SucoCopo ids={ids} variant={variant && juiceTones[variant] ? variant : "Laranja"} />;
    case "suco-jarra":
      return <SucoJarra ids={ids} variant={variant && juiceTones[variant] ? variant : "Acerola"} />;
    case "vitamina":
      return <Vitamina ids={ids} />;
    case "refri-lata":
      return <Lata ids={ids} />;
    case "energetico":
      return <Lata ids={ids} slim />;
    case "refri-600":
      return <Garrafa ids={ids} size="600" tipo="refri" />;
    case "refri-1l":
      return <Garrafa ids={ids} size="1l" tipo="refri" />;
    case "agua":
      return <Garrafa ids={ids} size="agua" tipo="agua" />;
    case "agua-gas":
      return <Garrafa ids={ids} size="agua" tipo="agua-gas" />;
    case "cafe":
      return <Xicara ids={ids} />;
    case "cafe-com-leite":
      return <CopoAmericano ids={ids} />;
    case "toddy":
      return <CopoAmericano ids={ids} toddy />;
  }
}

export default function FoodIllustration({
  kind,
  variant,
  className,
  label,
}: {
  kind: IllustrationKind;
  variant?: string | null;
  className?: string;
  label?: string;
}) {
  const ids = makeIds(useId());
  return (
    <Svg label={label ?? labels[kind]} className={className}>
      <CommonDefs ids={ids} />
      {renderKind(kind, ids, variant)}
    </Svg>
  );
}
