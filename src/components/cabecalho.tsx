"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { fotos } from "@/data/imagens";
import { linkWhatsapp, marca } from "@/data/marca";
import { IconeInicio, IconeInstagram, IconeRelogio, IconeWhatsapp } from "./icones";
import { Assinatura, Simbolo } from "./simbolo";

const itens = [
  { href: "/", texto: "Início", foto: fotos["ranger-blackout-angulo"] },
  { href: "/relogios", texto: "Relógios", foto: fotos["meridian-carro"] },
  { href: "/marca", texto: "A marca", foto: fotos["calibre-nh35"] },
  { href: "/encomendar", texto: "Como encomendar", foto: fotos["kit"] },
];

export function Cabecalho() {
  const rota = usePathname();
  const [aberto, setAberto] = useState(false);
  const [foco, setFoco] = useState(0);
  const [recuado, setRecuado] = useState(false);
  const [solido, setSolido] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const gatilho = useRef<HTMLButtonElement>(null);

  const [rotaAnterior, setRotaAnterior] = useState(rota);
  if (rota !== rotaAnterior) {
    setRotaAnterior(rota);
    setAberto(false);
  }

  useEffect(() => {
    let ultimo = window.scrollY;
    const ao = () => {
      const y = window.scrollY;
      setSolido(y > 40);
      if (Math.abs(y - ultimo) > 6) {
        setRecuado(y > ultimo && y > 300);
        ultimo = y;
      }
    };
    ao();
    window.addEventListener("scroll", ao, { passive: true });
    return () => window.removeEventListener("scroll", ao);
  }, []);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("mobius:travar", { detail: aberto }));
    document.documentElement.style.overflow = aberto ? "hidden" : "";
    if (!aberto) return;
    const alvo = gatilho.current;
    menu.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        alvo?.focus();
      }
      if (e.key !== "Tab" || !menu.current) return;
      const focaveis = [alvo!, ...menu.current.querySelectorAll<HTMLElement>("a")];
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [aberto]);

  const atual = (href: string) => (href === "/" ? rota === "/" : rota.startsWith(href));

  return (
    <>
      <header
        style={{ viewTransitionName: "cabecalho" }}
        className={`fixed inset-x-0 top-0 z-50 transition-[translate,background-color] duration-600 ease-saida ${
          recuado && !aberto ? "-translate-y-full" : ""
        } ${solido && !aberto ? "bg-noite/94" : ""}`}
      >
        <div className="miolo grid h-18 grid-cols-[1fr_auto_1fr] items-center lg:h-22">
          <div className="flex items-center gap-8">
            <button
              ref={gatilho}
              type="button"
              aria-expanded={aberto}
              aria-controls="menu"
              onClick={() => setAberto((a) => !a)}
              className="group -ml-3 flex h-11 items-center gap-3 px-3 text-[0.9375rem]"
            >
              <span className="relative block h-3 w-6" aria-hidden="true">
                <span className={`absolute inset-x-0 h-px bg-current transition-all duration-500 ease-saida ${aberto ? "top-1.5 rotate-45" : "top-0.5"}`} />
                <span className={`absolute left-0 h-px bg-current transition-all duration-500 ease-saida ${aberto ? "top-1.5 w-6 -rotate-45" : "top-2.5 w-4 group-hover:w-6"}`} />
              </span>
              <span className="max-sm:sr-only">{aberto ? "Fechar" : "Menu"}</span>
            </button>
            <nav aria-label="Principal" className="hidden gap-7 text-[0.9375rem] lg:flex">
              {itens.slice(1).map((i) => (
                <Link key={i.href} href={i.href} aria-current={atual(i.href) ? "page" : undefined} className="text-marfim/75 transition-colors hover:text-marfim aria-[current=page]:text-champanhe">
                  {i.texto}
                </Link>
              ))}
            </nav>
          </div>
          <Link href="/" aria-label="Mobius Watch Co., página inicial">
            <Assinatura className="text-[0.9375rem] lg:text-[1.0625rem]" />
          </Link>
          <div className="flex items-center justify-end gap-1 lg:gap-3">
            <a href={marca.instagram} target="_blank" rel="noopener" className="grid size-11 place-items-center transition-colors hover:text-champanhe" aria-label="Instagram da Mobius">
              <IconeInstagram />
            </a>
            <a href={linkWhatsapp()} target="_blank" rel="noopener" className="-mr-3 flex h-11 items-center gap-2.5 px-3 text-[0.9375rem] transition-colors hover:text-champanhe" aria-label="WhatsApp da Mobius">
              <IconeWhatsapp />
              <span className="max-lg:hidden">Falar com a Mobius</span>
            </a>
          </div>
        </div>
      </header>

      <div id="menu" ref={menu} data-aberto={aberto} data-lenis-prevent className="menu fixed inset-0 z-40 overflow-y-auto bg-noite">
        <div className="miolo grid min-h-full gap-10 pt-28 pb-[calc(var(--barra)+2rem)] lg:grid-cols-[1fr_min(34vw,30rem)] lg:pt-32">
          <div className="flex flex-col justify-between gap-12">
            <nav aria-label="Menu">
              <ul>
                {itens.map((i, n) => (
                  <li key={i.href} className="menu-item overflow-clip" style={{ "--i": n } as CSSProperties}>
                    <span>
                      <Link
                        href={i.href}
                        onClick={() => setAberto(false)}
                        onPointerEnter={() => setFoco(n)}
                        onFocus={() => setFoco(n)}
                        className="font-titulo block py-1.5 text-[clamp(2.25rem,6.4vw,6rem)] leading-[1.12] text-marfim/55 uppercase transition-colors duration-300 hover:text-marfim focus-visible:text-marfim aria-[current=page]:text-champanhe"
                        aria-current={atual(i.href) ? "page" : undefined}
                      >
                        {i.texto}
                      </Link>
                    </span>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-cinza">
              <a className="elo hover:text-marfim" href={marca.instagram} target="_blank" rel="noopener">{marca.arroba}</a>
              <a className="elo hover:text-marfim" href={linkWhatsapp()} target="_blank" rel="noopener">{marca.whatsappVisivel}</a>
              <a className="elo hover:text-marfim" href={`mailto:${marca.email}`}>{marca.email}</a>
            </div>
          </div>
          <div className="relative hidden overflow-hidden lg:block" aria-hidden="true">
            {aberto &&
              itens.map((i, n) => (
                <Image key={i.href} src={i.foto.src} alt="" fill loading="eager" sizes="34vw" quality={70} className={`object-cover transition-[opacity,scale] duration-900 ease-saida ${n === foco ? "opacity-100" : "scale-107 opacity-0"}`} />
              ))}
          </div>
        </div>
      </div>

      <nav
        aria-label="Atalhos"
        style={{ viewTransitionName: "barra" }}
        className="fixed inset-x-0 bottom-0 z-50 border-t border-fio bg-noite pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul className="grid h-15 grid-cols-5 text-[0.6875rem]">
          {[
            { href: "/", texto: "Início", icone: <IconeInicio /> },
            { href: "/relogios", texto: "Relógios", icone: <IconeRelogio /> },
            { href: "/marca", texto: "A marca", icone: <Simbolo className="h-5.5 w-auto p-0.5" /> },
            { href: marca.instagram, texto: "Instagram", icone: <IconeInstagram /> },
            { href: "/encomendar", texto: "Encomendar", icone: <IconeWhatsapp /> },
          ].map((i) => (
            <li key={i.texto}>
              <Link
                href={i.href}
                aria-current={i.href.startsWith("/") && atual(i.href) ? "page" : undefined}
                {...(i.href.startsWith("http") && { target: "_blank", rel: "noopener" })}
                className="flex h-full flex-col items-center justify-center gap-1 text-cinza transition-[color,scale] active:scale-94 aria-[current=page]:text-champanhe"
              >
                {i.icone}
                {i.texto}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
