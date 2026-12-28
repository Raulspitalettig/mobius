"use client";

import Link from "next/link";
import { useState } from "react";
import { Foto } from "@/components/base/foto";
import { Seta } from "@/components/base/botao";
import { Titulo } from "@/components/base/titulo";
import { colecoes } from "@/data/relogios";
import { milimetros, reais } from "@/data/marca";

const foco: Record<string, string> = {
  flagship: "object-[50%_52%]",
  ranger: "object-[28%_62%]",
  aquamaster: "object-[52%_50%]",
  meridian: "object-[52%_50%]",
  racetimer: "object-[50%_30%]",
};

/** Desktop: painéis que se abrem. Celular: lista de marca e imagem, como na referência. */
export function Colecoes() {
  const [aberta, setAberta] = useState(3);

  return (
    <section id="colecoes" className="scroll-mt-10 pt-[calc(var(--secao)*0.9)] pb-(--secao)">
      <div className="miolo mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
        <Titulo linhas={["Cinco famílias,", "um mesmo cuidado"]} />
        <p data-r="sobe" className="max-w-sm text-cinza">
          Do cronógrafo esportivo ao relógio de mergulho. Todas com caixa de aço, vidro safira e coroa rosqueada.
        </p>
      </div>

      <ul className="hidden h-[min(78vh,46rem)] gap-1.5 px-(--margem) lg:flex">
        {colecoes.map((c, i) => (
          <li
            key={c.id}
            data-r="cortina"
            style={{ "--atraso": `${i * 80}ms`, flexGrow: i === aberta ? 4.2 : 1 } as React.CSSProperties}
            className="min-w-0 basis-0 [transition:flex-grow_0.9s_var(--ease-saida),clip-path_1.3s_var(--ease-saida)_var(--atraso)]!"
          >
            <Link href={`/relogios?colecao=${c.id}`} onPointerEnter={() => setAberta(i)} onFocus={() => setAberta(i)} className="group relative block size-full overflow-hidden bg-painel">
              <Foto imagem={c.capa} sizes="50vw" className={`absolute inset-0 size-full object-cover ${foco[c.id]} transition-[scale] duration-1200 ease-saida ${i === aberta ? "scale-103" : ""}`} />
              <span className={`absolute inset-0 bg-noite transition-opacity duration-1200 ease-saida ${i === aberta ? "opacity-0" : "opacity-50"}`} />
              <span className={`absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-noite/90 to-transparent transition-opacity duration-700 ${i === aberta ? "opacity-100" : "opacity-60"}`} />
              <span className="absolute inset-x-0 bottom-0 block p-6 xl:p-8">
                <span className={`font-titulo block whitespace-nowrap transition-[font-size] duration-700 ease-saida ${i === aberta ? "text-[clamp(2.25rem,3.6vw,3.75rem)]" : "text-[clamp(1.125rem,1.5vw,1.5rem)]"} leading-tight`}>{c.nome}</span>
                <span className={`grid transition-[grid-template-rows,opacity] duration-700 ease-saida ${i === aberta ? "grid-rows-[1fr] opacity-100 delay-150" : "grid-rows-[0fr] opacity-0"}`}>
                  <span className="block w-[min(31rem,38vw)] overflow-hidden">
                    <span className="block pt-3 text-marfim/85">{c.resumo}</span>
                    <span className="mt-6 flex items-center justify-between gap-6">
                      <span>{milimetros(c.diametro)}, {c.movimento.toLowerCase().replace("gmt", "GMT")}, desde {reais(c.aPartirDe)}</span>
                      <Seta />
                    </span>
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <ul className="grid gap-1.5 px-(--margem) lg:hidden">
        {colecoes.map((c, i) => (
          <li key={c.id} data-r="sobe" style={{ "--atraso": `${(i % 3) * 60}ms` } as React.CSSProperties}>
            <Link href={`/relogios?colecao=${c.id}`} className="grid h-34 grid-cols-[1fr_46%] overflow-hidden bg-painel transition-[scale] duration-300 active:scale-[.985] sm:h-48">
              <span className="flex flex-col justify-center pl-5">
                <span className="font-titulo text-[1.625rem] leading-tight">{c.nome}</span>
                <span className="mt-1.5 text-sm text-cinza">{milimetros(c.diametro)}, desde {reais(c.aPartirDe)}</span>
              </span>
              <span className="relative block overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_45%)]">
                <Foto imagem={c.capa} sizes="46vw" className={`absolute inset-0 size-full object-cover ${foco[c.id]}`} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
