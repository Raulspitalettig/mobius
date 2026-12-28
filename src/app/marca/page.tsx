import type { Metadata } from "next";
import { Botao } from "@/components/base/botao";
import { Filme } from "@/components/base/filme";
import { Foto } from "@/components/base/foto";
import { Pagina } from "@/components/base/pagina";
import { Titulo } from "@/components/base/titulo";
import { Convite } from "@/components/convite";
import { fotos } from "@/data/imagens";
import { marca } from "@/data/marca";
import { Simbolo } from "@/components/simbolo";

export const metadata: Metadata = {
  title: "A marca",
  description: "A Mobius nasceu da parceria entre Henrique Seijy, relojoeiros da WMBR e amigos do ofício. Cada relógio é montado individualmente.",
};

const parceiros = [
  { nome: "WMBR", papel: "Relojoeiros experientes, na origem da marca." },
  { nome: "Jared o Artesão", papel: "Pulseiras artesanais em couro e camurça." },
  { nome: "Aspide Studios", papel: "Itens exclusivos do kit das edições limitadas." },
  { nome: "Conandrum Consultoria", papel: "Parceira desde a formação da Mobius." },
];

export default function Marca() {
  return (
    <Pagina>
      <section className="relative flex min-h-[calc(100svh-var(--barra))] flex-col justify-end overflow-hidden pb-10 lg:pb-16">
        <Foto imagem={fotos["calibre-nh35"]} prioridade sizes="100vw" className="absolute inset-0 size-full object-cover object-[50%_60%] brightness-[.62] [mask-image:linear-gradient(to_top,transparent,#000_55%)]" />
        <div className="miolo relative">
          <Titulo como="h1" linhas={["Um pequeno parênteses", "na eternidade."]} className="titulo-g text-[clamp(2.1rem,6.4vw,7.5rem)]!" />
          <p data-r="sobe" className="mt-6 max-w-md text-lg text-marfim/90">A Mobius é uma marca brasileira de relógios, feita por gente apaixonada pelo assunto.</p>
        </div>
      </section>

      <section className="miolo grid gap-x-6 gap-y-12 py-(--secao) lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div data-r="cortina"><Foto imagem={fotos["meridian-grade"]} sizes="(min-width: 64rem) 40vw, 100vw" className="aspect-[4/5] w-full object-cover" /></div>
        </div>
        <div className="flex flex-col justify-between gap-12 lg:col-span-6 lg:col-start-7">
          <Titulo linhas={["Antes de clientes,", "amigos"]} />
          <div data-r="sobe" className="max-w-xl space-y-5 text-lg text-marfim/85">
            <p>A marca nasceu da parceria entre Henrique Seijy, um entusiasta em relógios, e a WMBR, de relojoeiros experientes. Fornecedores, programadores, parceiros e grandes amigos completam o grupo.</p>
            <p>A ideia sempre foi oferecer peças de excelente construção, confiáveis e com personalidade, a valores acessíveis.</p>
            <p className="titulo-m pt-4 text-marfim">“Não procuramos apenas clientes, e sim amigos e colegas que compartilham da mesma paixão pelos relógios.”</p>
            <p className="text-base text-cinza">Catálogo Mobius 2026</p>
          </div>
        </div>
      </section>

      <section className="bg-champanhe text-tinta">
        <div className="miolo grid gap-x-6 gap-y-12 py-(--secao) lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Titulo linhas={["Uma pessoa,", "cada relógio"]} />
            <p data-r="sobe" className="mt-7 max-w-md text-lg">Montar, ajustar, testar e gravar. Henrique faz as quatro etapas em cada peça, uma de cada vez.</p>
          </div>
          <div className="grid grid-cols-2 gap-1.5 lg:col-span-6 lg:col-start-7 lg:gap-3">
            <div data-r="cortina" className="mt-14"><Filme nome="montagem-calibre" descricao="Calibre automático antes da montagem" className="aspect-[3/4]" /></div>
            <div data-r="cortina"><Filme nome="montagem-caixa" descricao="Fechamento da caixa de um Flagship" className="aspect-[3/4]" /></div>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div data-r="cortina" className="relative min-h-[70svh] overflow-hidden lg:min-h-svh">
          <Foto imagem={fotos["aquamaster-mao"]} sizes="(min-width: 64rem) 50vw, 100vw" className="absolute inset-0 size-full object-cover" />
        </div>
        <div className="flex flex-col justify-center px-(--margem) py-20">
          <Titulo linhas={["O primeiro", "já se despediu"]} />
          <div data-r="sobe" className="mt-8 max-w-lg space-y-5 text-lg text-marfim/85">
            <p>O Aquamaster de edição limitada, MBAM-01, foi o primeiro modelo da casa. Em janeiro de 2026, a última unidade chegou às mãos do último cliente.</p>
            <blockquote className="titulo-m text-marfim">“É um relógio especial que sempre terei no coração.”</blockquote>
            <p>As outras versões do Aquamaster seguem em produção.</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Botao href="/relogios?colecao=aquamaster">Ver os Aquamaster</Botao>
            <Botao href="https://www.instagram.com/mobiuswatchco/p/DTu9iVgjhAH/">Ler a despedida</Botao>
          </div>
        </div>
      </section>

      <section className="miolo grid gap-x-6 gap-y-12 py-(--secao) lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Titulo linhas={["Feito", "em boa companhia"]} />
          <Simbolo className="mt-12 hidden h-44 w-auto text-champanhe lg:block" />
        </div>
        <ul className="lg:col-span-6 lg:col-start-7">
          {parceiros.map((p, i) => (
            <li key={p.nome} data-r="sobe" style={{ "--atraso": `${i * 70}ms` } as React.CSSProperties} className="py-5 first:pt-0">
              <h3 className="titulo-m">{p.nome}</h3>
              <p className="mt-1 text-cinza">{p.papel}</p>
            </li>
          ))}
          <li className="pt-6"><a className="elo text-champanhe" href={marca.instagram} target="_blank" rel="noopener">Conhecer pelo Instagram</a></li>
        </ul>
      </section>
      <Convite />
    </Pagina>
  );
}
