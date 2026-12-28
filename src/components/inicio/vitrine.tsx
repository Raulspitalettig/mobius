"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Botao, Seta } from "@/components/base/botao";
import { Foto } from "@/components/base/foto";
import { linkWhatsapp, milimetros, reais } from "@/data/marca";
import { colecoes, relogios, rotuloSituacao } from "@/data/relogios";

const limitar = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ultimo = relogios.length - 1;

/** Carrossel com arraste, inércia e encaixe. A posição vive em ref; o React só sabe quem está no centro. */
export function Vitrine() {
  const palco = useRef<HTMLDivElement>(null);
  const itens = useRef<(HTMLLIElement | null)[]>([]);
  const pos = useRef(2);
  const alvo = useRef(2);
  const quadro = useRef(0);
  const [centro, setCentro] = useState(2);
  const [angulo, setAngulo] = useState(0);
  const atual = relogios[centro];

  const desenhar = useCallback(() => {
    const largura = palco.current?.clientWidth ?? 1200;
    const passo = largura < 768 ? largura * 0.62 : Math.min(largura * 0.27, 460);
    itens.current.forEach((el, i) => {
      if (!el) return;
      const d = i - pos.current;
      const a = Math.abs(d);
      const visivel = a < 3.4;
      el.style.visibility = visivel ? "visible" : "hidden";
      if (!visivel) return;
      const recuo = Math.min(a, 1);
      el.style.transform = `translate3d(${d * passo + Math.sign(d) * recuo * passo * 0.12}px, 0, 0) scale(${1 - recuo * 0.4 - Math.max(0, a - 1) * 0.06}) rotateY(${limitar(d, -1, 1) * -16}deg)`;
      el.style.opacity = String(limitar(1 - recuo * 0.62 - Math.max(0, a - 1) * 0.16, 0, 1));
      el.style.zIndex = String(20 - Math.round(a * 4));
    });
  }, []);

  const animar = useCallback(() => {
    cancelAnimationFrame(quadro.current);
    const suave = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.105;
    const passo = () => {
      const falta = alvo.current - pos.current;
      pos.current = Math.abs(falta) < 0.0008 ? alvo.current : pos.current + falta * suave;
      desenhar();
      if (pos.current !== alvo.current) quadro.current = requestAnimationFrame(passo);
    };
    quadro.current = requestAnimationFrame(passo);
  }, [desenhar]);

  const ir = useCallback(
    (i: number) => {
      const n = limitar(i, 0, ultimo);
      alvo.current = n;
      setCentro(n);
      setAngulo(0);
      animar();
    },
    [animar],
  );

  useEffect(() => {
    desenhar();
    const ro = new ResizeObserver(desenhar);
    if (palco.current) ro.observe(palco.current);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(quadro.current);
    };
  }, [desenhar]);

  useEffect(() => {
    const el = palco.current;
    if (!el) return;
    let inicio = 0, base = 0, ultimoX = 0, ultimoT = 0, vel = 0, andou = false, id = -1;
    const unidade = () => (el.clientWidth < 768 ? el.clientWidth * 0.62 : Math.min(el.clientWidth * 0.27, 460));

    const desce = (e: PointerEvent) => {
      if (e.button !== 0 || (e.target as HTMLElement).closest("[data-sem-arraste]")) return;
      id = e.pointerId;
      inicio = ultimoX = e.clientX;
      ultimoT = e.timeStamp;
      base = pos.current;
      vel = 0;
      andou = false;
      cancelAnimationFrame(quadro.current);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - inicio;
      if (!andou && Math.abs(dx) < 6) return;
      if (!andou) {
        andou = true;
        el.setPointerCapture(id);
        el.dataset.arrastando = "";
      }
      const dt = Math.max(1, e.timeStamp - ultimoT);
      vel = vel * 0.7 + ((e.clientX - ultimoX) / dt) * 0.3;
      ultimoX = e.clientX;
      ultimoT = e.timeStamp;
      let p = base - dx / unidade();
      if (p < 0) p *= 0.3;
      if (p > ultimo) p = ultimo + (p - ultimo) * 0.3;
      pos.current = p;
      desenhar();
    };
    const solta = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      id = -1;
      delete el.dataset.arrastando;
      if (andou) ir(Math.round(pos.current - (vel * 190) / unidade()));
      else animar();
    };
    // Um arraste não pode virar clique no link do relógio.
    const clique = (e: MouseEvent) => {
      if (!andou) return;
      e.preventDefault();
      e.stopPropagation();
      andou = false;
    };
    el.addEventListener("pointerdown", desce);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", solta);
    el.addEventListener("pointercancel", solta);
    el.addEventListener("click", clique, true);
    return () => {
      el.removeEventListener("pointerdown", desce);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", solta);
      el.removeEventListener("pointercancel", solta);
      el.removeEventListener("click", clique, true);
    };
  }, [animar, desenhar, ir]);

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Vitrine de relógios"
      className="relative overflow-hidden transition-[background-color] duration-1000"
      style={{ backgroundColor: atual.tom }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") ir(centro + 1);
        if (e.key === "ArrowLeft") ir(centro - 1);
      }}
    >
      <div className="miolo relative z-30 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 pt-16 lg:pt-20">
        <h2 className="titulo-m">Escolha pelo olhar</h2>
        <div className="sem-barra -mx-(--margem) flex gap-6 overflow-x-auto px-(--margem) lg:mx-0 lg:gap-8 lg:px-0">
          {colecoes.map((c) => (
            <button key={c.id} type="button" aria-pressed={atual.colecao === c.id} onClick={() => ir(relogios.findIndex((r) => r.colecao === c.id))} className="h-11 shrink-0 text-marfim/60 underline-offset-8 transition-colors hover:text-marfim aria-pressed:text-marfim aria-pressed:underline aria-pressed:decoration-champanhe">
              {c.nome}
            </button>
          ))}
        </div>
      </div>

      <div ref={palco} className="relative h-[clamp(25rem,62svh,41rem)] cursor-grab touch-pan-y select-none [perspective:1400px] data-arrastando:cursor-grabbing">
        <p key={atual.nome} aria-hidden="true" style={{ "--t": `min(20vw, ${134 / atual.nome.replace(" GMT", "").length}vw)` } as CSSProperties} className="font-titulo pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[length:var(--t)] leading-none whitespace-nowrap text-marfim/[.075] uppercase [animation:surge_1s_var(--ease-saida)]">
          {atual.nome.replace(" GMT", "")}
        </p>
        <ul className="absolute inset-0">
          {relogios.map((r, i) => {
            const perto = Math.abs(i - centro) < 4;
            const emFoco = i === centro;
            return (
              <li key={r.slug} ref={(el) => { itens.current[i] = el; }} aria-hidden={!emFoco} className="absolute inset-0 m-auto flex w-[min(74vw,30rem)] items-center justify-center will-change-transform">
                <Link
                  href={`/relogios/${r.slug}`}
                  tabIndex={emFoco ? 0 : -1}
                  draggable={false}
                  onClick={(e) => {
                    if (!emFoco) {
                      e.preventDefault();
                      ir(i);
                    }
                  }}
                  aria-label={`${r.nome} ${r.variante}`}
                  className="group relative flex h-full items-center justify-center py-6"
                >
                  {perto && (r.recorte ? (
                    <Foto imagem={r.recorte} alt="" sizes="(min-width: 48rem) 22rem, 60vw" className={`h-full w-auto max-w-none object-contain transition-[opacity,scale] duration-700 ease-saida ${emFoco ? "group-hover:scale-[1.035]" : ""} ${emFoco && angulo ? "opacity-0" : ""}`} />
                  ) : (
                    <Foto imagem={r.cena!} alt="" sizes="(min-width: 48rem) 34rem, 90vw" className={`h-[88%] w-auto max-w-none object-contain mix-blend-lighten transition-[opacity,scale] duration-700 ease-saida [mask-image:radial-gradient(closest-side,#000_55%,transparent)] ${emFoco ? "group-hover:scale-[1.035]" : ""} ${emFoco && angulo ? "opacity-0" : ""}`} />
                  ))}
                  {emFoco && r.fotos.map((f, n) => (
                    <span key={f.src} className={`absolute inset-y-8 left-1/2 aspect-[4/5] -translate-x-1/2 overflow-hidden transition-[opacity,clip-path] duration-800 ease-saida ${angulo === n + 1 ? "opacity-100 [clip-path:inset(0)]" : "opacity-0 [clip-path:inset(12%)]"}`}>
                      {angulo > 0 && <Foto imagem={f} sizes="30rem" className="size-full object-cover" />}
                    </span>
                  ))}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="miolo relative z-30 grid gap-x-10 gap-y-7 pb-16 lg:grid-cols-[1fr_auto_1fr] lg:items-end lg:pb-20">
        <div key={atual.slug} className="troca min-h-37" aria-live="polite">
          <p className="titulo-m">{atual.nome} <span className="text-champanhe">{atual.variante}</span></p>
          <p className="mt-2 text-marfim/80" style={{ "--i": 1 } as CSSProperties}>
            {milimetros(atual.diametro)}, {atual.movimento}
          </p>
          <p className="mt-3 text-xl" style={{ "--i": 2 } as CSSProperties}>
            {reais(atual.preco)}
            {atual.situacao !== "catalogo" && <span className="ml-3 text-base text-champanhe">{rotuloSituacao[atual.situacao]}</span>}
          </p>
        </div>

        <div className="flex items-center justify-between gap-6 lg:flex-col lg:justify-end">
          {atual.fotos.length > 0 ? (
            <div className="flex gap-2" role="group" aria-label="Outros ângulos">
              {[atual.recorte ?? atual.cena!, ...atual.fotos].map((f, n) => (
                <button key={f.src} type="button" onClick={() => setAngulo(n)} aria-pressed={angulo === n} aria-label={n ? `Ver foto: ${f.alt}` : "Ver o relógio de frente"} className="relative size-13 overflow-hidden bg-noite/50 opacity-60 outline-offset-2 transition-opacity hover:opacity-100 aria-pressed:opacity-100 aria-pressed:outline aria-pressed:outline-champanhe">
                  <Foto imagem={f} alt="" sizes="52px" className={`size-full ${n === 0 && atual.recorte ? "object-contain p-1" : "object-cover"}`} />
                </button>
              ))}
            </div>
          ) : <span />}
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Relógio anterior" disabled={centro === 0} onClick={() => ir(centro - 1)} className="grid h-11 w-14 place-items-center transition-opacity disabled:opacity-25"><Seta className="rotate-180" /></button>
            <span className="min-w-14 text-center text-sm tabular-nums">{centro + 1} de {relogios.length}</span>
            <button type="button" aria-label="Próximo relógio" disabled={centro === ultimo} onClick={() => ir(centro + 1)} className="grid h-11 w-14 place-items-center transition-opacity disabled:opacity-25"><Seta /></button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Botao href={`/relogios/${atual.slug}`} className="max-sm:w-full">Ver detalhes</Botao>
          <Botao tipo="cheio" className="max-sm:w-full" href={linkWhatsapp(`Olá! Tenho interesse no ${atual.nome} ${atual.variante}. Pode me passar mais informações?`)}>Consultar</Botao>
        </div>
      </div>
    </section>
  );
}
