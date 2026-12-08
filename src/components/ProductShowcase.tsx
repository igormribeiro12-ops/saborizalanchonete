"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { Check } from "lucide-react";
import { formatBRL, getItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import FoodIllustration, { fillingFromVariant } from "./illustrations/FoodIllustration";
import { IngredientsIllustration } from "./illustrations/Compositions";
import VariantPills from "./VariantPills";

interface Detail {
  label: string;
  value: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

const ingredientNames: Record<"cuscuz" | "tapioca", string> = {
  cuscuz: "Flocão de milho",
  tapioca: "Goma de tapioca",
};

export default function ProductShowcase({
  itemId,
  index,
  description,
  details,
  base,
}: {
  itemId: string;
  index: number;
  description: string;
  details: Detail[];
  base: "cuscuz" | "tapioca";
}) {
  const item = getItem(itemId);
  const options = item.variacao?.opcoes ?? [];
  const [flavor, setFlavor] = useState<string>(options[0] ?? "");
  const [view, setView] = useState<"prato" | "ingredientes">("prato");
  const [added, setAdded] = useState(false);
  const { addItem, openCart } = useCart();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const autoRef = useRef(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: "top 72%" } });
        tl.fromTo(
          titleRef.current,
          { clipPath: "inset(100% 0% 0% 0%)", y: 30 },
          { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 1.1, ease: "power3.out" },
        ).from(
          "[data-reveal]",
          { y: 24, opacity: 0, duration: 0.9, stagger: 0.07, ease: "power3.out" },
          0.2,
        );
        gsap.fromTo(
          "[data-visual]",
          { yPercent: 6 },
          {
            yPercent: -6,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
          },
        );
      });
    }, section);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        window.clearInterval(timer);
        if (entry.isIntersecting && autoRef.current) {
          timer = window.setInterval(() => {
            if (autoRef.current) setView((v) => (v === "prato" ? "ingredientes" : "prato"));
          }, 4200);
        }
      },
      { threshold: 0.45 },
    );
    io.observe(section);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const chooseView = (v: "prato" | "ingredientes") => {
    autoRef.current = false;
    setView(v);
  };

  const add = () => {
    if (!addItem(item, flavor)) return;
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const filling = fillingFromVariant(flavor);
  const recheio = flavor.replace(/ com queijo$/i, "");

  return (
    <section
      id={item.id}
      ref={sectionRef}
      aria-labelledby={`${item.id}-title`}
      className="grid min-h-[85vh] grid-cols-1 gap-y-12 border-t border-linha px-6 py-20 md:grid-cols-12 md:gap-x-8 md:px-10"
    >
      <div className="flex flex-col justify-between gap-10 md:col-span-4">
        <div>
          <p data-reveal className="text-[11px] uppercase tracking-[0.3em] text-cafe-claro">
            <span className="tabular-nums">0{index}</span> — Especialidade da casa
          </p>
          <h2
            id={`${item.id}-title`}
            ref={titleRef}
            className="mt-5 font-serif text-5xl leading-[0.95] tracking-[-0.02em] text-cafe md:text-[clamp(3rem,4.6vw,4.4rem)]"
          >
            {item.nome}
          </h2>
          <p data-reveal className="mt-5 font-serif text-3xl tabular-nums text-caramelo">
            {item.preco !== null && formatBRL(item.preco)}
          </p>
          <p data-reveal className="mt-5 max-w-sm text-sm leading-relaxed text-cafe-claro md:text-base">
            {description}
          </p>
        </div>
        <dl data-reveal className="grid grid-cols-2 border-t border-linha pt-5">
          {details.map((d, i) => (
            <div key={d.label} className={i % 2 ? "border-l border-linha pl-5" : "pr-5"}>
              <dt className="text-[10px] uppercase tracking-[0.25em] text-cafe-claro">{d.label}</dt>
              <dd className="mt-1.5 text-sm text-cafe">{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative md:col-span-5">
        <div data-visual className="relative aspect-square overflow-hidden rounded-[32px] bg-creme-suave md:aspect-auto md:h-full md:min-h-[520px]">
          <div className="absolute left-5 top-5 z-10 flex gap-1 rounded-full border border-linha bg-creme/70 p-1 backdrop-blur-sm">
            {(["prato", "ingredientes"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => chooseView(v)}
                aria-pressed={view === v}
                className={`relative rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  view === v ? "text-creme" : "text-cafe-claro hover:text-cafe"
                }`}
              >
                {view === v && (
                  <motion.span
                    layoutId={`view-${item.id}`}
                    className="absolute inset-0 rounded-full bg-cafe"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative">{v === "prato" ? "Prato montado" : "Ingredientes"}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${view}-${filling}`}
              initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.03, filter: "blur(6px)" }}
              transition={{ duration: 0.6, ease }}
              className="absolute inset-0 flex items-center justify-center p-8 md:p-12"
            >
              {view === "prato" ? (
                <FoodIllustration kind={base} variant={flavor} className="h-full max-h-[560px] w-full" />
              ) : (
                <IngredientsIllustration base={base} filling={filling} className="h-full max-h-[560px] w-full" />
              )}
            </motion.div>
          </AnimatePresence>
          <p className="absolute bottom-5 left-5 right-5 z-10 text-[11px] text-cafe-claro">
            {view === "prato" ? (
              <>Servido quentinho · recheio de {recheio.toLowerCase()}</>
            ) : (
              <>
                {ingredientNames[base]} · Queijo · {recheio}
              </>
            )}
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-end gap-8 md:col-span-3">
        <div data-reveal>
          <p className="text-[10px] uppercase tracking-[0.25em] text-cafe-claro">Escolha o recheio</p>
          <div className="mt-4">
            <VariantPills
              label={`Recheio do ${item.nome}`}
              options={options}
              value={flavor}
              onChange={(v) => {
                setFlavor(v);
                autoRef.current = false;
                setView("prato");
              }}
              layoutGroup={`showcase-${item.id}`}
            />
          </div>
        </div>
        <div data-reveal className="flex flex-col gap-3">
          <button
            type="button"
            onClick={add}
            className="flex items-center justify-center gap-2 rounded-full bg-cafe px-6 py-3.5 text-xs uppercase tracking-widest text-creme transition-colors duration-300 hover:bg-espresso"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={added ? "ok" : "add"}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.3, ease }}
                className="inline-flex items-center gap-2"
              >
                {added ? (
                  <>
                    <Check size={14} /> Adicionado ao pedido
                  </>
                ) : (
                  "Adicionar ao pedido"
                )}
              </motion.span>
            </AnimatePresence>
          </button>
          <button
            type="button"
            onClick={openCart}
            className="text-[11px] uppercase tracking-wider text-cafe-claro underline-offset-4 transition-colors hover:text-cafe hover:underline"
          >
            Ver meu pedido
          </button>
        </div>
      </div>
    </section>
  );
}
