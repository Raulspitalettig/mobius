"use client";

import Link from "next/link";
import { useRef } from "react";
import { useCena } from "@/animacoes/use-cena";
import { Seta } from "@/components/base/botao";
import { Filme } from "@/components/base/filme";
import { Foto } from "@/components/base/foto";
import { fotos } from "@/data/imagens";

const texto =
  "Todos os modelos são montados, ajustados, testados e gravados individualmente por Henrique, e cada relógio é produzido com muito cuidado e atenção.";

export function Essencia() {
  const raiz = useRef<HTMLElement>(null);

  useCena(raiz, (gsap, _el, { largo }) => {
    gsap.fromTo("[data-palavra]", { opacity: 0.2 }, {
      opacity: 1,
      stagger: 0.1,
      ease: "none",
      scrollTrigger: { trigger: "[data-frase]", start: "top 82%", end: "bottom 45%", scrub: true },
    });
    if (!largo) return;
    gsap.fromTo("[data-flutua]", { y: 90 }, { y: -110, ease: "none", scrollTrigger: { trigger: "[data-flutua]", start: "top bottom", end: "bottom top", scrub: true } });
  });

  return (
    <section ref={raiz} id="essencia" className="miolo grid grid-cols-12 gap-x-6 gap-y-14 py-(--secao)">
      <div className="col-span-12 lg:col-span-7 lg:pt-[6vw]">
        <h2 className="sr-only">Como a Mobius trabalha</h2>
        <blockquote data-frase className="font-titulo text-[clamp(1.625rem,3.25vw,3.375rem)] leading-[1.24]">
          {texto.split(" ").map((p, i) => (
            <span key={i} data-palavra>{p} </span>
          ))}
        </blockquote>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 lg:mt-14 lg:max-w-[36rem]">
          <p className="text-cinza">Do catálogo 2026 da Mobius</p>
          <Link href="/marca" className="group inline-flex items-center gap-4">
            <span className="elo">Conhecer a marca</span>
            <Seta className="transition-transform duration-600 ease-saida group-hover:translate-x-1.5" />
          </Link>
        </div>
      </div>
      <div className="relative col-span-12 lg:col-span-4 lg:col-start-9">
        <div data-r="cortina" className="ml-auto w-[78%] lg:w-full">
          <Filme nome="montagem-ponteiros" descricao="Os ponteiros de um Flagship são assentados com a prensa" className="aspect-[4/5]" />
        </div>
        <div data-flutua className="absolute bottom-[-3.5rem] left-0 w-[42%] lg:bottom-[-22%] lg:left-[-46%] lg:w-[62%]">
          <div data-r="cortina">
            <Foto imagem={fotos["meridian-bezel"]} sizes="(min-width: 64rem) 20vw, 42vw" className="aspect-[4/5] w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
