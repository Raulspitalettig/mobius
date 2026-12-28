"use client";

import { useEffect, useRef, type RefObject } from "react";
import { carregarGsap } from "./carregar";

type Gsap = typeof import("gsap").gsap;
export type Condicoes = { largo: boolean; toque: boolean };

/**
 * Liga uma cena GSAP a uma seção quando ela se aproxima da tela.
 * Não roda com `prefers-reduced-motion`, e desfaz tudo ao desmontar ou mudar de faixa de largura.
 */
export function useCena<T extends HTMLElement>(
  raiz: RefObject<T | null>,
  montar: (gsap: Gsap, el: T, condicoes: Condicoes) => void | (() => void),
) {
  const funcao = useRef(montar);

  useEffect(() => {
    funcao.current = montar;
  });

  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    let vivo = true;
    let desfazer: (() => void) | undefined;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        observador.disconnect();
        carregarGsap().then(({ gsap }) => {
          if (!vivo) return;
          const mm = gsap.matchMedia(el);
          mm.add(
            {
              largo: "(min-width: 64rem)",
              toque: "(pointer: coarse)",
              movimento: "(prefers-reduced-motion: no-preference)",
            },
            (contexto) => {
              const c = contexto.conditions as Condicoes & { movimento: boolean };
              if (c.movimento) return funcao.current(gsap, el, c) ?? undefined;
            },
          );
          desfazer = () => mm.revert();
        });
      },
      { rootMargin: "100% 0px" },
    );
    observador.observe(el);

    return () => {
      vivo = false;
      observador.disconnect();
      desfazer?.();
    };
  }, [raiz]);
}
