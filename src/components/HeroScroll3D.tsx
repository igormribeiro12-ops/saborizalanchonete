"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ArrowDown } from "lucide-react";
import { empresa, totalCategorias } from "@/data/menu";
import { LanchoneteTag } from "./Brand";
import FoodIllustration from "./illustrations/FoodIllustration";
import { prefersReducedMotion, useSmoothScroll } from "./SmoothScroll";
import { buildCoffeeScene } from "./hero/buildCoffeeScene";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const TITLE = "Saboriza";

export default function HeroScroll3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const state1Ref = useRef<HTMLDivElement>(null);
  const state2Ref = useRef<HTMLDivElement>(null);
  const fichaRef = useRef<HTMLDListElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const progress = useRef({ rot: 0, zoom: 0 });
  const [webglFailed, setWebglFailed] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.setAttribute("aria-hidden", "true");
    stage.appendChild(renderer.domElement);

    const world = buildCoffeeScene(renderer);
    const { scene, camera, rig, spin, steam, steamMaterials, cupTop } = world;
    rig.rotation.set(0.04, -0.35, 0);

    let baseDistance = 8.4;
    const resize = () => {
      const { width, height } = stage.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      baseDistance = camera.aspect < 0.9 ? 11 : camera.aspect < 1.2 ? 9.4 : 8.4;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(stage);

    const reduced = prefersReducedMotion();
    const clock = new THREE.Clock();
    const cupWorld = new THREE.Vector3();
    let raf = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime();
      const p = progress.current;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      spin.rotation.y = p.rot;
      rig.position.y = reduced ? 0 : Math.sin(t * 1.1) * 0.06;
      rig.rotation.x = 0.04 + pointer.y * 0.04;
      rig.rotation.z = pointer.x * -0.025;

      const dist = baseDistance - p.zoom * 0.9;
      camera.position.set(pointer.x * 0.25, 2.9 - p.zoom * 0.4, dist);
      camera.lookAt(0, 0.45 + p.zoom * 0.05, 0);

      scene.updateMatrixWorld();
      cupTop.getWorldPosition(cupWorld);
      steam.position.copy(cupWorld);
      steam.quaternion.copy(camera.quaternion);
      const breathe = reduced ? 0 : Math.sin(t * 1.4);
      steam.position.y += 0.05 + breathe * 0.04;
      steam.scale.setScalar(1 + breathe * 0.04);
      steamMaterials.forEach((m, i) => {
        m.opacity = (m.userData.base as number) * (reduced ? 1 : 0.65 + 0.35 * Math.sin(t * 1.6 + i * 1.7));
      });

      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      world.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, []);

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const letters = titleRef.current?.querySelectorAll("[data-letter]");
        if (letters?.length) {
          gsap.fromTo(
            letters,
            { yPercent: 110 },
            { yPercent: 0, duration: 1.1, ease: "power3.out", stagger: 0.045, delay: 0.55 },
          );
        }
        gsap.fromTo(
          "[data-hero-fade]",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, delay: 0.85, ease: "power3.out" },
        );
        gsap.fromTo(stageRef.current, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 1.4, delay: 0.5, ease: "power3.out" });

        gsap.set([state2Ref.current, fichaRef.current], { autoAlpha: 0 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            pin,
            pinSpacing: false,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(progress.current, { rot: Math.PI, zoom: 1, duration: 1 }, 0)
          .to(hintRef.current, { autoAlpha: 0, duration: 0.06 }, 0.02)
          .to(state1Ref.current, { autoAlpha: 0, y: -40, duration: 0.09, ease: "power2.in" }, 0.4)
          .fromTo(state2Ref.current, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.12, ease: "power3.out" }, 0.55)
          .fromTo(fichaRef.current, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.1, ease: "power3.out" }, 0.58);
      });
    }, section);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-label="Saboriza Lanchonete"
      className="relative h-[240vh] motion-reduce:h-auto"
    >
      <div ref={pinRef} className="hero-pin h-[100svh] w-full overflow-hidden motion-reduce:h-auto motion-reduce:min-h-[100svh]">
        <div className="mx-auto flex h-full flex-col px-6 pb-8 pt-24 md:grid md:grid-cols-12 md:gap-x-6 md:px-10 md:pt-28">
          <div className="relative z-10 flex flex-col md:col-span-5 md:justify-between">
            <div className="grid">
              <div ref={state1Ref} className="col-start-1 row-start-1">
                <h1
                  ref={titleRef}
                  aria-label={empresa.marca}
                  className="font-serif text-[clamp(4rem,8.5vw,7.5rem)] leading-none tracking-[-0.03em] text-cafe"
                >
                  <span className="block overflow-hidden pb-[0.08em]" aria-hidden="true">
                    {TITLE.split("").map((ch, i) => (
                      <span key={i} data-letter className="inline-block will-change-transform">
                        {ch}
                      </span>
                    ))}
                  </span>
                </h1>
                <div data-hero-fade>
                  <LanchoneteTag className="mt-3 text-xs tracking-[0.35em] text-cafe-claro" />
                </div>
                <p data-hero-fade className="mt-8 max-w-xs text-sm leading-relaxed text-cafe-claro md:text-base">
                  Aberto todos os dias para receber você com muito sabor, das 6:30h às 19:30h, em Canaã dos Carajás - PA.
                </p>
              </div>

              <div
                ref={state2Ref}
                className="col-start-1 row-start-1 self-start opacity-0 motion-reduce:row-start-2 motion-reduce:mt-10 motion-reduce:opacity-100"
              >
                <span className="font-script text-2xl text-caramelo">desde cedinho</span>
                <p className="mt-2 max-w-md font-serif text-2xl leading-tight tracking-tight text-cafe md:text-4xl">
                  O sabor que conquista, feito com carinho do café da manhã ao fim da tarde.
                </p>
              </div>
            </div>

            <div data-hero-fade className="mt-8 flex items-center gap-5 md:mt-0">
              <a
                href="#cardapio"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#cardapio");
                }}
                className="rounded-full border border-cafe px-5 py-2 text-[11px] uppercase tracking-wider text-cafe transition-colors duration-300 hover:bg-cafe hover:text-creme"
              >
                Ver o cardápio
              </a>
              <div ref={hintRef} className="hidden items-center gap-2 text-[11px] uppercase tracking-wider text-cafe-claro md:flex motion-reduce:md:hidden">
                <ArrowDown size={13} strokeWidth={1.5} className="animate-bounce" />
                Role para girar
              </div>
            </div>
          </div>

          <div className="relative -mx-6 mt-2 min-h-0 flex-1 md:col-span-7 md:mx-0 md:mt-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,125,50,0.16)_0%,rgba(246,235,220,0)_68%)]"
            />
            <div ref={stageRef} className="absolute inset-0" role="img" aria-label="Xícara de café artesanal com pires, coxinha dourada e pãozinho girando em 3D">
              {webglFailed && (
                <FoodIllustration kind="cafe" className="mx-auto h-full max-h-[520px] w-auto" />
              )}
            </div>

            <dl
              ref={fichaRef}
              className="absolute bottom-0 right-6 grid grid-cols-[auto_auto] gap-x-4 gap-y-1 rounded-2xl border border-linha/70 bg-creme/80 px-4 py-3 text-[11px] text-cafe-claro opacity-0 backdrop-blur-sm motion-reduce:opacity-100 md:right-0"
            >
              <dt className="uppercase tracking-wider">Horário</dt>
              <dd className="tabular-nums text-cafe">6:30h às 19:30h</dd>
              <dt className="uppercase tracking-wider">Local</dt>
              <dd className="text-cafe">{empresa.endereco.bairro}</dd>
              <dt className="uppercase tracking-wider">Cardápio</dt>
              <dd className="tabular-nums text-cafe">{totalCategorias} categorias</dd>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
