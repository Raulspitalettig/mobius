"use client";

import { useRef } from "react";
import { useCena } from "@/animacoes/use-cena";
import { Filme } from "@/components/base/filme";
import { Foto } from "@/components/base/foto";
import { Titulo } from "@/components/base/titulo";
import { fotos } from "@/data/imagens";

const quadros = [
  { foto: fotos["flagship-pulso"], legenda: "Flagship azul", classe: "h-[64%] aspect-[3/4] self-end" },
  { foto: fotos["ranger-musgo"], legenda: "Ranger bronze e Ranger aço", classe: "h-full aspect-[3/4]" },
  { video: "aquamaster-pulso", foto: fotos["aquamaster-mao"], legenda: "Aquamaster preto", classe: "h-[70%] aspect-[9/16] self-start" },
  { foto: fotos["meridian-carro"], legenda: "Meridian GMT rosé", classe: "h-[88%] aspect-[3/4] self-end" },
  { foto: fotos["aquamaster-praia"], legenda: "Aquamaster, edição limitada", classe: "h-[58%] aspect-square self-start" },
  { foto: fotos["ranger-bronze-pulso"], legenda: "Ranger bronze, foto de cliente", classe: "h-full aspect-[3/4]" },
  { foto: fotos["duas-escolhas"], legenda: "Meridian e Flagship", classe: "h-[72%] aspect-[9/16] self-end" },
];

/** Desktop: a rolagem vertical atravessa a galeria. Toque: deslize horizontal nativo. */
export function EmUso() {
  const raiz = useRef<HTMLElement>(null);
  const trilho = useRef<HTMLUListElement>(null);

  useCena(raiz, (gsap, el, { largo }) => {
    if (!largo) return;
    const t = trilho.current!;
    const curso = () => t.scrollWidth - document.documentElement.clientWidth;
    const medir = () => el.style.setProperty("--curso", `${curso()}px`);
    medir();
    const st = { trigger: el, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true, onRefreshInit: medir };
    gsap.to(t, { x: () => -curso(), ease: "none", scrollTrigger: st });
    gsap.utils.toArray<HTMLElement>("[data-dentro]").forEach((d) => gsap.fromTo(d, { xPercent: -5 }, { xPercent: 5, ease: "none", scrollTrigger: st }));
  });

  return (
    <section ref={raiz} aria-label="Relógios em uso" className="lg:h-[calc(100svh+var(--curso,150vw))] lg:motion-reduce:h-auto">
      <div className="overflow-hidden lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center lg:motion-reduce:static lg:motion-reduce:h-auto">
        <ul ref={trilho} className="sem-barra flex snap-x snap-mandatory gap-3 overflow-x-auto px-(--margem) motion-reduce:overflow-x-auto max-lg:scroll-px-(--margem) lg:h-[76svh] lg:snap-none lg:gap-[3.5vw] lg:overflow-visible">
          <li className="flex shrink-0 flex-col justify-center max-lg:w-[78vw] max-lg:snap-start lg:w-[36vw] lg:pr-[4vw]">
            <Titulo linhas={["No pulso,", "na areia,", "na estrada"]} />
            <p data-r="sobe" className="mt-6 max-w-xs text-cinza">Fotos e vídeos publicados pela Mobius, alguns enviados por clientes.</p>
          </li>
          {quadros.map((q) => (
            <li key={q.legenda} className={`shrink-0 max-lg:aspect-[3/4]! max-lg:h-[62svh]! max-lg:w-auto max-lg:max-w-[82vw] max-lg:snap-start ${q.classe}`}>
              <figure className="group relative size-full overflow-hidden bg-painel">
                <div data-dentro className="absolute inset-y-0 -inset-x-[6%]">
                  {q.video ? (
                    <Filme nome={q.video} descricao={q.legenda} controle={false} className="size-full" />
                  ) : (
                    <Foto imagem={q.foto} sizes="(min-width: 64rem) 40vw, 82vw" className="size-full object-cover transition-[scale] duration-1200 ease-saida group-hover:scale-104" />
                  )}
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-noite/80 to-transparent px-4 pt-12 pb-3.5 text-[0.9375rem]">{q.legenda}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
