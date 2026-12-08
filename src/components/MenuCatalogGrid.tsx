"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { gsap } from "gsap";
import { cardapio, categorias, itensPorCategoria, totalItens, type Category } from "@/data/menu";
import { onMenuFilterRequest, type MenuFilter } from "@/lib/menuFilter";
import MenuItemCard from "./MenuItemCard";

const ease = [0.22, 1, 0.36, 1] as const;

const filtros: { id: MenuFilter; nome: string }[] = [
  { id: "todos", nome: "Todos" },
  ...categorias.map((c) => ({ id: c.id, nome: c.nome })),
];

function CategoryBlock({ categoria, index }: { categoria: Category; index: number }) {
  const items = itensPorCategoria(categoria.id);
  return (
    <motion.section
      layout="position"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
      transition={{ duration: 0.6, ease }}
      aria-labelledby={`cat-${categoria.id}`}
      className="border-t border-linha pt-8"
    >
      <header className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div className="flex items-baseline gap-4">
          <span className="font-serif text-lg italic tabular-nums text-caramelo">{String(index + 1).padStart(2, "0")}</span>
          <h3 id={`cat-${categoria.id}`} className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-none text-cafe">
            {categoria.nome}
          </h3>
        </div>
        <p className="text-xs text-cafe-claro md:text-right">
          {categoria.descricao} <span className="tabular-nums">· {items.length} {items.length === 1 ? "opção" : "opções"}</span>
        </p>
      </header>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item, i) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -60px 0px" }}
            transition={{ duration: 0.7, delay: (i % 4) * 0.06, ease }}
          >
            <MenuItemCard item={item} />
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}

export default function MenuCatalogGrid() {
  const [filter, setFilter] = useState<MenuFilter>("todos");
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => onMenuFilterRequest(setFilter), []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          titleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: titleRef.current, start: "top 85%" } },
        );
        gsap.fromTo(
          "[data-cat-fade]",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: titleRef.current, start: "top 80%" } },
        );
      });
    }, section);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  useEffect(() => {
    const pills = pillsRef.current;
    const active = pills?.querySelector<HTMLElement>(`[data-filter="${filter}"]`);
    if (pills && active) {
      pills.scrollTo({ left: active.offsetLeft - pills.clientWidth / 2 + active.clientWidth / 2, behavior: "smooth" });
    }
  }, [filter]);

  const visible = useMemo(
    () => (filter === "todos" ? categorias : categorias.filter((c) => c.id === filter)),
    [filter],
  );
  const count = filter === "todos" ? totalItens : cardapio.filter((i) => i.categoria === filter).length;

  return (
    <section id="cardapio" ref={sectionRef} aria-labelledby="cardapio-title" className="border-t border-linha px-6 py-24 md:px-10 md:py-32">
      <div className="mb-12 grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p data-cat-fade className="text-[11px] uppercase tracking-[0.3em] text-cafe-claro">
            Catálogo completo
          </p>
          <h2 id="cardapio-title" ref={titleRef} className="mb-8 mt-3 font-serif text-[clamp(3.5rem,7vw,6.5rem)] leading-none tracking-[-0.02em] text-cafe">
            Cardápio
          </h2>
        </div>
        <div data-cat-fade className="md:col-span-5 md:pb-10">
          <p className="max-w-md text-sm leading-relaxed text-cafe-claro">
            Do salgado frito na hora ao cafezinho passado: escolha, personalize o sabor e monte seu pedido. Itens marcados
            com <span className="font-semibold text-caramelo">Consultar preço</span> têm valor confirmado no balcão.
          </p>
        </div>
      </div>

      <div className="sticky top-[76px] z-20 -mx-6 mb-12 border-y border-linha/70 bg-creme/90 px-6 py-3 backdrop-blur-sm md:-mx-10 md:px-10">
        <LayoutGroup id="filtros">
          <div ref={pillsRef} role="tablist" aria-label="Filtrar por categoria" className="no-scrollbar flex gap-2 overflow-x-auto" data-lenis-prevent-horizontal>
            {filtros.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-filter={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs transition-colors duration-300 ${
                    active ? "text-creme" : "text-cafe hover:bg-creme-destaque/70"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="filtro-ativo"
                      className="absolute inset-0 rounded-full bg-cafe"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative whitespace-nowrap">{f.nome}</span>
                </button>
              );
            })}
            <span className="ml-auto hidden shrink-0 items-center pl-6 text-[11px] tabular-nums text-cafe-claro md:flex" aria-live="polite">
              {count} {count === 1 ? "item" : "itens"}
            </span>
          </div>
        </LayoutGroup>
      </div>

      <div className="flex flex-col gap-16">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((c) => (
            <CategoryBlock
              key={c.id}
              categoria={c}
              index={categorias.findIndex((x) => x.id === c.id)}
            />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
