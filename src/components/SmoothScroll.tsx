"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out" });
}

interface SmoothScrollValue {
  lenis: Lenis | null;
  scrollTo: (target: string | HTMLElement | number, offset?: number) => void;
  lock: () => void;
  unlock: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollValue>({
  lenis: null,
  scrollTo: () => {},
  lock: () => {},
  unlock: () => {},
});

const HEADER_OFFSET = -72;

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    let instance: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!prefersReducedMotion()) {
      instance = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
        autoRaf: false,
      });
      instance.on("scroll", ScrollTrigger.update);
      tick = (time: number) => instance?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
    }

    let lastHeight = document.documentElement.scrollHeight;
    let refreshTimer: number | undefined;
    const ro = new ResizeObserver(() => {
      const h = document.documentElement.scrollHeight;
      if (Math.abs(h - lastHeight) < 2) return;
      lastHeight = h;
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        lastHeight = document.documentElement.scrollHeight;
      }, 180);
    });
    ro.observe(document.body);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(refreshTimer);
      ro.disconnect();
      if (tick) gsap.ticker.remove(tick);
      instance?.destroy();
      setLenis(null);
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | HTMLElement | number, offset = HEADER_OFFSET) => {
      if (lenis) {
        lenis.scrollTo(target, { offset, duration: 1.4 });
        return;
      }
      if (typeof target === "number") {
        window.scrollTo({ top: target });
        return;
      }
      const el = typeof target === "string" ? document.querySelector(target) : target;
      if (el instanceof HTMLElement) {
        const top = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top });
      }
    },
    [lenis],
  );

  const lock = useCallback(() => {
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  }, [lenis]);

  const unlock = useCallback(() => {
    lenis?.start();
    document.documentElement.style.overflow = "";
  }, [lenis]);

  const value = useMemo(() => ({ lenis, scrollTo, lock, unlock }), [lenis, scrollTo, lock, unlock]);

  return (
    <SmoothScrollContext.Provider value={value}>
      <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </MotionConfig>
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
