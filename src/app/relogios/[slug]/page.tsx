import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Botao, Seta } from "@/components/base/botao";
import { Pagina } from "@/components/base/pagina";
import { Titulo } from "@/components/base/titulo";
import { Cartao } from "@/components/produto/cartao";
import { DoisFusos } from "@/components/produto/dois-fusos";
import { Ficha } from "@/components/produto/ficha";
import { Galeria } from "@/components/produto/galeria";
import { IconeWhatsapp } from "@/components/icones";
import { linkWhatsapp, marca, reais, siteUrl } from "@/data/marca";
import { colecaoPorId, imagemDe, relogioPorSlug, relogios, rotuloSituacao } from "@/data/relogios";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => relogios.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = relogioPorSlug((await params).slug);
  if (!r) return {};
  const imagem = r.fotos[0] ?? imagemDe(r);
  return {
    title: `${r.nome} ${r.variante}`,
    description: r.texto,
    openGraph: { title: `${r.nome} ${r.variante}`, description: r.texto, images: [{ url: imagem.src, width: imagem.w, height: imagem.h, alt: imagem.alt }] },
  };
}

export default async function PaginaRelogio({ params }: Props) {
  const r = relogioPorSlug((await params).slug);
  if (!r) notFound();
  const colecao = colecaoPorId[r.colecao];
  const nome = `${r.nome} ${r.variante}`;
  const irmaos = [...relogios.filter((o) => o.colecao === r.colecao && o !== r), ...relogios.filter((o) => o.colecao !== r.colecao)].slice(0, 4);

  // Sem `offers`: preço muda por atendimento e o site não vende online.
  const dados = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Mobius ${nome}`,
    description: r.texto,
    image: [imagemDe(r), ...r.fotos].map((f) => siteUrl + f.src),
    brand: { "@type": "Brand", name: marca.nome },
    ...(r.referencia && { mpn: r.referencia }),
  };

  return (
    <Pagina>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
      <div className="grid pt-18 lg:grid-cols-[58fr_42fr] lg:pt-22">
        <Galeria relogio={r} />
        <div className="px-(--margem) pt-9 pb-16 lg:pt-12">
          <div className="lg:sticky lg:top-28">
            <Link href={`/relogios?colecao=${r.colecao}`} className="group inline-flex h-11 items-center gap-3 text-cinza transition-colors hover:text-marfim">
              <Seta className="rotate-180 transition-transform duration-500 ease-saida group-hover:-translate-x-1" />
              Coleção {colecao.nome}
            </Link>
            <h1 className="mt-4 text-[clamp(2.5rem,4.4vw,4.25rem)]">
              {r.nome} <span className="block text-champanhe">{r.variante}</span>
            </h1>
            <p className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <span className="text-2xl">{reais(r.preco)}</span>
              <span className={r.situacao === "catalogo" ? "text-cinza" : "text-champanhe"}>{rotuloSituacao[r.situacao]}</span>
              {r.referencia && <span className="text-cinza">Ref. {r.referencia}</span>}
            </p>
            <p className="mt-6 max-w-lg text-marfim/85">{r.texto}</p>
            <div className="mt-8 grid gap-2.5 sm:max-w-lg">
              <Botao tipo="cheio" href={linkWhatsapp(`Olá! Gostaria de consultar a disponibilidade do Mobius ${nome}${r.referencia ? ` (${r.referencia})` : ""}.`)}>
                <span className="inline-flex items-center gap-3"><IconeWhatsapp className="size-5" /> Consultar disponibilidade</span>
              </Botao>
              <Botao href={r.post ?? marca.instagram}>{r.post ? "Ver publicação no Instagram" : "Ver no Instagram da Mobius"}</Botao>
            </div>
            <p className="mt-4 max-w-lg text-sm text-cinza">
              Preço {r.situacao === "pre-venda" ? "anunciado no Instagram da marca" : "do catálogo de novembro de 2026"}, a confirmar no atendimento. Sem estoque, a encomenda leva {marca.prazoEncomenda}.
            </p>
            <Ficha
              specs={r.specs ?? colecao.specs}
              historia={[colecao.resumo, "Todos os modelos Mobius são montados, ajustados, testados e gravados individualmente por Henrique Seijy, criador da marca."]}
            />
          </div>
        </div>
      </div>

      {r.colecao === "meridian" && <DoisFusos />}

      <section className="miolo pt-16 pb-(--secao)">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Titulo linhas={["Veja também"]} className="titulo-m" />
          <Link href="/relogios" className="elo">Todos os relógios</Link>
        </div>
        <ul className="grid grid-cols-2 gap-1.5 lg:grid-cols-4 lg:gap-3">
          {irmaos.map((o) => <li key={o.slug}><Cartao relogio={o} /></li>)}
        </ul>
      </section>
    </Pagina>
  );
}
