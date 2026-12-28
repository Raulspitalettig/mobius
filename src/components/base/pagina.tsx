import { ViewTransition, type ReactNode } from "react";

/** Envolve cada rota para que a troca de página tenha saída e entrada próprias. */
export function Pagina({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ViewTransition enter="pagina" exit="pagina" default="none">
      <main id="conteudo" tabIndex={-1} className={`outline-none ${className ?? ""}`}>
        {children}
      </main>
    </ViewTransition>
  );
}
