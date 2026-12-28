"use client";

import { useEffect, useState } from "react";
import { Filme } from "@/components/base/filme";
import { Titulo } from "@/components/base/titulo";

const etapas = [
  { video: "montagem-calibre", titulo: "O calibre", texto: "O movimento automático na mão, antes de receber o mostrador." },
  { video: "montagem-ponteiros", titulo: "Os ponteiros", texto: "Hora, minuto e segundo são assentados um por vez, na prensa." },
  { video: "montagem-caixa", titulo: "O fechamento", texto: "Com o conjunto já dentro da caixa, entram a vedação e o fundo." },
  { video: "montagem-pulseira", titulo: "O couro", texto: "A borda da pulseira é pintada à mão." },
  { video: "montagem-kit", titulo: "O estojo", texto: "As edições limitadas viajam em estojo de veludo, com itens dos parceiros." },
];

export function Montagem() {
  const [etapa, setEtapa] = useState(0);
  const [guiado, setGuiado] = useState(true);

  // No celular a lista acompanha sozinha até o primeiro toque.
  useEffect(() => {
    if (!guiado || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setEtapa((e) => (e + 1) % etapas.length), 6000);
    return () => clearTimeout(t);
  }, [etapa, guiado]);

  const escolher = (i: number) => {
    setGuiado(false);
    setEtapa(i);
  };

  return (
    <section className="miolo grid gap-x-6 gap-y-10 py-(--secao) lg:grid-cols-12 lg:items-stretch">
      <div data-r="cortina" className="relative aspect-[4/5] lg:col-span-5 lg:aspect-auto lg:min-h-[44rem]">
        {etapas.map((e, i) => (
          <Filme key={e.video} nome={e.video} descricao={`${e.titulo}. ${e.texto}`} ativo={i === etapa} controle={i === etapa} className={`absolute! inset-0 transition-opacity duration-700 ${i === etapa ? "z-10 opacity-100" : "opacity-0"}`} />
        ))}
      </div>
      <div className="flex flex-col justify-between gap-12 lg:col-span-6 lg:col-start-7">
        <div>
          <Titulo linhas={["Montado à mão,", "no Brasil"]} />
          <p data-r="sobe" className="mt-6 max-w-md text-cinza">
            Cenas da montagem de um Flagship e da confecção de sua pulseira, publicadas pela marca.{" "}
            <a className="elo text-marfim" href="https://www.instagram.com/mobiuswatchco/reel/DLIRBqZMpcY/" target="_blank" rel="noopener">Ver o vídeo completo</a>
          </p>
        </div>
        <ol>
          {etapas.map((e, i) => (
            <li key={e.video}>
              <button type="button" onClick={() => escolher(i)} onPointerEnter={(ev) => ev.pointerType === "mouse" && escolher(i)} onFocus={(ev) => ev.target.matches(":focus-visible") && escolher(i)} aria-pressed={i === etapa} className="group block w-full py-2.5 text-left">
                <span className={`font-titulo block text-[clamp(1.75rem,3.3vw,3.25rem)] leading-tight transition-[color,translate] duration-500 ease-saida ${i === etapa ? "text-marfim lg:translate-x-4" : "text-marfim/50 group-hover:text-marfim/80"}`}>{e.titulo}</span>
                <span className={`grid transition-[grid-template-rows,opacity] duration-600 ease-saida lg:pl-4 ${i === etapa ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <span className="block overflow-hidden"><span className="block max-w-md pt-1.5 pb-2 text-marfim/80">{e.texto}</span></span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
