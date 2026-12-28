import type { Metadata } from "next";
import { Botao } from "@/components/base/botao";
import { Foto } from "@/components/base/foto";
import { Pagina } from "@/components/base/pagina";
import { Titulo } from "@/components/base/titulo";
import { fotos } from "@/data/imagens";
import { linkEmail, linkWhatsapp, marca } from "@/data/marca";

export const metadata: Metadata = {
  title: "Como encomendar",
  description: "Fale direto com a Mobius pelo WhatsApp, Instagram ou e-mail. Modelos sem estoque podem ser encomendados, com entrega em cerca de 50 dias.",
};

const duvidas = [
  ["Dá para comprar pelo site?", "Ainda não. O site mostra o catálogo, e o pedido é combinado direto com a Mobius, por WhatsApp, Instagram ou e-mail."],
  ["E se o modelo estiver sem estoque?", `Você pode encomendar. O prazo de entrega informado no catálogo é de ${marca.prazoEncomenda}.`],
  ["Quais são as formas de pagamento?", `${marca.pagamentos.slice(0, -1).join(", ")} e ${marca.pagamentos.at(-1)!.toLowerCase()}. Parcelamento e taxas são informados no atendimento.`],
  ["Posso personalizar o relógio?", "Os modelos de fundo fechado aceitam decoração padrão ou personalizada: Ranger, Meridian GMT e Racetimer. Consulte as opções antes de encomendar."],
  ["O que está em pré-venda?", "O Ranger Blackout, com o primeiro lote de 2027, e o Meridian GMT Blackout, com entrega anunciada para meados de fevereiro."],
];

export default function Encomendar() {
  return (
    <Pagina>
      <section className="miolo grid gap-x-6 gap-y-12 pt-32 pb-(--secao) lg:grid-cols-12 lg:pt-44">
        <div className="flex flex-col justify-between gap-14 lg:col-span-7">
          <div>
            <Titulo como="h1" linhas={["Fale com", "quem monta"]} className="titulo-g text-[clamp(2.75rem,8vw,8.5rem)]!" />
            <p className="mt-7 max-w-lg text-lg text-marfim/85">Tire dúvidas, confira a disponibilidade ou encomende. O contato é direto com a Mobius.</p>
          </div>
          <ul className="grid gap-1.5">
            {[
              ["WhatsApp", marca.whatsappVisivel, linkWhatsapp()],
              ["Instagram", marca.arroba, marca.instagram],
              ["E-mail", marca.email, linkEmail("Contato pelo site")],
            ].map(([canal, valor, href]) => (
              <li key={canal}>
                <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 bg-painel px-5 py-6 transition-colors duration-500 hover:bg-champanhe hover:text-tinta lg:px-8">
                  <span className="titulo-m">{canal}</span>
                  <span className="lg:text-lg">{valor}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <div data-r="cortina"><Foto imagem={fotos["ranger-bronze-bancada"]} prioridade sizes="(min-width: 64rem) 32vw, 100vw" className="aspect-[4/5] w-full object-cover lg:aspect-[9/14]" /></div>
        </div>
      </section>

      <section className="bg-painel">
        <div className="miolo grid gap-x-6 gap-y-10 py-(--secao) lg:grid-cols-12">
          <div className="lg:col-span-5"><Titulo linhas={["Antes de", "perguntar"]} /></div>
          <div className="lg:col-span-7">
            {duvidas.map(([p, r], i) => (
              <details key={p} name="duvidas" open={i === 0} className="group border-b border-fio">
                <summary className="flex list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <span className="titulo-m">{p}</span>
                  <svg viewBox="0 0 14 14" className="size-4 shrink-0 text-champanhe transition-transform duration-500 ease-saida group-open:rotate-45" stroke="currentColor" aria-hidden="true"><path d="M7 0v14M0 7h14" /></svg>
                </summary>
                <p className="max-w-2xl pb-8 text-lg text-marfim/85">{r}</p>
              </details>
            ))}
            <Botao href={marca.catalogo} className="mt-10">Abrir o catálogo em PDF</Botao>
          </div>
        </div>
      </section>
    </Pagina>
  );
}
