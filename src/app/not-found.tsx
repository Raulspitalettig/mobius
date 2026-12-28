import type { Metadata } from "next";
import { Botao } from "@/components/base/botao";
import { Pagina } from "@/components/base/pagina";
import { Simbolo } from "@/components/simbolo";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NaoEncontrada() {
  return (
    <Pagina className="miolo flex min-h-svh flex-col items-start justify-center py-32">
      <Simbolo className="h-24 w-auto text-champanhe" />
      <h1 className="titulo-g mt-10">Esta página parou no tempo</h1>
      <p className="mt-5 text-cinza">O endereço não existe ou mudou.</p>
      <Botao href="/relogios" className="mt-9">Ver os relógios</Botao>
    </Pagina>
  );
}
