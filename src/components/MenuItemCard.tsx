"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Info, Plus } from "lucide-react";
import { formatBRL, type MenuItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import FoodIllustration from "./illustrations/FoodIllustration";
import VariantPills from "./VariantPills";

const ease = [0.22, 1, 0.36, 1] as const;

export default function MenuItemCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();
  const [variant, setVariant] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [needsChoice, setNeedsChoice] = useState(false);

  const add = () => {
    if (item.variacao && !variant) {
      setNeedsChoice(true);
      return;
    }
    if (addItem(item, variant)) {
      setNeedsChoice(false);
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1500);
    }
  };

  const consult = item.consultarPreco;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-linha bg-creme-suave transition-[background-color,box-shadow,transform] duration-500 ease-saboriza hover:-translate-y-1 hover:bg-creme-destaque/60 hover:shadow-[0_24px_50px_-32px_rgba(59,35,20,0.45)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        {consult && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-caramelo px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-creme">
            Consultar preço
          </span>
        )}
        <div className="absolute inset-0 flex items-center justify-center p-5 transition-transform duration-500 ease-saboriza group-hover:scale-[1.04]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={variant ?? "base"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease }}
              className="h-full w-full"
            >
              <FoodIllustration
                kind={item.ilustracao}
                variant={variant ?? item.variacaoPadrao ?? item.variacao?.opcoes[0]}
                className="h-full w-full"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 border-t border-linha/70 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-[1.45rem] leading-tight text-cafe">{item.nome}</h3>
          {!consult && item.preco !== null && (
            <span className="shrink-0 pt-1 text-sm font-medium tabular-nums text-cafe">{formatBRL(item.preco)}</span>
          )}
        </div>
        <p className="text-[13px] leading-relaxed text-cafe-claro">{item.descricao}</p>

        {item.observacao && (
          <p className="flex items-start gap-2 rounded-xl border border-caramelo/30 bg-caramelo/10 px-3 py-2 text-xs leading-relaxed text-cafe">
            <Info size={13} className="mt-0.5 shrink-0 text-caramelo" strokeWidth={1.8} />
            {item.observacao}
          </p>
        )}

        {item.variacao && (
          <div>
            <p className={`mb-2 text-[10px] uppercase tracking-[0.2em] ${needsChoice ? "text-caramelo" : "text-cafe-claro"}`}>
              {needsChoice ? `Escolha o ${item.variacao.rotulo.toLowerCase()} para adicionar` : `${item.variacao.rotulo} (obrigatório)`}
            </p>
            <VariantPills
              label={`${item.variacao.rotulo} de ${item.nome}`}
              options={item.variacao.opcoes}
              value={variant}
              onChange={(v) => {
                setVariant(v);
                setNeedsChoice(false);
              }}
              size="sm"
              invalid={needsChoice}
            />
          </div>
        )}

        <div className="mt-auto pt-1">
          <button
            type="button"
            onClick={add}
            className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[11px] uppercase tracking-wider transition-colors duration-300 ${
              added
                ? "bg-cafe text-creme"
                : consult
                  ? "border border-caramelo text-cafe hover:bg-caramelo hover:text-creme"
                  : "border border-cafe text-cafe hover:bg-cafe hover:text-creme"
            }`}
          >
            {added ? (
              <>
                <Check size={13} /> {consult ? "Incluído para consulta" : "Adicionado"}
              </>
            ) : consult ? (
              "Consultar / Incluir"
            ) : (
              <>
                <Plus size={13} strokeWidth={1.8} /> Adicionar
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
