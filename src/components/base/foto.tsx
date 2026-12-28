import Image from "next/image";
import type { Imagem } from "@/data/tipos";

/** next/image com as dimensões reais do acervo e corte opcional por proporção. */
export function Foto({
  imagem,
  sizes,
  className = "",
  prioridade = false,
  alt,
}: {
  imagem: Imagem;
  sizes: string;
  className?: string;
  prioridade?: boolean;
  alt?: string;
}) {
  return (
    <Image
      src={imagem.src}
      width={imagem.w}
      height={imagem.h}
      alt={alt ?? imagem.alt}
      sizes={sizes}
      quality={82}
      preload={prioridade}
      fetchPriority={prioridade ? "high" : undefined}
      draggable={false}
      className={className}
    />
  );
}
