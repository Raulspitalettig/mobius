"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { ViewTransition } from "react";
import { colecoes, relogios } from "@/data/relogios";
import type { Relogio } from "@/data/tipos";
import { Cartao } from "./cartao";

const filtros = {
  colecao: { rotulo: "Coleção", opcoes: colecoes.map((c) => [c.id, c.nome] as const), valor: (r: Relogio) => r.colecao as string },
  mostrador: { rotulo: "Mostrador", opcoes: (["Preto", "Azul", "Verde", "Claro"] as const).map((m) => [m.toLowerCase(), m] as const), valor: (r: Relogio) => r.mostrador.toLowerCase() },
  movimento: { rotulo: "Movimento", opcoes: [["automatico", "Automático"], ["gmt", "Automático GMT"], ["meca-quartzo", "Meca-quartzo"]] as const, valor: (r: Relogio) => ({ "Automático": "automatico", "Automático GMT": "gmt", "Meca-quartzo": "meca-quartzo" })[r.movimento] },
};
type Chave = keyof typeof filtros;
const chaves = Object.keys(filtros) as Chave[];

const ordens = {
  destaque: ["Destaques", () => 0],
  menor: ["Menor preço", (a: Relogio, b: Relogio) => a.preco - b.preco],
  maior: ["Maior preço", (a: Relogio, b: Relogio) => b.preco - a.preco],
  caixa: ["Menor caixa", (a: Relogio, b: Relogio) => a.diametro - b.diametro],
} as const;

export function Catalogo() {
  const params = useSearchParams();
  const rota = usePathname();

  // Os filtros rodam no navegador: trocar só o endereço evita uma ida ao servidor.
  const irPara = (busca: string) => window.history.replaceState(null, "", busca ? `${rota}?${busca}` : rota);

  const mudar = (chave: string, valor: string) => {
    const novo = new URLSearchParams(params);
    if (!valor || novo.get(chave) === valor) novo.delete(chave);
    else novo.set(chave, valor);
    irPara(novo.toString());
  };

  const ordem = (params.get("ordem") ?? "destaque") as keyof typeof ordens;
  const lista = relogios
    .filter((r) => chaves.every((c) => !params.get(c) || filtros[c].valor(r) === params.get(c)))
    .toSorted((ordens[ordem] ?? ordens.destaque)[1]);
  const colecao = colecoes.find((c) => c.id === params.get("colecao"));
  const seletor = "h-12 w-full cursor-pointer appearance-none bg-painel-2 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2010%206%22%20fill=%22none%22%20stroke=%22%23ccbfae%22%3E%3Cpath%20d=%22m1%201%204%204%204-4%22/%3E%3C/svg%3E')] bg-[length:0.625rem] bg-[position:right_1rem_center] bg-no-repeat pr-9 pl-4 text-base";

  return (
    <>
      <div className="mb-10 grid gap-x-10 gap-y-6 lg:mb-14 lg:grid-cols-[1fr_auto] lg:items-end">
        <div role="group" aria-label="Coleção" className="sem-barra -mx-(--margem) flex gap-7 overflow-x-auto px-(--margem) lg:mx-0 lg:px-0">
          <button type="button" aria-pressed={!colecao} onClick={() => mudar("colecao", "")} className="aba">Todos</button>
          {colecoes.map((c) => (
            <button key={c.id} type="button" aria-pressed={colecao?.id === c.id} onClick={() => mudar("colecao", c.id)} className="aba">{c.nome}</button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {(["mostrador", "movimento"] as const).map((c) => (
            <label key={c}>
              <span className="sr-only">{filtros[c].rotulo}</span>
              <select className={seletor} value={params.get(c) ?? ""} onChange={(e) => mudar(c, e.target.value)}>
                <option value="">{filtros[c].rotulo}</option>
                {filtros[c].opcoes.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
              </select>
            </label>
          ))}
          <label className="max-sm:col-span-2">
            <span className="sr-only">Ordenar</span>
            <select className={seletor} value={ordem} onChange={(e) => mudar("ordem", e.target.value === "destaque" ? "" : e.target.value)}>
              {Object.entries(ordens).map(([v, [t]]) => <option key={v} value={v}>{t}</option>)}
            </select>
          </label>
        </div>
      </div>

      <p className="mb-5 text-cinza" aria-live="polite">
        {lista.length === 1 ? "1 relógio" : `${lista.length} relógios`}
        {colecao && <span className="max-md:hidden">. {colecao.resumo}</span>}
      </p>

      {lista.length ? (
        <ul className="grid grid-cols-2 gap-1.5 md:grid-cols-3 lg:gap-3 xl:grid-cols-4">
          {lista.map((r, i) => (
            <ViewTransition key={r.slug}>
              <li><Cartao relogio={r} prioridade={i < 2} /></li>
            </ViewTransition>
          ))}
        </ul>
      ) : (
        <div className="bg-painel px-6 py-20 text-center">
          <p className="titulo-m">Nenhum relógio com essa combinação.</p>
          <button type="button" onClick={() => irPara("")} className="elo mt-5 text-champanhe">Limpar filtros</button>
        </div>
      )}
    </>
  );
}
