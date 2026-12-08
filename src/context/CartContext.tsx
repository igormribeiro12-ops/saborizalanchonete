"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { cardapio, empresa, formatBRL, type CategoryId, type MenuItem } from "@/data/menu";

export interface CartLine {
  key: string;
  itemId: string;
  nome: string;
  categoria: CategoryId;
  preco: number | null;
  consultarPreco: boolean;
  variacao: string | null;
  quantidade: number;
}

type Action =
  | { type: "add"; item: MenuItem; variacao: string | null; quantidade: number }
  | { type: "increment"; key: string }
  | { type: "decrement"; key: string }
  | { type: "remove"; key: string }
  | { type: "clear" }
  | { type: "hydrate"; lines: CartLine[] };

const STORAGE_KEY = "saboriza:pedido:v1";

function lineKey(itemId: string, variacao: string | null) {
  return variacao ? `${itemId}::${variacao}` : itemId;
}

function reducer(state: CartLine[], action: Action): CartLine[] {
  switch (action.type) {
    case "add": {
      const key = lineKey(action.item.id, action.variacao);
      const existing = state.find((l) => l.key === key);
      if (existing) {
        return state.map((l) =>
          l.key === key ? { ...l, quantidade: l.quantidade + action.quantidade } : l,
        );
      }
      return [
        ...state,
        {
          key,
          itemId: action.item.id,
          nome: action.item.nome,
          categoria: action.item.categoria,
          preco: action.item.preco,
          consultarPreco: action.item.consultarPreco,
          variacao: action.variacao,
          quantidade: action.quantidade,
        },
      ];
    }
    case "increment":
      return state.map((l) => (l.key === action.key ? { ...l, quantidade: l.quantidade + 1 } : l));
    case "decrement":
      return state
        .map((l) => (l.key === action.key ? { ...l, quantidade: l.quantidade - 1 } : l))
        .filter((l) => l.quantidade > 0);
    case "remove":
      return state.filter((l) => l.key !== action.key);
    case "clear":
      return [];
    case "hydrate":
      return action.lines;
    default:
      return state;
  }
}

function isValidLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.key === "string" &&
    typeof v.itemId === "string" &&
    typeof v.quantidade === "number" &&
    v.quantidade > 0 &&
    cardapio.some((i) => i.id === v.itemId)
  );
}

function sanitize(lines: unknown): CartLine[] {
  if (!Array.isArray(lines)) return [];
  return lines.filter(isValidLine).map((l) => {
    const item = cardapio.find((i) => i.id === l.itemId) as MenuItem;
    const variacao =
      typeof l.variacao === "string" &&
      (!item.variacao || item.variacao.opcoes.includes(l.variacao))
        ? l.variacao
        : null;
    return {
      key: lineKey(item.id, variacao),
      itemId: item.id,
      nome: item.nome,
      categoria: item.categoria,
      preco: item.preco,
      consultarPreco: item.consultarPreco,
      variacao,
      quantidade: Math.min(99, Math.floor(l.quantidade)),
    };
  });
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  hasConsultItems: boolean;
  isOpen: boolean;
  lastAddedAt: number;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: MenuItem, variacao?: string | null, quantidade?: number) => boolean;
  increment: (key: string) => void;
  decrement: (key: string) => void;
  removeLine: (key: string) => void;
  clear: () => void;
  buildSummary: (cliente?: string) => string;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(reducer, []);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAddedAt, setLastAddedAt] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: "hydrate", lines: sanitize(JSON.parse(raw)) });
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* armazenamento indisponível (modo privado): o pedido segue apenas em memória */
    }
  }, [lines, hydrated]);

  const addItem = useCallback(
    (item: MenuItem, variacao: string | null = null, quantidade = 1) => {
      if (item.variacao && (!variacao || !item.variacao.opcoes.includes(variacao))) {
        return false;
      }
      dispatch({ type: "add", item, variacao: item.variacao ? variacao : null, quantidade });
      setLastAddedAt(Date.now());
      return true;
    },
    [],
  );

  const increment = useCallback((key: string) => dispatch({ type: "increment", key }), []);
  const decrement = useCallback((key: string) => dispatch({ type: "decrement", key }), []);
  const removeLine = useCallback((key: string) => dispatch({ type: "remove", key }), []);
  const clear = useCallback(() => dispatch({ type: "clear" }), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((v) => !v), []);

  const count = useMemo(() => lines.reduce((acc, l) => acc + l.quantidade, 0), [lines]);
  const subtotal = useMemo(
    () => lines.reduce((acc, l) => (l.preco === null ? acc : acc + l.preco * l.quantidade), 0),
    [lines],
  );
  const hasConsultItems = useMemo(() => lines.some((l) => l.consultarPreco), [lines]);

  const buildSummary = useCallback(
    (cliente?: string) => {
      const linhas = lines.map((l) => {
        const nome = l.variacao ? `${l.nome} — ${l.variacao}` : l.nome;
        const valor =
          l.preco === null ? "a consultar" : formatBRL(l.preco * l.quantidade);
        return `• ${l.quantidade}x ${nome} (${valor})`;
      });
      const partes = [
        `Olá, ${empresa.marca}! Gostaria de fazer um pedido:`,
        "",
        ...linhas,
        "",
        `Subtotal: ${formatBRL(subtotal)}${hasConsultItems ? " + itens a consultar" : ""}`,
      ];
      if (hasConsultItems) {
        partes.push("Pode me informar o valor dos itens marcados como \"a consultar\"?");
      }
      if (cliente && cliente.trim()) partes.push("", `Nome: ${cliente.trim()}`);
      return partes.join("\n");
    },
    [lines, subtotal, hasConsultItems],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count,
      subtotal,
      hasConsultItems,
      isOpen,
      lastAddedAt,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      increment,
      decrement,
      removeLine,
      clear,
      buildSummary,
    }),
    [
      lines,
      count,
      subtotal,
      hasConsultItems,
      isOpen,
      lastAddedAt,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      increment,
      decrement,
      removeLine,
      clear,
      buildSummary,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart precisa estar dentro de <CartProvider>.");
  return ctx;
}
