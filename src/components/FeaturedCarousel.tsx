"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { destaquesIds, formatBRL, getItem, type MenuItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import FoodIllustration from "./illustrations/FoodIllustration";
import { useSmoothScroll } from "./SmoothScroll";
import { requestMenuFilter } from "@/lib/menuFilter";

const destaques = destaquesIds.map(getItem);

const targetFor: Record<string, string> = {
  "tapioca-premium": "#tapioca-premium",
  "cuscuz-premium": "#cuscuz-premium",
  "suco-500": "#cardapio",
};

function FeaturedCard({ item, index }: { item: MenuItem; index: number }) {
  const { addItem } = useCart();
  const { scrollTo } = useSmoothScroll();
  const [added, setAdded] = useState(false);

  const handle = () => {
    if (item.variacao) {
      if (item.categoria === "sucos-naturais") requestMenuFilter("sucos-naturais");
      scrollTo(targetFor[item.id] ?? "#cardapio");
      return;
    }
    if (addItem(item)) {
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1600);
    }
  };

  return (
    <article className="group w-[78vw] shrink-0 snap-start sm:w-[46vw] md:w-[clamp(300px,31vw,440px)]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-creme-suave">
        <span className="absolute left-5 top-5 z-10 rounded-full bg-caramelo px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-creme">
          Mais pedido
        </span>
        <span className="absolute right-6 top-5 z-10 font-serif text-sm italic text-cafe-claro tabular-nums">
          0{index + 1}
        </span>
        <div className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-500 ease-saboriza group-hover:scale-[1.03]">
          <FoodIllustration kind={item.ilustracao} variant={item.variacao?.opcoes[0] ?? item.variacaoPadrao} className="h-full w-full" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-creme-destaque/60 to-transparent" />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl leading-tight text-cafe md:text-[1.7rem]">{item.nome}</h3>
          <p className="mt-1 text-sm tabular-nums text-cafe-claro">{item.preco !== null && formatBRL(item.preco)}</p>
        </div>
        <button
          type="button"
          onClick={handle}
          className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-cafe px-4 py-2 text-[11px] uppercase tracking-wider text-cafe transition-colors duration-300 hover:bg-cafe hover:text-creme"
          aria-label={item.variacao ? `Escolher sabor de ${item.nome}` : `Adicionar ${item.nome} ao pedido`}
        >
          {item.variacao ? (
            <>
              Escolher sabor <ArrowUpRight size={13} strokeWidth={1.6} />
            </>
          ) : added ? (
            <>
              <Check size={13} /> Adicionado
            </>
          ) : (
            <>
              <Plus size={13} strokeWidth={1.8} /> Adicionar
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export default function FeaturedCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const bar = barRef.current;
    const section = sectionRef.current;
    if (!scroller || !bar || !section) return;

    const updateBar = () => {
      const max = scroller.scrollWidth - scroller.clientWidth;
      const p = max > 0 ? scroller.scrollLeft / max : 1;
      bar.style.transform = `scaleX(${Math.max(0.04, p)})`;
    };
    updateBar();
    scroller.addEventListener("scroll", updateBar, { passive: true });
    window.addEventListener("resize", updateBar);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(headRef.current?.children ?? [], {
          y: 40,
          opacity: 0,
          duration: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 80%" },
        });
      });
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => scroller.scrollWidth - scroller.clientWidth;
        if (distance() <= 4) return;
        scroller.style.scrollSnapType = "none";
        const tween = gsap.fromTo(
          scroller,
          { scrollLeft: 0 },
          {
            scrollLeft: () => distance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          scroller.style.scrollSnapType = "";
          scroller.scrollLeft = 0;
        };
      });
    }, section);

    return () => {
      scroller.removeEventListener("scroll", updateBar);
      window.removeEventListener("resize", updateBar);
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="destaques"
      ref={sectionRef}
      aria-labelledby="destaques-title"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-creme px-6 py-24 md:px-10"
    >
      <div ref={headRef} className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-cafe-claro">Vitrine</p>
          <h2 id="destaques-title" className="mt-3 font-serif text-[clamp(2.6rem,5.5vw,5rem)] leading-[0.95] tracking-[-0.02em] text-cafe">
            Os <em className="font-serif italic text-caramelo">queridinhos</em>
            <br />
            da casa
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-cafe-claro">
          Os carros-chefe que mais saem do balcão: da coxinha de mandioca ao suco de jarra, feitos na hora.
        </p>
      </div>

      <div
        ref={scrollerRef}
        data-lenis-prevent-horizontal
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 px-6 md:-mx-10 md:gap-8 md:scroll-px-10 md:px-10"
      >
        {destaques.map((item, i) => (
          <FeaturedCard key={item.id} item={item} index={i} />
        ))}
        <div aria-hidden="true" className="w-px shrink-0" />
      </div>

      <div className="mt-12 flex items-center gap-6">
        <span className="text-[11px] tabular-nums text-cafe-claro">01</span>
        <div className="relative h-[2px] flex-1 overflow-hidden bg-linha">
          <span ref={barRef} className="absolute inset-0 origin-left bg-cafe will-change-transform" style={{ transform: "scaleX(0.04)" }} />
        </div>
        <span className="text-[11px] tabular-nums text-cafe-claro">0{destaques.length}</span>
      </div>
    </section>
  );
}
