"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { MorningSet } from "./illustrations/Compositions";

const lines = ["Todos os dias.", "Das 6:30h", "às 19:30h."];

const momentos = [
  { hora: "06:30", texto: "Portas abertas, café passado e cuscuz saindo." },
  { hora: "12:00", texto: "Salgados fritos na hora e sucos naturais." },
  { hora: "19:30", texto: "Último lanche da noite, sem pressa." },
];

export default function HoursManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const artRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-line]",
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 1.1,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 70%" },
          },
        );
        gsap.fromTo(
          "[data-hours-fade]",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 60%" },
          },
        );
        gsap.fromTo(
          artRef.current,
          { y: -30 },
          { y: 30, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 } },
        );
      });
    }, section);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="horario"
      ref={sectionRef}
      aria-labelledby="horario-title"
      className="grid grid-cols-1 gap-14 border-t border-linha px-6 py-28 md:grid-cols-12 md:gap-8 md:px-10"
    >
      <div className="md:col-span-7">
        <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-cafe-claro">Horário</p>
        <h2 id="horario-title" className="font-serif text-[clamp(2.8rem,5.5vw,5rem)] leading-[1.02] tracking-[-0.02em] text-cafe">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.06em]">
              <span data-line className={`block ${i === 0 ? "" : "tabular-nums"} ${i === 2 ? "italic text-caramelo" : ""}`}>
                {l}
              </span>
            </span>
          ))}
        </h2>
        <span data-hours-fade className="mt-6 block font-script text-3xl text-cafe-claro">
          de funcionamento
        </span>
      </div>

      <div className="flex flex-col gap-10 md:col-span-5 md:pt-14">
        <p data-hours-fade className="max-w-md text-sm leading-relaxed text-cafe-claro md:text-base">
          Atendimento contínuo, sem fechar para o almoço: começamos com o café da manhã quentinho, seguimos com salgados e
          sucos ao longo do dia e chegamos até o lanche da noite. É só chegar, a casa é sua.
        </p>

        <ol data-hours-fade className="divide-y divide-linha border-y border-linha">
          {momentos.map((m) => (
            <li key={m.hora} className="flex items-baseline gap-6 py-4">
              <span className="w-14 shrink-0 font-serif text-xl tabular-nums text-cafe">{m.hora}</span>
              <span className="text-sm text-cafe-claro">{m.texto}</span>
            </li>
          ))}
        </ol>

        <div ref={artRef} className="relative overflow-hidden rounded-[28px] bg-creme-suave p-6">
          <MorningSet className="w-full" />
          <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-cafe-claro">Café com leite + tapioca</p>
        </div>
      </div>
    </section>
  );
}
