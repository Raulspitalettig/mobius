"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useCena } from "@/animacoes/use-cena";
import { Botao } from "@/components/base/botao";
import { Filme } from "@/components/base/filme";
import { Foto } from "@/components/base/foto";
import { Magnetico } from "@/components/base/magnetico";
import { fotos } from "@/data/imagens";

const cenas = [
  { nome: "Meridian GMT Blackout", href: "/relogios/meridian-gmt-blackout", foto: fotos["meridian-blackout-couro"], video: "meridian-blackout-couro" },
  { nome: "Racetimer", href: "/relogios/racetimer-branco", foto: fotos["racetimer-macro"] },
  { nome: "Meridian GMT Blackout, no pulso", href: "/relogios/meridian-gmt-blackout", foto: fotos["meridian-blackout-terno"], video: "meridian-blackout-terno" },
];
const DURACAO = 7000;

export function Capa() {
  const raiz = useRef<HTMLElement>(null);
  const [cena, setCena] = useState(0);
  const [corre, setCorre] = useState(true);
  const [montada, setMontada] = useState(false);

  // As outras cenas só entram depois que a primeira já apareceu.
  useEffect(() => {
    const t = setTimeout(() => {
      setMontada(true);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) setCorre(false);
    }, 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!corre || !montada) return;
    const t = setTimeout(() => setCena((c) => (c + 1) % cenas.length), DURACAO);
    return () => clearTimeout(t);
  }, [cena, corre, montada]);

  useCena(raiz, (gsap, el, { toque }) => {
    const rolar = { trigger: el, start: "top top", end: "bottom top", scrub: true };
    gsap.to("[data-capa=midia]", { yPercent: 14, scale: 1.12, ease: "none", scrollTrigger: rolar });
    gsap.to("[data-capa=texto]", { yPercent: -28, ease: "none", scrollTrigger: rolar });
    if (toque) return;

    // Câmera: a mídia segue o cursor de leve e o texto vai no sentido contrário.
    const mx = gsap.quickTo("[data-capa=camera]", "x", { duration: 1.4, ease: "power3" });
    const my = gsap.quickTo("[data-capa=camera]", "y", { duration: 1.4, ease: "power3" });
    const tx = gsap.quickTo("[data-capa=profundidade]", "x", { duration: 1.8, ease: "power3" });
    const mover = (e: PointerEvent) => {
      const x = e.clientX / innerWidth - 0.5;
      mx(x * -26);
      my((e.clientY / innerHeight - 0.5) * -18);
      tx(x * 14);
    };
    el.addEventListener("pointermove", mover);
    return () => el.removeEventListener("pointermove", mover);
  });

  return (
    <section ref={raiz} aria-label="Apresentação" className="relative h-[calc(100svh-var(--barra))] min-h-136 overflow-hidden lg:min-h-160">
      <div className="absolute top-0 right-0 bottom-68 w-full lg:bottom-0 lg:w-[57vw]" data-capa="midia">
        <div className="capa-luz size-full">
          <div data-capa="camera" className="absolute -inset-5 overflow-hidden after:absolute after:inset-0 after:bg-[linear-gradient(to_top,var(--color-noite)_3%,transparent_40%)] lg:after:bg-[linear-gradient(to_right,var(--color-noite),transparent_38%)]">
            {cenas.map((c, i) => (
              <div key={c.nome} data-ativa={i === cena} className="capa-cena absolute inset-0">
                <Foto imagem={c.foto} sizes="(min-width: 64rem) 57vw, 100vw" prioridade={i === 0} alt={i === 0 ? c.foto.alt : ""} className="absolute inset-0 size-full object-cover" />
                {c.video && montada && (
                  <Filme nome={c.video} descricao={c.nome} ativo={i === cena && corre} controle={false} sobreFoto className="absolute! inset-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div data-capa="texto" className="miolo relative flex h-full flex-col justify-end pb-6 lg:justify-center lg:pb-0">
        <div data-capa="profundidade">
          <h1 className="font-titulo text-[clamp(2.375rem,10.4vw,4rem)] leading-[1.02] tracking-[-0.02em] uppercase lg:text-[clamp(3.25rem,5.7vw,6.75rem)]">
            {["Um pequeno", "parênteses", "na eternidade"].map((l, i) => (
              <span key={l} className="capa-linha block overflow-clip pt-[0.14em] -mt-[0.14em]" style={{ "--i": i } as CSSProperties}>
                <span>{l}{i === 2 ? "." : " "}</span>
              </span>
            ))}
          </h1>
        </div>
        <div className="capa-surge mt-5 max-w-[24rem] lg:mt-8">
          <p className="text-marfim/85 lg:text-lg">Relógios montados, ajustados e testados um a um, no Brasil.</p>
          <Magnetico className="mt-6 lg:mt-9">
            <Botao href="#colecoes">Explorar coleções</Botao>
          </Magnetico>
        </div>

        <div className="capa-surge mt-7 flex items-center gap-5 text-sm lg:absolute lg:bottom-10 lg:left-(--margem) lg:mt-0">
          <span className="tabular-nums" aria-hidden="true">{`0${cena + 1}`}</span>
          <div className="flex gap-1.5">
            {cenas.map((c, i) => (
              <button key={c.nome} type="button" onClick={() => setCena(i)} aria-label={`Cena ${i + 1}: ${c.nome}`} aria-pressed={i === cena} className="group flex h-11 w-9 items-center lg:w-14">
                <span className="relative h-px w-full overflow-hidden bg-marfim/30 transition-colors group-hover:bg-marfim/60">
                  {i === cena && (
                    <span key={`${cena}-${corre}-${montada}`} className="absolute inset-0 origin-left bg-champanhe" style={corre && montada ? { animation: `enche ${DURACAO}ms linear` } : undefined} />
                  )}
                </span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setCorre((c) => !c)} aria-label={corre ? "Pausar apresentação" : "Retomar apresentação"} className="grid size-11 place-items-center text-marfim/75 hover:text-marfim">
            <svg viewBox="0 0 12 12" className="size-2.5" fill="currentColor" aria-hidden="true">
              {corre ? <path d="M2 1h2.6v10H2zM7.4 1H10v10H7.4z" /> : <path d="M2.5.8 11 6l-8.5 5.2z" />}
            </svg>
          </button>
          <Link href={cenas[cena].href} className="elo max-sm:hidden">{cenas[cena].nome}</Link>
        </div>
      </div>

      <a href="#essencia" aria-label="Descer para a próxima seção" className="capa-surge absolute right-(--margem) bottom-0 hidden h-28 w-11 justify-center lg:flex">
        <span className="fio-rolagem relative h-full w-px overflow-hidden bg-marfim/25" />
      </a>
    </section>
  );
}
