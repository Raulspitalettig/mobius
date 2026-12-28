"use client";

import Link from "next/link";
import { useRef } from "react";
import { useCena } from "@/animacoes/use-cena";
import { Filme } from "@/components/base/filme";
import { Titulo } from "@/components/base/titulo";

const filmes = [
  { nome: "meridian-blackout-terno", titulo: "Meridian GMT Blackout", href: "/relogios/meridian-gmt-blackout", classe: "lg:mt-[27vw] lg:w-[24vw]", y: 30 },
  { nome: "ranger-blackout-moto", titulo: "Ranger Blackout", href: "/relogios/ranger-blackout", classe: "lg:w-[31vw]", y: -40 },
  { nome: "meridian-blackout-couro", titulo: "Meridian GMT Blackout, de perto", href: "/relogios/meridian-gmt-blackout", classe: "lg:mt-[12vw] lg:w-[20vw]", y: 90 },
];

export function Filmes() {
  const raiz = useRef<HTMLElement>(null);

  useCena(raiz, (gsap, el, { largo }) => {
    if (!largo) return;
    gsap.utils.toArray<HTMLElement>("[data-filme]").forEach((f, i) => {
      gsap.fromTo(f, { y: filmes[i].y }, { y: -filmes[i].y, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });
  });

  return (
    <section ref={raiz} className="overflow-clip pt-(--secao) pb-[calc(var(--secao)*0.35)]">
      <div className="miolo">
        <Titulo linhas={["A noite cai", "bem no", "Blackout"]} />
        <p data-r="sobe" className="mt-6 max-w-md text-cinza lg:max-w-[25vw]">
          Trechos dos filmes de lançamento dos dois modelos em pré-venda. Imagens do Ranger por{" "}
          <a className="elo text-marfim" href="https://www.instagram.com/tempoaptus/" target="_blank" rel="noopener">@tempoaptus</a>.
        </p>
      </div>
      <ul className="sem-barra mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-(--margem) max-lg:scroll-px-(--margem) lg:-mt-[23vw] lg:items-start lg:justify-between lg:overflow-visible">
        {filmes.map((f) => (
          <li key={f.nome} data-filme className={`w-[74vw] max-w-96 shrink-0 snap-start lg:max-w-none ${f.classe}`}>
            <div data-r="cortina"><Filme nome={f.nome} descricao={f.titulo} className="aspect-[9/15]" /></div>
            <Link href={f.href} className="elo mt-4 inline-block">{f.titulo}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
