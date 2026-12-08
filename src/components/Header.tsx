"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll } from "./SmoothScroll";
import { LanchoneteTag } from "./Brand";

const links = [
  { label: "Cardápio", href: "#cardapio" },
  { label: "Destaques", href: "#destaques" },
  { label: "Horário", href: "#horario" },
  { label: "Endereço", href: "#endereco" },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const { count, openCart, lastAddedAt } = useCart();
  const { scrollTo } = useSmoothScroll();
  const [showLogo, setShowLogo] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowLogo(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollTo(href);
  };

  return (
    <header className="fixed top-0 z-40 w-full border-b border-linha/40 bg-creme/85 backdrop-blur-xs">
      <div className="flex items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#inicio"
          onClick={go("#inicio")}
          aria-label="Saboriza Lanchonete — voltar ao início"
          className="group flex items-baseline gap-3"
        >
          <motion.span
            initial={false}
            animate={{ opacity: showLogo ? 1 : 0, y: showLogo ? 0 : 8 }}
            transition={{ duration: 0.6, ease }}
            className="font-serif text-2xl leading-none tracking-tight text-cafe"
          >
            Saboriza
          </motion.span>
          <motion.span
            initial={false}
            animate={{ opacity: showLogo ? 1 : 0 }}
            transition={{ duration: 0.6, delay: showLogo ? 0.1 : 0, ease }}
            className="hidden sm:inline"
          >
            <LanchoneteTag className="text-[9px] tracking-[0.3em] text-cafe-claro" />
          </motion.span>
        </a>

        <nav aria-label="Principal" className="flex items-center gap-6 md:gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={go(l.href)}
                  className="group relative py-1 text-xs tracking-wide text-cafe"
                >
                  {l.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-cafe transition-transform duration-500 ease-saboriza group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={openCart}
            className="group relative inline-flex items-center gap-1.5 rounded-full border border-cafe px-4 py-2 text-xs tracking-wide text-cafe transition-colors duration-300 hover:bg-cafe hover:text-creme"
            aria-label={`Abrir pedido, ${count} ${count === 1 ? "item" : "itens"}`}
          >
            <span>Pedido</span>
            <span className="tabular-nums">
              (
              <motion.span
                key={lastAddedAt}
                initial={lastAddedAt ? { y: -6, opacity: 0 } : false}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, ease }}
                className="inline-block"
              >
                {count}
              </motion.span>
              )
            </span>
            {lastAddedAt > 0 && (
              <motion.span
                key={`ping-${lastAddedAt}`}
                aria-hidden="true"
                initial={{ scale: 0.6, opacity: 0.6 }}
                animate={{ scale: 1.6, opacity: 0 }}
                transition={{ duration: 0.8, ease }}
                className="pointer-events-none absolute inset-0 rounded-full border border-caramelo"
              />
            )}
          </button>

          <button
            type="button"
            className="relative flex h-8 w-8 flex-col items-center justify-center gap-[7px] md:hidden"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.4, ease }}
              className="block h-px w-6 bg-cafe"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.4, ease }}
              className="block h-px w-6 bg-cafe"
            />
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="menu-mobile"
            aria-label="Menu móvel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="overflow-hidden border-t border-linha/60 md:hidden"
          >
            <ul className="flex flex-col px-6 py-4">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.5, ease }}
                  className="border-b border-linha/60 last:border-b-0"
                >
                  <a href={l.href} onClick={go(l.href)} className="flex items-center justify-between py-4 font-serif text-3xl text-cafe">
                    {l.label}
                    <span className="font-sans text-[11px] tracking-widest text-cafe-claro">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
