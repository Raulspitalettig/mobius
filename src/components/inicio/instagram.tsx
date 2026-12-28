import { Botao } from "@/components/base/botao";
import { Filme } from "@/components/base/filme";
import { Foto } from "@/components/base/foto";
import { Titulo } from "@/components/base/titulo";
import { publicacoes } from "@/data/instagram";
import { marca } from "@/data/marca";
import { IconeInstagram } from "@/components/icones";

const areas = ["a", "b", "c", "d", "e", "f", "g", "h"];

export function Instagram() {
  return (
    <section id="instagram" className="miolo py-(--secao)">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
        <Titulo linhas={["A bancada", "ao vivo"]} />
        <div data-r="sobe" className="max-w-sm">
          <p className="mb-6 text-cinza">
            É no {marca.arroba} que os modelos novos aparecem primeiro, muitas vezes ainda na bancada.
          </p>
          <Botao href={marca.instagram}>Acompanhar no Instagram</Botao>
        </div>
      </div>
      <ul className="mosaico grid gap-1.5 lg:gap-3">
        {publicacoes.map((p, i) => (
          <li key={p.url} data-r="cortina" style={{ gridArea: areas[i], "--atraso": `${(i % 4) * 90}ms` } as React.CSSProperties} className="relative min-h-0">
            <a href={p.url} target="_blank" rel="noopener" className="group relative block size-full overflow-hidden bg-painel" aria-label={`Ver no Instagram: ${p.legenda}`}>
              {p.video ? (
                <Filme nome={p.video} descricao={p.legenda} controle={false} className="absolute! inset-0" classeVideo="transition-[scale] duration-1200 ease-saida group-hover:scale-105" />
              ) : (
                <Foto imagem={p.imagem} sizes="(min-width: 64rem) 34vw, 50vw" className="absolute inset-0 size-full object-cover transition-[scale] duration-1200 ease-saida group-hover:scale-105" />
              )}
              <span className="absolute inset-0 hidden flex-col justify-between bg-noite/75 p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 lg:flex">
                <IconeInstagram />
                <span className="translate-y-3 transition-transform duration-600 ease-saida group-hover:translate-y-0">
                  <span className="font-titulo line-clamp-5 text-[1.375rem] leading-snug">{p.legenda}</span>
                  <time dateTime={p.data} className="mt-2 block text-sm text-marfim/75">
                    {new Date(`${p.data}T12:00:00`).toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}
                  </time>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
