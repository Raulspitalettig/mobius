import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Quattrocento } from "next/font/google";
import type { ReactNode } from "react";
import { Rolagem } from "@/animacoes/rolagem";
import { Cabecalho } from "@/components/cabecalho";
import { Rodape } from "@/components/rodape";
import { Simbolo } from "@/components/simbolo";
import { marca, siteUrl } from "@/data/marca";
import "./globals.css";

// Quattrocento é a fonte do logotipo e dos títulos no catálogo da marca.
const titulo = Quattrocento({ subsets: ["latin"], weight: "400", variable: "--fonte-titulo", display: "swap" });
const texto = Hanken_Grotesk({ subsets: ["latin"], variable: "--fonte-texto", display: "swap" });

const descricao =
  "Relógios montados, ajustados, testados e gravados um a um no Brasil. Conheça Flagship, Ranger, Aquamaster, Meridian GMT e Racetimer.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Mobius Watch Co. | Relógios montados à mão no Brasil", template: "%s | Mobius Watch Co." },
  description: descricao,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: marca.nome,
    title: "Mobius Watch Co.",
    description: descricao,
    images: [{ url: "/marca/compartilhar.jpg", width: 1200, height: 630, alt: "Ranger Blackout, da Mobius Watch Co." }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#060709", viewportFit: "cover" };

/** Roda antes da pintura: habilita as entradas e evita repetir a abertura na mesma sessão. */
const preparo = `(()=>{const h=document.documentElement;h.classList.add('js');try{if(sessionStorage.mobius)h.classList.add('ja-abriu');sessionStorage.mobius='1'}catch{}})()`;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preparo }} />
      </head>
      <body>
        <a href="#conteudo" className="botao botao-cheio fixed! top-3 left-3 z-[110] -translate-y-24 focus:translate-y-0">
          Pular para o conteúdo
        </a>
        <div className="abertura" aria-hidden="true">
          <Simbolo contorno className="w-28 lg:w-36" />
        </div>
        <Cabecalho />
        {children}
        <Rodape />
        <Rolagem />
      </body>
    </html>
  );
}
