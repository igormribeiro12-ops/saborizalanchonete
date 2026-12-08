"use client";

import { useId } from "react";
import { CopoAmericano, Filling, Tapioca, Xicara, type FillingKey } from "./FoodIllustration";
import { C, CommonDefs, GRAINS, SPOTS, Svg, makeIds, type Ids } from "./primitives";

function Bowl({ ids, cx, cy, r, children }: { ids: Ids; cx: number; cy: number; r: number; children: React.ReactNode }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + r * 0.78} rx={r * 0.9} ry={r * 0.16} fill={C.cafe} opacity={0.12} />
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.28} fill="#D9C5AE" />
      {children}
      <path d={`M${cx - r} ${cy} A ${r} ${r * 0.75} 0 0 0 ${cx + r} ${cy} A ${r} ${r * 0.28} 0 0 1 ${cx - r} ${cy} Z`} fill={ids.url("ceramic")} />
      <path d={`M${cx - r * 0.86} ${cy + r * 0.22} Q ${cx} ${cy + r * 0.5} ${cx + r * 0.86} ${cy + r * 0.22}`} stroke={C.caramelo} strokeWidth={2} fill="none" opacity={0.7} />
    </g>
  );
}

function CheeseWedge() {
  return (
    <g>
      <ellipse cx={76} cy={176} rx={32} ry={5} fill={C.cafe} opacity={0.12} />
      <polygon points="44,142 92,132 102,148 56,158" fill="#F7D683" />
      <polygon points="56,158 102,148 102,166 56,176" fill="#E9BA50" />
      <polygon points="44,142 56,158 56,176 44,160" fill="#D6A23C" />
      <ellipse cx={72} cy={164} rx={4} ry={3} fill="#CF9C38" />
      <ellipse cx={88} cy={158} rx={3} ry={2.4} fill="#CF9C38" />
      <ellipse cx={70} cy={146} rx={5} ry={2} fill="#E9BA50" />
    </g>
  );
}

function Cube({ x, y, s, top, front, side }: { x: number; y: number; s: number; top: string; front: string; side: string }) {
  return (
    <g>
      <polygon points={`${x},${y} ${x + s},${y - s * 0.35} ${x + s * 1.5},${y} ${x + s * 0.5},${y + s * 0.35}`} fill={top} />
      <polygon points={`${x},${y} ${x + s * 0.5},${y + s * 0.35} ${x + s * 0.5},${y + s * 1.15} ${x},${y + s * 0.8}`} fill={side} />
      <polygon points={`${x + s * 0.5},${y + s * 0.35} ${x + s * 1.5},${y} ${x + s * 1.5},${y + s * 0.8} ${x + s * 0.5},${y + s * 1.15}`} fill={front} />
    </g>
  );
}

export function IngredientsIllustration({
  base,
  filling,
  className,
}: {
  base: "cuscuz" | "tapioca";
  filling: FillingKey;
  className?: string;
}) {
  const ids = makeIds(useId());
  const isCuscuz = base === "cuscuz";
  return (
    <Svg label={`Ingredientes do ${isCuscuz ? "cuscuz" : "tapioca"}`} className={className}>
      <CommonDefs ids={ids} />
      <Bowl ids={ids} cx={66} cy={84} r={40}>
        <ellipse cx={66} cy={80} rx={34} ry={11} fill={isCuscuz ? "#F1C14E" : "#FBF7F0"} />
        <path d={`M38 82 Q66 56 94 82 Z`} fill={isCuscuz ? "#F4CB5F" : "#FFFDF8"} />
        {GRAINS.slice(0, 70).map((p, i) => (
          <circle
            key={i}
            cx={36 + p.x * 60}
            cy={66 + p.y * 18}
            r={isCuscuz ? 0.8 + p.r * 0.8 : 0.6}
            fill={isCuscuz ? (i % 2 ? "#FCE7A0" : "#C48A1E") : "#E6D8C2"}
            opacity={0.75}
          />
        ))}
      </Bowl>
      <Bowl ids={ids} cx={142} cy={96} r={36}>
        <g transform="translate(0 -4)">
          <Filling kind={filling} cx={142} cy={96} w={62} />
        </g>
      </Bowl>
      <CheeseWedge />
      <Cube x={118} y={156} s={12} top="#F7D683" front="#E9BA50" side="#D6A23C" />
      <Cube x={142} y={164} s={10} top="#F7D683" front="#E9BA50" side="#D6A23C" />
      {!isCuscuz && (
        <g>
          <ellipse cx={168} cy={150} rx={12} ry={4} fill="#FBF7F0" />
          {SPOTS.slice(0, 8).map((p, i) => (
            <circle key={i} cx={158 + p.x * 20} cy={148 + p.y * 5} r={0.7} fill="#D9C5AE" />
          ))}
        </g>
      )}
      {filling === "frango" &&
        [0, 1, 2].map((i) => (
          <rect key={i} x={170 + i * 6} y={176 - i * 3} width={4} height={2} rx={1} fill="#6E8B3D" />
        ))}
    </Svg>
  );
}

