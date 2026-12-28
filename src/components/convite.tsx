import { Botao } from "./base/botao";
import { Foto } from "./base/foto";
import { Magnetico } from "./base/magnetico";
import { Titulo } from "./base/titulo";
import { fotos } from "@/data/imagens";
import { linkEmail, linkWhatsapp, marca } from "@/data/marca";

export function Convite() {
  return (
    <section className="grid lg:min-h-[92svh] lg:grid-cols-2">
      <div data-r="cortina" className="relative min-h-[64svh] overflow-hidden">
        <Foto imagem={fotos["kit"]} sizes="(min-width: 64rem) 50vw, 100vw" className="absolute inset-0 size-full object-cover" />
      </div>
      <div className="flex flex-col justify-between gap-14 bg-champanhe px-(--margem) py-16 text-tinta lg:py-24">
        <div>
          <Titulo linhas={["O seu começa", "numa conversa"]} />
          <p data-r="sobe" className="mt-7 max-w-md text-lg">
            Conte qual modelo chamou sua atenção. O atendimento é direto com a Mobius. Se ele estiver sem estoque, dá para encomendar, com entrega em {marca.prazoEncomenda}.
          </p>
        </div>
        <div className="flex flex-col items-start gap-8">
          <Magnetico className="max-sm:w-full">
            <Botao tipo="tinta" className="max-sm:w-full" href={linkWhatsapp()}>Chamar no WhatsApp</Botao>
          </Magnetico>
          <p className="flex flex-wrap gap-x-7 gap-y-2">
            <a className="elo" href={marca.instagram} target="_blank" rel="noopener">{marca.arroba}</a>
            <a className="elo" href={linkEmail("Contato pelo site")}>{marca.email}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
