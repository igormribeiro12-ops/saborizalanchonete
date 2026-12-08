import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Dancing_Script, Plus_Jakarta_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-dancing",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saboriza Lanchonete — O sabor que conquista!",
  description:
    "Cardápio digital da Saboriza Lanchonete em Canaã dos Carajás - PA: salgados, cuscuz, tapiocas, sucos naturais e cafés. Aberto todos os dias, das 6:30h às 19:30h.",
  keywords: ["Saboriza", "lanchonete", "Canaã dos Carajás", "cuscuz", "tapioca", "salgados", "suco natural", "café"],
  openGraph: {
    title: "Saboriza Lanchonete",
    description: "O sabor que conquista! Aberto todos os dias, das 6:30h às 19:30h, em Canaã dos Carajás - PA.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F6EBDC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${dancing.variable} ${jakarta.variable}`}>
      <body className="bg-creme font-sans text-cafe antialiased">
        <noscript>
          <style>{"#preloader{display:none!important}[style*='opacity:0']{opacity:1!important}"}</style>
        </noscript>
        <SmoothScroll>
          <CartProvider>{children}</CartProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
