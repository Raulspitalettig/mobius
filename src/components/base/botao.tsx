import Link from "next/link";
import type { ReactNode } from "react";

export function Seta({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 10" className={`seta h-2.5 w-8.5 shrink-0 ${className}`} fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M0 5h33M28.5.8 33 5l-4.5 4.2" />
    </svg>
  );
}

export function Botao({
  href,
  children,
  tipo = "linha",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tipo?: "linha" | "cheio" | "tinta";
  className?: string;
}) {
  const classes = `botao botao-${tipo} ${className}`;
  const dentro = (
    <>
      <span>{children}</span>
      <Seta />
    </>
  );
  if (href.startsWith("/")) return <Link href={href} className={classes}>{dentro}</Link>;
  const externo = href.startsWith("http");
  return (
    <a href={href} className={classes} {...(externo && { target: "_blank", rel: "noopener" })}>
      {dentro}
    </a>
  );
}
