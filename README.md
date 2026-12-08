# Saboriza Lanchonete — catálogo digital

Site editorial e cardápio interativo da **Saboriza Lanchonete** (@saboriza.lanchonete), Canaã dos Carajás - PA.

## Rodando

Requer Node.js 20.9+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
```

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis · Three.js · Framer Motion · lucide-react.

## Estrutura

- `src/data/menu.ts` — dados da empresa e cardápio completo (9 categorias, 30 itens). Editar preços, descrições e sabores aqui.
- `src/context/CartContext.tsx` — estado do pedido (persistido em `localStorage`), subtotal e itens "a consultar".
- `src/components/hero/buildCoffeeScene.ts` — cena 3D procedural (xícara, pires, coxinha, pão, tábua), sem arquivos `.glb`.
- `src/components/illustrations/` — ilustrações vetoriais SVG de todos os itens; nenhuma imagem externa.
- `src/components/*` — seções da página (Hero, Vitrine, Destaques, Cardápio, Horário, Processo, Quebra gráfica, Rodapé, Sacola).

## Pedidos

Não há backend: o botão "Finalizar pedido" gera um resumo pronto para copiar e abre o Direct do Instagram. Para enviar por WhatsApp, troque `empresa.instagramDirect` em `src/data/menu.ts` por um link `https://wa.me/55...`.
