"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { CaramelSilhouette } from "./illustrations/Compositions";

const COLS = 64;
const ROWS = 30;
const W = 1600;
const H = 750;

function useHalftone() {
  return useMemo(() => {
    const dots: { x: number; y: number; r: number }[] = [];
    const fx = W * 0.32;
    const fy = H * 0.5;
    const maxD = Math.hypot(W, H) * 0.62;
    const step = W / COLS;
    for (let row = 0; row <= ROWS; row++) {
      for (let col = 0; col <= COLS; col++) {
        const x = col * step + (row % 2 ? step / 2 : 0);
        const y = (row * H) / ROWS;
        const d = Math.hypot(x - fx, y - fy);
        const r = Math.max(0, (1 - d / maxD) * step * 0.48);
        if (r > 0.6) dots.push({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, r: Math.round(r * 100) / 100 });
      }
    }
    return dots;
  }, []);
}

export default function GraphicBreak() {
  const sectionRef = useRef<HTMLElement>(null);
  const patternRef = useRef<SVGSVGElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const dots = useHalftone();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 };
        gsap.fromTo(patternRef.current, { scale: 1.22, xPercent: -3 }, { scale: 1, xPercent: 3, ease: "none", scrollTrigger: st });
        gsap.fromTo(artRef.current, { y: 40 }, { y: -20, ease: "none", scrollTrigger: st });
        gsap.fromTo(textRef.current, { xPercent: -6 }, { xPercent: 2, ease: "none", scrollTrigger: st });
      });
    }, section);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="O sabor que conquista"
      className="relative flex h-[60vh] items-center justify-between overflow-hidden bg-caramelo px-6 md:h-[70vh] md:px-16"
    >
      <svg
        ref={patternRef}
        aria-hidden="true"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full origin-[32%_50%]"
      >
        <g fill="#3B2314" opacity={0.22}>
          {dots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={d.r} />
          ))}
        </g>
      </svg>

      <p
        ref={textRef}
        className="relative z-10 max-w-[14ch] font-serif text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.98] tracking-[-0.02em] text-creme"
      >
        <span aria-hidden="true" className="mr-3 align-middle text-[0.5em]">♡</span>O sabor que conquista!
        <span aria-hidden="true" className="ml-3 align-middle text-[0.5em]">♡</span>
      </p>

      <div ref={artRef} className="pointer-events-none absolute bottom-6 right-4 z-10 w-[56vw] max-w-[520px] md:bottom-10 md:right-16 md:w-[34vw]">
        <CaramelSilhouette className="w-full" />
      </div>
    </section>
  );
}
