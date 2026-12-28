"use client";

import { useEffect, useState } from "react";

const cidades = [
  ["America/Sao_Paulo", "São Paulo"],
  ["America/Manaus", "Manaus"],
  ["America/New_York", "Nova York"],
  ["Europe/Lisbon", "Lisboa"],
  ["Europe/Paris", "Paris"],
  ["Asia/Dubai", "Dubai"],
  ["Asia/Tokyo", "Tóquio"],
  ["Australia/Sydney", "Sydney"],
] as const;

const hora = (d: Date, timeZone?: string) => d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone });

/** Mostra, com a hora real, como se lê o ponteiro de 24 horas de um GMT. */
export function DoisFusos() {
  const [agora, setAgora] = useState<Date | null>(null);
  const [fuso, setFuso] = useState<string>("Asia/Tokyo");

  useEffect(() => {
    const primeiro = requestAnimationFrame(() => setAgora(new Date()));
    const t = setInterval(() => setAgora(new Date()), 1000);
    return () => {
      cancelAnimationFrame(primeiro);
      clearInterval(t);
    };
  }, []);

  const [hl, ml] = agora ? [agora.getHours(), agora.getMinutes() + agora.getSeconds() / 60] : [10, 10];
  const [hf, mf] = agora ? hora(agora, fuso).split(":").map(Number) : [22, 10];
  const angulo24 = (hf + mf / 60) * 15;
  const cidade = cidades.find(([z]) => z === fuso)![1];

  return (
    <section className="miolo grid items-center gap-x-6 gap-y-12 py-(--secao) lg:grid-cols-12">
      <svg viewBox="-210 -210 420 420" className="mx-auto w-full max-w-136 lg:col-span-6" role="img" aria-label={`Diagrama de leitura: ${agora ? hora(agora) : ""} no seu horário e ${hora(agora ?? new Date(0), fuso)} em ${cidade}`}>
        <path d="M-205 0A205 205 0 0 1 205 0L156 0A156 156 0 0 0-156 0Z" fill="#1c2742" />
        <path d="M205 0A205 205 0 0 1-205 0L-156 0A156 156 0 0 0 156 0Z" fill="#5f1f26" />
        <circle r="154" fill="var(--color-painel)" />
        {[...Array(24).keys()].map((h) => (
          <g key={h} transform={`rotate(${h * 15})`} fill="var(--color-marfim)">
            {h % 2 ? <circle cy="-180" r="2.6" /> : h === 0 ? <path d="M0-168-13-192h26z" /> : <text y="-173" textAnchor="middle" fontSize="22" fontFamily="var(--font-texto)">{h}</text>}
          </g>
        ))}
        {[...Array(12).keys()].map((h) => (
          <rect key={h} x="-3" y="-144" width="6" height={h % 3 ? 14 : 26} fill="var(--color-marfim)" transform={`rotate(${h * 30})`} />
        ))}
        <g className="transition-transform duration-1000 ease-saida" style={{ transform: `rotate(${angulo24}deg)` }}>
          <path d="M-1.5 24V-122h3V24z" fill="var(--color-champanhe)" />
          <path d="M0-152-13-122h26z" fill="var(--color-champanhe)" />
        </g>
        <path d="M-5 18-4-78 0-90 4-78 5 18z" fill="var(--color-marfim)" transform={`rotate(${(hl % 12) * 30 + ml / 2})`} />
        <path d="M-4 22-3-122 0-134 3-122 4 22z" fill="var(--color-marfim)" transform={`rotate(${ml * 6})`} />
        <circle r="8" fill="var(--color-marfim)" />
      </svg>
      <div className="lg:col-span-5 lg:col-start-8">
        <h2 className="titulo-g">Que horas são lá?</h2>
        <p className="mt-6 max-w-md text-cinza">
          É para isso que serve um GMT. Os ponteiros claros marcam a sua hora. O ponteiro champanhe dá uma volta por dia e aponta, no anel de 24 horas, a hora do outro lugar.
        </p>
        <dl className="mt-9 grid grid-cols-2 gap-6">
          <div>
            <dt className="text-cinza">Aqui</dt>
            <dd className="font-titulo text-[clamp(2.5rem,5vw,4.5rem)] leading-tight tabular-nums" suppressHydrationWarning>{agora ? hora(agora) : "--:--"}</dd>
          </div>
          <div>
            <dt className="text-champanhe">{cidade}</dt>
            <dd className="font-titulo text-[clamp(2.5rem,5vw,4.5rem)] leading-tight text-champanhe tabular-nums">{agora ? hora(agora, fuso) : "--:--"}</dd>
          </div>
        </dl>
        <div className="mt-7 grid grid-cols-4 justify-items-start gap-x-4" role="group" aria-label="Escolher cidade">
          {cidades.map(([z, n]) => (
            <button key={z} type="button" aria-pressed={z === fuso} onClick={() => setFuso(z)} className="aba">{n}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
