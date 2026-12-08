"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cardapio, empresa, formatBRL } from "@/data/menu";
import FoodIllustration from "./illustrations/FoodIllustration";
import { useSmoothScroll } from "./SmoothScroll";
import { InstagramIcon } from "./Brand";

const ease = [0.22, 1, 0.36, 1] as const;

export default function CartDrawer() {
  const {
    lines,
    count,
    subtotal,
    hasConsultItems,
    isOpen,
    closeCart,
    increment,
    decrement,
    removeLine,
    clear,
    buildSummary,
  } = useCart();
  const { lock, unlock, scrollTo } = useSmoothScroll();
  const [step, setStep] = useState<"itens" | "resumo">("itens");
  const [nome, setNome] = useState("");
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    lastFocused.current = document.activeElement as HTMLElement | null;
    lock();
    const t = window.setTimeout(() => closeRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      unlock();
      lastFocused.current?.focus?.();
    };
  }, [isOpen, closeCart, lock, unlock]);

  useEffect(() => {
    if (!isOpen) {
      const t = window.setTimeout(() => {
        setStep("itens");
        setCopied(false);
      }, 400);
      return () => window.clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    if (lines.length === 0) setStep("itens");
  }, [lines.length]);

  const summary = buildSummary(nome);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = summary;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const goToMenu = () => {
    closeCart();
    window.setTimeout(() => scrollTo("#cardapio"), 350);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60]" role="presentation">
          <motion.button
            type="button"
            aria-label="Fechar pedido"
            tabIndex={-1}
            onClick={closeCart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="absolute inset-0 h-full w-full cursor-default bg-espresso/40 backdrop-blur-[2px]"
          />
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-creme shadow-[-24px_0_60px_-30px_rgba(35,20,11,0.45)]"
          >
            <div className="flex items-start justify-between border-b border-linha px-6 py-6 md:px-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-cafe-claro">
                  {step === "itens" ? "Sua sacola" : "Resumo"}
                </p>
                <h2 id="cart-title" className="mt-1 font-serif text-4xl leading-none text-cafe">
                  Pedido <span className="tabular-nums text-cafe-claro">({count})</span>
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closeCart}
                className="grid h-10 w-10 place-items-center rounded-full border border-linha text-cafe transition-colors hover:border-cafe hover:bg-cafe hover:text-creme"
                aria-label="Fechar pedido"
              >
                <X size={16} strokeWidth={1.6} />
              </button>
            </div>

            <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-6 md:px-8">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-5 py-16 text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-creme-suave text-cafe-claro">
                    <ShoppingBag size={22} strokeWidth={1.4} />
                  </div>
                  <p className="font-serif text-3xl text-cafe">Sua sacola está vazia.</p>
                  <p className="max-w-[16rem] text-sm leading-relaxed text-cafe-claro">
                    Escolha seus salgados, tapiocas, cuscuz e bebidas no cardápio.
                  </p>
                  <button
                    type="button"
                    onClick={goToMenu}
                    className="rounded-full border border-cafe px-5 py-2.5 text-[11px] uppercase tracking-wider text-cafe transition-colors hover:bg-cafe hover:text-creme"
                  >
                    Ver o cardápio
                  </button>
                </div>
              ) : step === "itens" ? (
                <ul className="divide-y divide-linha">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => {
                      const item = cardapio.find((i) => i.id === l.itemId);
                      return (
                        <motion.li
                          key={l.key}
                          layout
                          initial={{ opacity: 0, x: 24 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 24, height: 0 }}
                          transition={{ duration: 0.45, ease }}
                          className="flex gap-4 py-5"
                        >
                          <div className="h-20 w-20 shrink-0 rounded-xl bg-creme-suave p-1.5">
                            {item && <FoodIllustration kind={item.ilustracao} variant={l.variacao ?? item.variacaoPadrao} className="h-full w-full" />}
                          </div>
                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="text-sm font-medium leading-snug text-cafe">{l.nome}</p>
                                {l.variacao && (
                                  <p className="mt-0.5 text-xs text-cafe-claro">Sabor: {l.variacao}</p>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => removeLine(l.key)}
                                className="text-cafe-claro transition-colors hover:text-caramelo"
                                aria-label={`Remover ${l.nome}`}
                              >
                                <Trash2 size={15} strokeWidth={1.5} />
                              </button>
                            </div>
                            <div className="mt-auto flex items-center justify-between pt-3">
                              <div className="flex items-center rounded-full border border-linha">
                                <button
                                  type="button"
                                  onClick={() => decrement(l.key)}
                                  className="grid h-8 w-8 place-items-center text-cafe transition-colors hover:text-caramelo"
                                  aria-label={`Diminuir quantidade de ${l.nome}`}
                                >
                                  <Minus size={13} strokeWidth={1.8} />
                                </button>
                                <span className="w-6 text-center text-sm tabular-nums text-cafe" aria-live="polite">
                                  {l.quantidade}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => increment(l.key)}
                                  className="grid h-8 w-8 place-items-center text-cafe transition-colors hover:text-caramelo"
                                  aria-label={`Aumentar quantidade de ${l.nome}`}
                                >
                                  <Plus size={13} strokeWidth={1.8} />
                                </button>
                              </div>
                              {l.preco === null ? (
                                <span className="rounded-full bg-caramelo/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-caramelo">
                                  A consultar
                                </span>
                              ) : (
                                <span className="text-sm font-medium tabular-nums text-cafe">
                                  {formatBRL(l.preco * l.quantidade)}
                                </span>
                              )}
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              ) : (
                <div className="flex flex-col gap-5 py-6">
                  <label className="flex flex-col gap-2">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-cafe-claro">Seu nome (opcional)</span>
                    <input
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      placeholder="Como podemos te chamar?"
                      className="border-b border-cafe bg-transparent py-2 text-sm text-cafe outline-none placeholder:text-cafe-claro/70"
                    />
                  </label>
                  <div>
                    <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-cafe-claro">Mensagem pronta</p>
                    <pre className="whitespace-pre-wrap rounded-2xl border border-linha bg-creme-suave p-5 font-sans text-[13px] leading-relaxed text-cafe">
                      {summary}
                    </pre>
                  </div>
                  <p className="text-xs leading-relaxed text-cafe-claro">
                    Copie o resumo e envie pelo Direct do Instagram {empresa.instagram}. Atendemos{" "}
                    {empresa.horario.texto.toLowerCase()}.
                  </p>
                </div>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-linha px-6 pb-6 pt-5 md:px-8">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-cafe-claro">Subtotal</span>
                  <span className="font-serif text-3xl tabular-nums text-cafe">{formatBRL(subtotal)}</span>
                </div>
                {hasConsultItems && (
                  <p className="mt-2 rounded-xl bg-caramelo/10 px-3 py-2 text-xs leading-relaxed text-cafe">
                    <span className="font-semibold text-caramelo">+ itens a consultar.</span> O valor dos assados é
                    confirmado no atendimento.
                  </p>
                )}
                {step === "itens" ? (
                  <div className="mt-5 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => setStep("resumo")}
                      className="w-full rounded-full bg-cafe px-6 py-3.5 text-xs uppercase tracking-widest text-creme transition-colors hover:bg-espresso"
                    >
                      Finalizar pedido
                    </button>
                    <button
                      type="button"
                      onClick={clear}
                      className="text-[11px] uppercase tracking-wider text-cafe-claro underline-offset-4 transition-colors hover:text-cafe hover:underline"
                    >
                      Esvaziar sacola
                    </button>
                  </div>
                ) : (
                  <div className="mt-5 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={copy}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-cafe px-6 py-3.5 text-xs uppercase tracking-widest text-creme transition-colors hover:bg-espresso"
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} strokeWidth={1.6} />}
                      {copied ? "Resumo copiado!" : "Copiar resumo"}
                    </button>
                    <a
                      href={empresa.instagramDirect}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => void copy()}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-cafe px-6 py-3.5 text-xs uppercase tracking-widest text-cafe transition-colors hover:bg-cafe hover:text-creme"
                    >
                      <InstagramIcon width={14} height={14} />
                      Copiar e abrir Direct
                      <ArrowUpRight size={14} strokeWidth={1.6} />
                    </a>
                    <button
                      type="button"
                      onClick={() => setStep("itens")}
                      className="text-[11px] uppercase tracking-wider text-cafe-claro underline-offset-4 transition-colors hover:text-cafe hover:underline"
                    >
                      Voltar e editar itens
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
