"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { aparelhoModesto } from "./aparelho";

/** Revela os elementos `[data-r]` uma única vez, inclusive os que entram depois na página. */
function useRevelacoes(rota: string) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("visto");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const buscar = () => document.querySelectorAll("[data-r]:not(.visto)").forEach((el) => io.observe(el));
    buscar();
    const mo = new MutationObserver(buscar);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [rota]);
}

/** Lenis só em ponteiro fino e com folga de CPU: no resto, a rolagem nativa é mais fluida. */
function useRolagemSuave() {
  useEffect(() => {
    const fino = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!fino.matches || aparelhoModesto()) return;
    let desligar: (() => void) | undefined;
    let vivo = true;

    const ligar = async () => {
      const [{ default: Lenis }, { carregarGsap }] = await Promise.all([import("lenis"), import("./carregar")]);
      const { gsap, ScrollTrigger } = await carregarGsap();
      if (!vivo) return;
      const lenis = new Lenis({ lerp: 0.11, anchors: true, prevent: (n) => n.closest("[data-lenis-prevent]") !== null });
      const quadro = (t: number) => lenis.raf(t * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(quadro);
      gsap.ticker.lagSmoothing(0);
      const travar = (e: Event) => ((e as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start());
      window.addEventListener("mobius:travar", travar);
      desligar = () => {
        window.removeEventListener("mobius:travar", travar);
        gsap.ticker.remove(quadro);
        lenis.destroy();
      };
    };

    // Espera o primeiro gesto: a página não paga pela biblioteca antes de alguém rolar.
    const eventos = ["wheel", "keydown", "pointermove"] as const;
    const iniciar = () => {
      eventos.forEach((n) => window.removeEventListener(n, iniciar));
      void ligar();
    };
    eventos.forEach((n) => window.addEventListener(n, iniciar, { passive: true }));

    return () => {
      vivo = false;
      eventos.forEach((n) => window.removeEventListener(n, iniciar));
      desligar?.();
    };
  }, []);
}

export function Rolagem() {
  const rota = usePathname();
  useRevelacoes(rota);
  useRolagemSuave();
  return null;
}
