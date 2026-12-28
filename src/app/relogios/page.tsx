import type { Metadata } from "next";
import { Suspense } from "react";
import { Titulo } from "@/components/base/titulo";
import { Pagina } from "@/components/base/pagina";
import { Convite } from "@/components/convite";
import { Cartao } from "@/components/produto/cartao";
import { Catalogo } from "@/components/produto/catalogo";
import { relogios } from "@/data/relogios";

export const metadata: Metadata = {
  title: "Relógios",
  description: "Catálogo completo da Mobius: Flagship, Ranger, Aquamaster, Meridian GMT e Racetimer, com ficha técnica e preços de novembro de 2026.",
};

export default function Relogios() {
  return (
    <Pagina>
      <div className="miolo pt-32 pb-(--secao) lg:pt-44">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
          <Titulo como="h1" linhas={["Todos os relógios"]} />
          <p className="max-w-sm text-cinza">Preços do catálogo de novembro de 2026. Disponibilidade e condições, direto com a Mobius.</p>
        </div>
        <Suspense
          fallback={
            <ul className="grid grid-cols-2 gap-1.5 md:grid-cols-3 lg:gap-3 xl:grid-cols-4">
              {relogios.map((r) => <li key={r.slug}><Cartao relogio={r} /></li>)}
            </ul>
          }
        >
          <Catalogo />
        </Suspense>
      </div>
      <Convite />
    </Pagina>
  );
}