export function CraftArt({ className }: { className?: string }) {
  const ids = makeIds(useId());
  return (
    <Svg label="Xícara de café fumegante e massa fresca artesanal" className={className} viewBox="0 0 400 500">
      <CommonDefs ids={ids} />
      <defs>
        <radialGradient id={ids.id("glow")} cx="0.55" cy="0.45" r="0.55">
          <stop offset="0" stopColor="#C87D32" stopOpacity="0.55" />
          <stop offset="0.6" stopColor="#7A3E14" stopOpacity="0.18" />
          <stop offset="1" stopColor="#23140B" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={ids.id("dough")} cx="0.4" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#FBF1DE" />
          <stop offset="0.65" stopColor="#EBD7B2" />
          <stop offset="1" stopColor="#BFA07A" />
        </radialGradient>
        <linearGradient id={ids.id("wood")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#4A2A17" />
          <stop offset="0.5" stopColor="#6E4426" />
          <stop offset="1" stopColor="#3E2213" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={400} height={500} fill={ids.url("glow")} />
      <ellipse cx={200} cy={418} rx={186} ry={46} fill="#120A05" opacity={0.6} />
      <ellipse cx={200} cy={404} rx={180} ry={42} fill={ids.url("wood")} />
      <ellipse cx={200} cy={398} rx={176} ry={38} fill="#7A4C2B" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M${40 + i * 10} ${384 + i * 6} Q 200 ${370 + i * 12} ${360 - i * 10} ${384 + i * 6}`}
          stroke="#5E381F"
          strokeWidth={1.4}
          fill="none"
          opacity={0.6}
        />
      ))}
      {GRAINS.slice(0, 80).map((p, i) => (
        <circle key={i} cx={40 + p.x * 200} cy={372 + p.y * 50} r={0.6 + p.r * 1.4} fill="#FFF6E6" opacity={0.25 + p.r * 0.5} />
      ))}
      <ellipse cx={128} cy={396} rx={78} ry={18} fill="#000000" opacity={0.25} />
      <path d="M52 392 C 52 330, 204 322, 204 392 Q 128 410 52 392 Z" fill={ids.url("dough")} />
      <path d="M78 356 Q 120 336 160 350" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.35} fill="none" />
      <path d="M96 384 q 30 -10 62 0" stroke="#C9AB82" strokeWidth={2} fill="none" opacity={0.6} />
      {SPOTS.map((p, i) => (
        <circle key={i} cx={70 + p.x * 116} cy={346 + p.y * 34} r={0.8 + p.r} fill="#FFFFFF" opacity={0.6} />
      ))}
      <g transform="rotate(-14 200 440)">
        <rect x={60} y={430} width={250} height={20} rx={10} fill="#C08A55" />
        <rect x={60} y={430} width={250} height={7} rx={3.5} fill="#E1B47F" opacity={0.7} />
        <rect x={24} y={434} width={44} height={12} rx={6} fill="#9C6A3D" />
        <rect x={302} y={434} width={44} height={12} rx={6} fill="#9C6A3D" />
      </g>
      <g transform="translate(150 120) scale(1.45)">
        <Xicara ids={ids} steamColor="#F6EBDC" />
      </g>
      {SPOTS.slice(0, 10).map((p, i) => (
        <circle key={`f${i}`} cx={60 + p.x * 300} cy={80 + p.y * 220} r={0.8 + p.r * 1.4} fill="#F6EBDC" opacity={0.12 + p.r * 0.2} />
      ))}
    </Svg>
  );
}

export function CaramelSilhouette({ className }: { className?: string }) {
  return (
    <Svg label="Silhueta de tapioca e xícara de café" className={className} viewBox="0 0 320 230">
      <g fill="none" stroke={C.creme} strokeLinecap="round" strokeLinejoin="round">
        <path d="M206 108 C 206 108, 182 90, 192 78 C 199 70, 206 77, 206 84 C 206 77, 213 70, 220 78 C 230 90, 206 108, 206 108 Z" strokeWidth={3.2} />
        <path d="M188 122 C 182 112, 196 108, 190 98" strokeWidth={2.6} opacity={0.7} />
        <path d="M226 122 C 232 112, 218 108, 224 98" strokeWidth={2.6} opacity={0.7} />
        <path d="M250 142 C 276 140, 278 176, 246 178" strokeWidth={10} />
      </g>
      <ellipse cx={208} cy={200} rx={74} ry={15} fill={C.creme} />
      <ellipse cx={208} cy={198} rx={44} ry={8} fill="#E8C9A0" />
      <path d="M164 132 Q164 192 208 194 Q252 192 252 132 Z" fill={C.creme} />
      <ellipse cx={208} cy={132} rx={44} ry={10} fill={C.creme} />
      <ellipse cx={208} cy={133} rx={37} ry={7} fill={C.caramelo} />
      <path d="M170 152 Q208 164 246 152" stroke={C.caramelo} strokeWidth={3} fill="none" />
      <ellipse cx={84} cy={204} rx={84} ry={20} fill="none" stroke={C.creme} strokeWidth={3} />
      <path d="M18 186 L150 164 L148 156 Q 84 160 22 178 Z" fill={C.creme} opacity={0.75} />
      <path d="M16 188 L152 165 C 166 216, 56 238, 16 188 Z" fill={C.creme} />
      <path d="M16 188 L152 165" stroke={C.caramelo} strokeWidth={2.4} fill="none" />
      {SPOTS.map((p, i) => (
        <ellipse key={i} cx={44 + p.x * 92} cy={186 + p.y * 24} rx={3 + p.r * 5} ry={1.4 + p.r * 2} fill={C.caramelo} opacity={0.32} />
      ))}
    </Svg>
  );
}

export function MorningSet({ className }: { className?: string }) {
  const ids = makeIds(useId());
  return (
    <Svg label="Café com leite e tapioca" className={className} viewBox="0 0 340 240">
      <CommonDefs ids={ids} />
      <svg x={-6} y={26} width={230} height={230} viewBox="0 0 200 200">
        <Tapioca ids={ids} filling="frango" />
      </svg>
      <svg x={168} y={4} width={190} height={190} viewBox="0 0 200 200">
        <CopoAmericano ids={ids} />
      </svg>
    </Svg>
  );
}
