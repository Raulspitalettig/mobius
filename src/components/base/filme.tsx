"use client";

import { useEffect, useRef, useState } from "react";
import { aparelhoModesto } from "@/animacoes/aparelho";

// Num aparelho modesto toca um filme por vez, e ele espera a rolagem parar: decodificar vídeo rolando trava a página.
let emCartaz: HTMLVideoElement | null = null;
let rolando: ReturnType<typeof setTimeout> | undefined;

function aoRolar() {
  emCartaz?.pause();
  clearTimeout(rolando);
  rolando = setTimeout(() => {
    rolando = undefined;
    emCartaz?.play().catch(() => {});
  }, 180);
}

/**
 * Loop curto e mudo. O arquivo só é pedido quando o quadro chega perto da tela,
 * toca enquanto está visível e para fora dela. Com menos movimento, fica no pôster.
 */
export function Filme({
  nome,
  descricao,
  className = "",
  classeVideo = "",
  ativo = true,
  controle = true,
  sobreFoto = false,
}: {
  nome: string;
  descricao: string;
  className?: string;
  classeVideo?: string;
  ativo?: boolean;
  controle?: boolean;
  /** Há uma foto atrás: o vídeo dispensa o pôster e só aparece quando começa a tocar. */
  sobreFoto?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [perto, setPerto] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const [pausado, setPausado] = useState<boolean | null>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const chega = new IntersectionObserver(([e]) => e.isIntersecting && setPerto(true), { rootMargin: "60% 60%" });
    const aparece = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.35 });
    chega.observe(v);
    aparece.observe(v);
    return () => {
      chega.disconnect();
      aparece.disconnect();
    };
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !perto) return;
    const parado = pausado ?? matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (visivel && ativo && !parado) {
      if (aparelhoModesto()) {
        if (emCartaz !== v) emCartaz?.pause();
        emCartaz = v;
        window.addEventListener("scroll", aoRolar, { passive: true });
      }
      if (!rolando) v.play().catch((e: DOMException) => e.name !== "AbortError" && setPausado(true));
    } else v.pause();
    return () => {
      if (emCartaz === v) emCartaz = null;
    };
  }, [perto, visivel, ativo, pausado]);

  const [tocando, setTocando] = useState(false);
  const [iniciou, setIniciou] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        ref={ref}
        src={perto && ativo ? `/video/${nome}.mp4` : undefined}
        poster={perto && !sobreFoto ? `/video/${nome}.webp` : undefined}
        muted
        loop
        playsInline
        preload="none"
        aria-label={descricao}
        onPlay={() => setTocando(true)}
        onPlaying={() => setIniciou(true)}
        onPause={() => setTocando(false)}
        className={`size-full object-cover ${sobreFoto ? `transition-opacity duration-700 ${iniciou ? "" : "opacity-0"}` : ""} ${classeVideo}`}
      />
      {controle && (
        <button
          type="button"
          onClick={() => setPausado(tocando)}
          aria-label={`${tocando ? "Pausar" : "Reproduzir"} vídeo: ${descricao}`}
          className="absolute right-2 bottom-2 grid size-11 place-items-center text-marfim/80 transition-colors hover:text-marfim"
        >
          <svg viewBox="0 0 12 12" className="size-3 drop-shadow-[0_0_3px_rgb(0_0_0/.8)]" fill="currentColor" aria-hidden="true">
            {tocando ? <path d="M2 1h2.6v10H2zM7.4 1H10v10H7.4z" /> : <path d="M2.5.8 11 6l-8.5 5.2z" />}
          </svg>
        </button>
      )}
    </div>
  );
}
