"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { ArrowUpRight, MapPin } from "lucide-react";
import { empresa } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { HeartRule, InstagramIcon, LanchoneteTag } from "./Brand";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Footer() {
  const [contato, setContato] = useState("");
  const [enviado, setEnviado] = useState<string | null>(null);
  const [erro, setErro] = useState(false);
  const { count, openCart } = useCart();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-wordmark]",
          { yPercent: 40, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: "[data-wordmark]", start: "top 95%" } },
        );
      });
    }, el);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = contato.trim();
    if (v.length < 2) {
      setErro(true);
      return;
    }
    setErro(false);
    setEnviado(v);
    setContato("");
  };

  return (
    <footer ref={ref} id="endereco" className="border-t border-linha bg-creme px-6 pb-10 pt-16 md:px-10">
      <div className="grid gap-10 border-b border-linha pb-14 md:grid-cols-12 md:items-end">
        <h2 className="font-serif text-xl leading-snug text-cafe md:col-span-6 md:text-2xl">
          Quer fazer seu pedido ou consultar assados do dia?
        </h2>
        <div className="md:col-span-6">
          <AnimatePresence mode="wait" initial={false}>
            {enviado ? (
              <motion.div
                key="ok"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease }}
                className="flex flex-col gap-3"
                role="status"
              >
                <p className="font-serif text-2xl text-cafe">
                  Anotado, <span className="italic text-caramelo">{enviado}</span>! ♡
                </p>
                <p className="text-sm leading-relaxed text-cafe-claro">
                  Para concluir, chame a gente no Direct do Instagram: respondemos {empresa.horario.texto.toLowerCase()}.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={empresa.instagramDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-cafe px-5 py-2.5 text-[11px] uppercase tracking-wider text-creme transition-colors hover:bg-espresso"
                  >
                    <InstagramIcon width={13} height={13} /> Abrir Direct <ArrowUpRight size={13} />
                  </a>
                  {count > 0 && (
                    <button
                      type="button"
                      onClick={openCart}
                      className="rounded-full border border-cafe px-5 py-2.5 text-[11px] uppercase tracking-wider text-cafe transition-colors hover:bg-cafe hover:text-creme"
                    >
                      Ver meu pedido ({count})
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setEnviado(null)}
                    className="px-2 text-[11px] uppercase tracking-wider text-cafe-claro underline-offset-4 hover:text-cafe hover:underline"
                  >
                    Enviar outro
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={submit}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease }}
                className="flex flex-col gap-3"
                noValidate
              >
                <div className="flex items-end gap-4">
                  <label className="flex-1">
                    <span className="sr-only">Seu nome ou WhatsApp</span>
                    <input
                      value={contato}
                      onChange={(e) => {
                        setContato(e.target.value);
                        if (erro) setErro(false);
                      }}
                      placeholder="Seu nome ou WhatsApp"
                      aria-invalid={erro}
                      autoComplete="name"
                      className={`w-full border-b bg-transparent py-2 text-sm text-cafe outline-none transition-colors placeholder:text-cafe-claro/70 focus:border-caramelo ${
                        erro ? "border-caramelo" : "border-cafe"
                      }`}
                    />
                  </label>
                  <button
                    type="submit"
                    className="rounded-full bg-cafe px-6 py-2.5 text-[11px] uppercase tracking-wider text-creme transition-colors hover:bg-espresso"
                  >
                    Enviar
                  </button>
                </div>
                <p className={`text-xs ${erro ? "text-caramelo" : "text-cafe-claro"}`}>
                  {erro ? "Digite seu nome ou WhatsApp para continuarmos." : "Sem cadastro: é só deixar um nome para a gente te chamar."}
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.3em] text-cafe-claro">Onde estamos</p>
          <address className="mt-4 font-serif text-[clamp(1.8rem,2.8vw,2.6rem)] not-italic leading-[1.1] text-cafe">
            {empresa.endereco.logradouro}
            <span className="block text-cafe-claro">
              {empresa.endereco.bairro} · {empresa.endereco.cidade} - {empresa.endereco.uf}
            </span>
          </address>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-creme-suave px-4 py-2 text-xs text-cafe">
            <MapPin size={13} className="text-caramelo" /> {empresa.endereco.referencia}
          </p>
          <div className="mt-6">
            <a
              href={empresa.endereco.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-wider text-cafe"
            >
              <span className="relative">
                Abrir no mapa
                <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-100 bg-cafe transition-transform duration-500 ease-saboriza group-hover:scale-x-0" />
              </span>
              <ArrowUpRight size={14} className="transition-transform duration-500 ease-saboriza group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 text-xs text-cafe md:col-span-7 md:grid-cols-4">
          <div>
            <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-cafe-claro">Horário</h3>
            <p className="leading-relaxed">Aberto todos os dias, das 6:30h às 19:30h.</p>
          </div>
          <div>
            <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-cafe-claro">Endereço</h3>
            <p className="leading-relaxed">
              {empresa.endereco.completo} ({empresa.endereco.referencia}).
            </p>
          </div>
          <div>
            <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-cafe-claro">Cardápio</h3>
            <p className="leading-relaxed">Salgados, Assados, Cuscuz, Tapiocas, Sucos e Bebidas.</p>
          </div>
          <div>
            <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-cafe-claro">Redes</h3>
            <a
              href={empresa.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 leading-relaxed transition-colors hover:text-caramelo"
            >
              <InstagramIcon width={13} height={13} />
              Instagram {empresa.instagram}
            </a>
          </div>
        </div>
      </div>

      <div className="overflow-hidden border-t border-linha pt-10">
        <div data-wordmark className="flex flex-col items-center">
          <span className="font-serif text-[clamp(4.5rem,17vw,15rem)] leading-[0.85] tracking-[-0.03em] text-cafe">Saboriza</span>
          <LanchoneteTag className="mt-4 text-[11px] tracking-[0.35em] text-cafe-claro" />
        </div>
        <HeartRule className="mx-auto mt-10 max-w-md" />
        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-[11px] text-cafe-claro md:flex-row">
          <span suppressHydrationWarning>© {new Date().getFullYear()} {empresa.nome}. Todos os direitos reservados.</span>
          <span className="font-script text-lg text-caramelo">{empresa.sloganApoio}</span>
          <span>{empresa.endereco.cidade} - {empresa.endereco.uf}</span>
        </div>
      </div>
    </footer>
  );
}
