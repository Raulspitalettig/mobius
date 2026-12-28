"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/** Puxa o conteúdo de leve na direção do cursor. Só reage a mouse. */
export function Magnetico({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function mover(e: PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.16}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
  }

  return (
    <div
      ref={ref}
      onPointerMove={mover}
      onPointerLeave={() => ref.current && (ref.current.style.transform = "")}
      className={`inline-block transition-transform duration-500 ease-saida ${className}`}
    >
      {children}
    </div>
  );
}
