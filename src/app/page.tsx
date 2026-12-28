import { Convite } from "@/components/convite";
import { Capa } from "@/components/inicio/capa";
import { Colecoes } from "@/components/inicio/colecoes";
import { EmUso } from "@/components/inicio/em-uso";
import { Escala } from "@/components/inicio/escala";
import { Essencia } from "@/components/inicio/essencia";
import { Filmes } from "@/components/inicio/filmes";
import { Imersao } from "@/components/inicio/imersao";
import { Instagram } from "@/components/inicio/instagram";
import { Montagem } from "@/components/inicio/montagem";
import { Vitrine } from "@/components/inicio/vitrine";
import { Pagina } from "@/components/base/pagina";
import { marca, siteUrl } from "@/data/marca";

const dados = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: marca.nome,
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  slogan: marca.frase,
  email: marca.email,
  sameAs: [marca.instagram, marca.linktree],
  contactPoint: { "@type": "ContactPoint", telephone: `+${marca.whatsapp}`, contactType: "sales", areaServed: "BR", availableLanguage: "pt-BR" },
};

export default function Inicio() {
  return (
    <Pagina>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
      <Capa />
      <Essencia />
      <Colecoes />
      <Vitrine />
      <Imersao />
      <Montagem />
      <Escala />
      <EmUso />
      <Filmes />
      <Instagram />
      <Convite />
    </Pagina>
  );
}
