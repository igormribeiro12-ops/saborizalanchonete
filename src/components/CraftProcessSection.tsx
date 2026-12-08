"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { empresa, totalCategorias, totalItens } from "@/data/menu";
import { CraftArt } from "./illustrations/Compositions";

const metricas = [
  { valor: totalCategorias, sufixo: "", legenda: "categorias no cardápio" },
  { valor: totalItens, sufixo: "", legenda: "opções de lanches e bebidas" },
  { valor: 100, sufixo: "%", legenda: "sucos naturais da fruta" },
];

export default function CraftProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const artRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          gsap.fromTo(
            el,
            { innerText: 0 },
            {
              innerText: target,
              duration: 1.8,
              ease: "power2.out",
              snap: { innerText: 1 },
              scrollTrigger: { trigger: el, start: "top 90%" },
            },
          );
        });
        gsap.fromTo(
          "[data-craft-fade]",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 65%" } },
        );
        gsap.fromTo(
          "[data-hours-big]",
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power3.inOut", scrollTrigger: { trigger: section, start: "top 55%" } },
        );
        gsap.fromTo(
          artRef.current,
          { scale: 1.12, yPercent: -4 },
          { scale: 1, yPercent: 4, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 } },
        );
      });
    }, section);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="processo-title" className="grid min-h-[85vh] grid-cols-1 md:grid-cols-2">
      <div className="grain relative min-h-[60vh] overflow-hidden bg-espresso md:min-h-0">
        <div ref={artRef} className="absolute inset-0 flex items-center justify-center p-6 md:p-12">
          <CraftArt className="h-full max-h-[720px] w-full" />
        </div>
        <p className="absolute bottom-6 left-6 z-10 text-[11px] uppercase tracking-[0.3em] text-creme/60 md:bottom-10 md:left-10">
          Massa fresca · café passado
        </p>
      </div>

      <div className="flex flex-col justify-between gap-14 bg-creme p-10 md:p-16">
        <div data-craft-fade>
          <p className="text-[11px] uppercase tracking-[0.3em] text-cafe-claro">Nosso jeito</p>
          <h2 id="processo-title" className="mt-4 font-serif text-[clamp(2.4rem,4vw,3.8rem)] leading-[1.02] tracking-[-0.02em] text-cafe">
            Feito com carinho
            <br />e <em className="italic text-caramelo">sabor.</em>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-cafe-claro">
            Massa preparada por aqui, salgado frito na hora, tapioca selada na chapa e suco batido com a fruta. Simples,
            caprichado e do jeito que a gente gosta de servir.
          </p>
        </div>

        <div data-craft-fade>
          <p
            data-hours-big
            className="text-[clamp(3.2rem,5.5vw,5rem)] font-light leading-none tracking-[-0.02em] text-cafe tabular-nums"
          >
            {empresa.horario.aberturaDigital} — {empresa.horario.fechamentoDigital}
          </p>
          <p className="mt-3 font-script text-2xl text-caramelo">
            {empresa.horario.horasPorDia} horas diárias de portas abertas para você
          </p>
        </div>

        <dl className="grid grid-cols-3 border-t border-linha">
          {metricas.map((m, i) => (
            <div key={m.legenda} className={`pt-6 ${i > 0 ? "border-l border-linha pl-4 md:pl-6" : "pr-4"}`}>
              <dt className="sr-only">{m.legenda}</dt>
              <dd>
                <span className="block font-serif text-[clamp(2.4rem,4vw,3.6rem)] leading-none text-cafe tabular-nums">
                  <span data-count={m.valor}>{m.valor}</span>
                  {m.sufixo}
                </span>
                <span aria-hidden="true" className="mt-2 block text-[11px] leading-snug text-cafe-claro md:text-xs">
                  {m.legenda}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
