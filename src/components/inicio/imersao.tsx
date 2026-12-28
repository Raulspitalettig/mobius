"use client";

import Image from "next/image";
import { useRef } from "react";
import { useCena } from "@/animacoes/use-cena";
import { Botao } from "@/components/base/botao";
import { fotos } from "@/data/imagens";

const QUADROS = 88;
const VIZINHOS = 4;
const CORTE = 60; // primeiro quadro do close lateral

const passos = [
  { titulo: "Ranger Blackout", texto: "O Ranger em aço PVD preto. A mesma identidade, com mais presença." },
  { titulo: "39 mm", texto: "Doze milímetros de altura e 48,5 mm de ponta a ponta. Assenta no pulso sem sobrar." },
  { titulo: "Vidro safira", texto: "A luz atravessa o vidro e acende o trançado do mostrador." },
  { titulo: "200 metros", texto: "É a resistência à água da ficha técnica. A mesma dos outros Ranger e do Aquamaster." },
  { titulo: "Calibre NH35A", texto: "24 rubis, 21.600 vibrações por hora e 41 horas de reserva de marcha. Corda automática e manual." },
];

/** O filme oficial do Ranger Blackout vira câmera: cada pixel de rolagem avança um pouco a cena. */
export function Imersao() {
  const raiz = useRef<HTMLElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);

  useCena(raiz, (gsap, el) => {
    const canvas = tela.current!;
    const ctx = canvas.getContext("2d")!;
    const arquivos: Blob[] = [];
    const prontos = new Map<number, ImageBitmap>();
    const abrindo = new Set<number>();
    const cancelar = new AbortController();
    let desenhado = -1;
    const estado = { q: 0 };

    // Os quadros são abertos fora da linha principal, e só os vizinhos do atual ficam na memória.
    const perto = (k: number) => Math.abs(k - estado.q) <= VIZINHOS;
    const preparar = (n: number) => {
      prontos.forEach((b, k) => {
        if (perto(k)) return;
        b.close();
        prontos.delete(k);
      });
      for (let k = Math.max(0, n - VIZINHOS); k <= Math.min(QUADROS - 1, n + VIZINHOS); k++) {
        if (!arquivos[k] || prontos.has(k) || abrindo.has(k)) continue;
        abrindo.add(k);
        createImageBitmap(arquivos[k])
          .then((b) => {
            if (cancelar.signal.aborted || !perto(k)) return b.close();
            prontos.set(k, b);
            desenhar();
          })
          .catch(() => {})
          .finally(() => abrindo.delete(k));
      }
    };
    const desenhar = () => {
      const n = Math.round(estado.q);
      preparar(n);
      const melhor = [...prontos.keys()].sort((a, b) => Math.abs(a - n) - Math.abs(b - n))[0];
      if (melhor === undefined || melhor === desenhado) return;
      desenhado = melhor;
      ctx.drawImage(prontos.get(melhor)!, 0, 0, canvas.width, canvas.height);
    };
    // Primeiro um quadro a cada quatro, depois o resto: já dá para rolar enquanto carrega.
    const ordem = [...Array(QUADROS).keys()].sort((a, b) => (a % 4 ? 1 : 0) - (b % 4 ? 1 : 0) || a - b);
    ordem.forEach((n) => {
      fetch(`/sequencia/${String(n).padStart(3, "0")}.webp`, { signal: cancelar.signal, priority: "low" })
        .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
        .then((arquivo) => {
          arquivos[n] = arquivo;
          if (perto(n)) desenhar();
        })
        .catch(() => {});
    });

    const textos = gsap.utils.toArray<HTMLElement>("[data-passo]");
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.5 },
    });
    tl.to(estado, { q: CORTE - 1, duration: 3, onUpdate: desenhar }, 0)
      .to(estado, { q: QUADROS - 1, duration: 1, onUpdate: desenhar }, 3)
      .fromTo("[data-calibre]", { clipPath: "circle(0% at 50% 48%)" }, { clipPath: "circle(75% at 50% 48%)", duration: 0.6, ease: "power2.inOut" }, 4)
      .fromTo("[data-calibre] img", { rotate: -24, scale: 1.8 }, { rotate: 0, scale: 1, duration: 1.1, ease: "power1.out" }, 4);
    textos.forEach((t, i) => {
      if (i) tl.fromTo(t, { autoAlpha: 0, y: 44 }, { autoAlpha: 1, y: 0, duration: 0.24, ease: "power2.out" }, i * 1 + 0.06);
      if (i < textos.length - 1) tl.to(t, { autoAlpha: 0, y: -44, duration: 0.2, ease: "power2.in" }, i + 0.82);
    });
    tl.to({}, { duration: 0.1 }, 5);
    tl.fromTo("[data-andamento]", { scaleX: 0 }, { scaleX: 1, duration: 5.1 }, 0);

    return () => {
      cancelar.abort();
      prontos.forEach((b) => b.close());
    };
  });

  return (
    <section ref={raiz} aria-label="Ranger Blackout em detalhe" className="relative h-[520svh] bg-noite motion-reduce:h-auto">
      <div className="sticky top-0 h-svh overflow-hidden motion-reduce:static motion-reduce:h-auto">
        <div className="absolute inset-x-0 top-0 mx-auto h-[82%] max-w-full motion-reduce:relative motion-reduce:h-[70svh] lg:h-full lg:motion-reduce:h-[80svh] lg:w-[min(58rem,94svh)] after:absolute after:inset-0 after:bg-[linear-gradient(to_bottom,transparent_70%,var(--color-noite))] lg:after:bg-[linear-gradient(to_right,var(--color-noite),transparent_24%,transparent_76%,var(--color-noite))]">
          <canvas ref={tela} width={720} height={1280} className="absolute inset-0 size-full bg-[url(/sequencia/000.webp)] bg-cover bg-center object-cover" role="img" aria-label="O Ranger Blackout se aproxima da câmera até o close do mostrador" />
          <div data-calibre className="absolute inset-0 grid overflow-hidden place-items-center bg-noite [clip-path:circle(0%_at_50%_48%)]">
            <Image src={fotos["calibre-nh35"].src} width={1440} height={1800} alt={fotos["calibre-nh35"].alt} sizes="(min-width: 64rem) 58rem, 100vw" quality={82} className="size-full object-cover" />
          </div>
        </div>

        <div className="miolo relative grid h-full items-end pb-[calc(var(--barra)+2.5rem)] motion-reduce:h-auto motion-reduce:gap-8 motion-reduce:py-12 lg:items-center lg:pb-0">
          {passos.map((p, i) => (
            <div
              key={p.titulo}
              data-passo
              className={`col-start-1 row-start-1 motion-reduce:visible! motion-reduce:row-start-auto motion-reduce:opacity-100! lg:w-[min(25vw,23rem)] ${i % 2 ? "lg:justify-self-end" : ""} ${i ? "invisible opacity-0" : ""}`}
            >
              <h2 className="font-titulo text-[clamp(2.25rem,4.3vw,4.5rem)] leading-[1.02]">{p.titulo}</h2>
              <p className="mt-3 max-w-[34ch] text-marfim/85 lg:mt-5 lg:text-lg">{p.texto}</p>
              {i === passos.length - 1 && <Botao href="/relogios/ranger-blackout" className="mt-6 lg:mt-8">Ver o Ranger Blackout</Botao>}
            </div>
          ))}
        </div>
        <div className="absolute inset-x-(--margem) bottom-[calc(var(--barra)+1rem)] h-px bg-marfim/20 motion-reduce:hidden lg:bottom-8">
          <div data-andamento className="h-full origin-left scale-x-0 bg-champanhe" />
        </div>
      </div>
    </section>
  );
}
