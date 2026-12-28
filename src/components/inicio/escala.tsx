"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { useCena } from "@/animacoes/use-cena";
import { Foto } from "@/components/base/foto";
import { Titulo } from "@/components/base/titulo";
import { recortes } from "@/data/imagens";
import { milimetros } from "@/data/marca";
import { colecaoPorId } from "@/data/relogios";
import type { ColecaoId } from "@/data/tipos";

const linha: { id: ColecaoId; recorte: keyof typeof recortes; slug: string }[] = [
  { id: "flagship", recorte: "flagship-champanhe", slug: "flagship-champanhe" },
  { id: "ranger", recorte: "ranger-verde", slug: "ranger-verde" },
  { id: "meridian", recorte: "meridian-preto", slug: "meridian-gmt-preto" },
  { id: "racetimer", recorte: "racetimer-branco", slug: "racetimer-branco" },
  { id: "aquamaster", recorte: "aquamaster-azul", slug: "aquamaster-azul" },
];

/** Todos na mesma escala: a largura de cada recorte é calculada pelo diâmetro real da caixa. */
export function Escala() {
  const raiz = useRef<HTMLElement>(null);
  const [zoom, setZoom] = useState<ColecaoId | null>(null);

  useCena(raiz, (gsap, _el, { largo }) => {
    if (!largo) return;
    gsap.from("[data-peca]", {
      yPercent: (i: number) => [34, 14, 0, 14, 34][i],
      ease: "none",
      scrollTrigger: { trigger: "[data-regua]", start: "top bottom", end: "center center", scrub: true },
    });
  });

  return (
    <section ref={raiz} className="overflow-hidden bg-champanhe py-(--secao) text-tinta">
      <div className="miolo flex flex-wrap items-end justify-between gap-6">
        <Titulo linhas={["De 36 a 41,", "na mesma escala"]} />
        <p data-r="sobe" className="max-w-sm">
          Cinco milímetros parecem pouco no papel. No pulso, mudam tudo. Compare as caixas lado a lado, em proporção real.
        </p>
      </div>
      <ul data-regua className="sem-barra mt-12 flex snap-x gap-8 overflow-x-auto px-(--margem) [--mm:1.15vw] lg:[--mm:0.41vw] lg:mt-16 lg:justify-between lg:gap-1 lg:overflow-visible">
        {linha.map(({ id, recorte, slug }) => {
          const c = colecaoPorId[id];
          const r = recortes[recorte];
          const largura = c.diametro / r.caixa; // em milímetros
          return (
            <li key={id} data-peca className="shrink-0 snap-center" style={{ "--l": largura } as CSSProperties}>
              <Link href={`/relogios/${slug}`} onPointerEnter={() => setZoom(id)} onPointerLeave={() => setZoom(null)} className="group block w-[calc(var(--mm)*var(--l))]">
                <span className="relative block h-[calc(var(--mm)*88)]" style={{ "--c": r.centro } as CSSProperties}>
                  <Foto
                    imagem={r}
                    sizes="(min-width: 64rem) 20vw, 60vw"
                    className={`absolute top-1/2 left-0 h-auto w-full transition-[opacity,scale] duration-700 ease-saida group-hover:scale-[1.03] ${zoom && zoom !== id ? "opacity-45" : ""} [translate:0_calc(var(--c)*-100%)]`}
                  />
                </span>
                <span className="mt-5 block border-t border-tinta/35 pt-4 text-center">
                  <span className="font-titulo block text-[clamp(1.75rem,2.7vw,2.75rem)] leading-none">{milimetros(c.diametro)}</span>
                  <span className="mt-2 block">{c.nome}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
