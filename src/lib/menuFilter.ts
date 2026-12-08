import type { CategoryId } from "@/data/menu";

export type MenuFilter = CategoryId | "todos";

const EVENT = "saboriza:menu-filter";

export function requestMenuFilter(filter: MenuFilter) {
  window.dispatchEvent(new CustomEvent<MenuFilter>(EVENT, { detail: filter }));
}

export function onMenuFilterRequest(handler: (filter: MenuFilter) => void): () => void {
  const listener = (e: Event) => handler((e as CustomEvent<MenuFilter>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
