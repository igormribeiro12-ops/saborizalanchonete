"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { LanchoneteTag } from "./Brand";
import { prefersReducedMotion } from "./SmoothScroll";

export default function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const brand = brandRef.current;
    if (!root || !brand) return;

    const html = document.documentElement;
    html.style.overflow = "hidden";
    const finish = () => {
      html.style.overflow = "";
      setDone(true);
    };

    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });
      if (reduced) {
        tl.set(brand, { opacity: 1 }).to(root, { opacity: 0, duration: 0.25, ease: "none" }, 0.2);
        return;
      }
      tl.fromTo(brand, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" })
        .to({}, { duration: 0.2 })
        .to(brand, { y: -24, opacity: 0, duration: 0.4, ease: "power3.in" }, "reveal")
        .fromTo(
          root,
          { clipPath: "inset(0% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 100% 0%)", duration: 0.4, ease: "power3.inOut" },
          "reveal",
        );
    }, root);

    return () => {
      ctx.revert();
      html.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      id="preloader"
      aria-hidden="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-creme"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div ref={brandRef} className="flex flex-col items-center gap-3 opacity-0">
        <span className="font-serif text-[clamp(3.5rem,9vw,7rem)] leading-none tracking-[-0.02em] text-cafe">
          Saboriza
        </span>
        <LanchoneteTag className="text-xs tracking-[0.35em] text-cafe-claro" />
      </div>
    </div>
  );
}
