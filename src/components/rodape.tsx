import Link from "next/link";
import { colecoes } from "@/data/relogios";
import { linkWhatsapp, marca } from "@/data/marca";
import { Simbolo } from "./simbolo";

const coluna = "flex flex-col items-start gap-2.5 text-marfim/75 [&_a]:transition-colors [&_a:hover]:text-champanhe";

export function Rodape() {
  return (
    <footer className="miolo overflow-clip border-t border-fio pt-16 lg:pt-24">
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.2fr]">
        <div className="max-w-sm">
          <p className="titulo-m">{marca.frase}</p>
          <p className="mt-5 text-cinza">Relógios montados, ajustados, testados e gravados um a um, no Brasil.</p>
        </div>
        <nav aria-label="Coleções" className={coluna}>
          <h2 className="font-titulo mb-1.5 text-xl text-marfim">Coleções</h2>
          {colecoes.map((c) => (
            <Link key={c.id} href={`/relogios?colecao=${c.id}`}>{c.nome}</Link>
          ))}
        </nav>
        <nav aria-label="Páginas" className={coluna}>
          <h2 className="font-titulo mb-1.5 text-xl text-marfim">Mobius</h2>
          <Link href="/relogios">Todos os relógios</Link>
          <Link href="/marca">A marca</Link>
          <Link href="/encomendar">Como encomendar</Link>
          <a href={marca.catalogo} target="_blank" rel="noopener">Catálogo em PDF</a>
        </nav>
        <div className={coluna}>
          <h2 className="font-titulo mb-1.5 text-xl text-marfim">Contato</h2>
          <a href={linkWhatsapp()} target="_blank" rel="noopener">WhatsApp {marca.whatsappVisivel}</a>
          <a href={`mailto:${marca.email}`}>{marca.email}</a>
          <a href={marca.instagram} target="_blank" rel="noopener">Instagram {marca.arroba}</a>
        </div>
      </div>
      <div className="mt-20 mb-[2.5vw] flex items-end gap-[3vw]" aria-hidden="true">
        <Simbolo className="h-[13.4vw] w-auto shrink-0 text-champanhe" />
        <span className="font-titulo -mb-[0.13em] text-[17.6vw] leading-[0.8] tracking-[-0.02em]">MOBIUS</span>
      </div>
      <p className="border-t border-fio py-6 text-sm text-cinza">
        © {new Date().getFullYear()} Mobius Watch Co. Preços e fichas do catálogo de novembro de 2026, sujeitos a confirmação no atendimento.
      </p>
    </footer>
  );
}
