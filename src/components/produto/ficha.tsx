"use client";

import { useId, useState, type KeyboardEvent } from "react";

export function Ficha({ specs, historia }: { specs: [string, string][]; historia: string[] }) {
  const id = useId();
  const [aba, setAba] = useState(0);
  const abas = ["Especificações", "História"];

  const tecla = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const outra = 1 - aba;
    setAba(outra);
    document.getElementById(`${id}-t${outra}`)?.focus();
  };

  return (
    <div className="mt-12">
      <div role="tablist" aria-label="Sobre o relógio" className="flex gap-7" onKeyDown={tecla}>
        {abas.map((a, i) => (
          <button key={a} id={`${id}-t${i}`} type="button" role="tab" aria-selected={aba === i} aria-controls={`${id}-p${i}`} tabIndex={aba === i ? 0 : -1} onClick={() => setAba(i)} className="aba">
            {a}
          </button>
        ))}
      </div>
      <div id={`${id}-p0`} role="tabpanel" aria-labelledby={`${id}-t0`} hidden={aba !== 0} className="mt-3">
        <dl className="troca">
          {specs.map(([k, v], i) => (
            <div key={k} style={{ "--i": i } as React.CSSProperties} className="flex justify-between gap-6 border-b border-fio py-3">
              <dt className="text-cinza">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div id={`${id}-p1`} role="tabpanel" aria-labelledby={`${id}-t1`} hidden={aba !== 1} className="mt-6">
        <div className="troca space-y-4 text-marfim/85">{historia.map((h) => <p key={h}>{h}</p>)}</div>
      </div>
    </div>
  );
}
