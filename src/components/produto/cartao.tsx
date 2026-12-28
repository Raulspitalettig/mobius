import Link from "next/link";
import { ViewTransition } from "react";
import { Foto } from "@/components/base/foto";
import { milimetros, reais } from "@/data/marca";
import { rotuloSituacao } from "@/data/relogios";
import type { Relogio } from "@/data/tipos";

export function Cartao({ relogio: r, prioridade = false }: { relogio: Relogio; prioridade?: boolean }) {
  const segunda = r.fotos[0];
  return (
    <Link href={`/relogios/${r.slug}`} className="group flex h-full flex-col bg-painel transition-[background-color,scale] duration-500 hover:bg-painel-2 active:scale-[.99]">
      <span className="relative block aspect-[4/5] overflow-hidden">
        <ViewTransition name={`relogio-${r.slug}`} share="auto" default="none">
          {r.recorte ? (
            <Foto imagem={r.recorte} alt="" prioridade={prioridade} sizes="(min-width: 80rem) 15vw, (min-width: 48rem) 22vw, 34vw" className="absolute inset-0 m-auto h-[84%] w-auto object-contain transition-[scale,opacity] duration-900 ease-saida group-hover:scale-105" />
          ) : (
            <Foto imagem={r.cena!} alt="" prioridade={prioridade} sizes="(min-width: 80rem) 24vw, (min-width: 48rem) 33vw, 50vw" className="absolute inset-0 size-full object-cover transition-[scale] duration-900 ease-saida group-hover:scale-105" />
          )}
        </ViewTransition>
        {segunda && (
          <span className="absolute inset-0 hidden [clip-path:inset(100%_0_0_0)] transition-[clip-path] duration-800 ease-saida group-hover:[clip-path:inset(0)] [@media(hover:hover)]:block">
            <Foto imagem={segunda} alt="" sizes="(min-width: 80rem) 24vw, 33vw" className="size-full object-cover" />
          </span>
        )}
      </span>
      <span className="flex grow flex-col p-4 sm:p-6">
        <span className="font-titulo text-xl leading-tight sm:text-2xl">{r.nome}</span>
        <span className="mt-1 text-cinza max-sm:text-[0.9375rem]">{r.variante}</span>
        <span className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 pt-5">
          <span className="text-lg">{reais(r.preco)}</span>
          <span className={`text-sm ${r.situacao === "catalogo" ? "text-cinza" : "text-champanhe"}`}>
            {r.situacao === "catalogo" ? milimetros(r.diametro) : rotuloSituacao[r.situacao]}
          </span>
        </span>
      </span>
    </Link>
  );
}
