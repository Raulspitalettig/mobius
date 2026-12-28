import type { CSSProperties } from "react";

/** Título que sobe linha a linha. As quebras são escolhidas à mão. */
export function Titulo({
  linhas,
  como: Tag = "h2",
  className = "titulo-g",
}: {
  linhas: string[];
  como?: "h1" | "h2" | "h3" | "p";
  className?: string;
}) {
  return (
    <Tag data-r="linhas" className={className}>
      {linhas.map((linha, i) => (
        <span key={linha}>
          <span style={{ "--i": i } as CSSProperties}>{linha} </span>
        </span>
      ))}
    </Tag>
  );
}
