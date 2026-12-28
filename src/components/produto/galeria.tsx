"use client";

import { useRef, useState, ViewTransition, type PointerEvent } from "react";
import { Filme } from "@/components/base/filme";
import { Foto } from "@/components/base/foto";
import type { Relogio } from "@/data/tipos";

/** Imagem principal com lupa: mouse aproxima ao passar, toque alterna o zoom e arrasta para explorar. */
function Lupa({ relogio: r }: { relogio: Relogio }) {
  const alvo = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(false);

  const apontar = (e: PointerEvent<HTMLElement>) => {
    const c = e.currentTarget.getBoundingClientRect();
    alvo.current!.style.transformOrigin = `${((e.clientX - c.left) / c.width) * 100}% ${((e.clientY - c.top) / c.height) * 100}%`;
  };

  return (
    <button
      type="button"
      aria-pressed={zoom}
      aria-label={zoom ? "Afastar a imagem" : "Aproximar a imagem"}
      onPointerMove={apontar}
      onPointerDown={apontar}
      onPointerLeave={() => setZoom(false)}
      onClick={() => setZoom((z) => !z)}
      className={`relative block h-[min(74svh,46rem)] w-full overflow-hidden lg:h-[calc(100svh-7rem)] ${zoom ? "cursor-zoom-out touch-none" : "cursor-zoom-in"}`}
      style={{ backgroundColor: r.tom }}
    >
      <div ref={alvo} className={`absolute inset-0 transition-transform duration-600 ease-saida ${zoom ? "scale-[2.1]" : ""}`}>
        <ViewTransition name={`relogio-${r.slug}`} share="auto" default="none">
          {r.recorte ? (
            <Foto imagem={r.recorte} prioridade sizes="(min-width: 64rem) 34vw, 60vw" className="absolute inset-0 m-auto h-[88%] w-auto max-w-none object-contain" />
          ) : (
            <Foto imagem={r.cena!} prioridade sizes="(min-width: 64rem) 58vw, 100vw" className="absolute inset-0 size-full object-cover" />
          )}
        </ViewTransition>
      </div>
    </button>
  );
}

export function Galeria({ relogio: r }: { relogio: Relogio }) {
  const extras = r.fotos.length + (r.video ? 1 : 0);
  return (
    <div className="grid gap-1.5 sm:grid-cols-2 lg:gap-3">
      <div className="sm:col-span-2"><Lupa relogio={r} /></div>
      {r.video && (
        <div data-r="cortina" className={extras % 2 ? "sm:col-span-2" : ""}>
          <Filme nome={r.video} descricao={`${r.nome} ${r.variante} em vídeo`} className={extras % 2 ? "aspect-[4/5] sm:aspect-[5/4]" : "aspect-[4/5]"} />
        </div>
      )}
      {r.fotos.map((f, i) => {
        const inteira = !r.video && extras % 2 === 1 && i === 0;
        return (
          <div key={f.src} data-r="cortina" className={inteira ? "sm:col-span-2" : ""}>
            <Foto imagem={f} sizes="(min-width: 64rem) 58vw, 100vw" className={`w-full object-cover ${inteira ? "aspect-[4/5] sm:aspect-[5/4]" : "aspect-[4/5]"}`} />
          </div>
        );
      })}
    </div>
  );
}
