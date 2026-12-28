/** Símbolo oficial, vetorizado a partir do arquivo embutido no catálogo da marca. */
export const tracoSimbolo =
  "M69.7 10.5L14.1 66.1L69.7 122.2L145.9 46.1L155.1 55.1L70.0 140.4L22.7 93.4L28.1 87.7L23.9 83.4L14.1 93.4L70.0 149.0L121.2 97.7L146.2 122.1L180.5 87.8L176.1 83.4L146.3 113.4L125.9 93.4L159.5 59.4L193.2 93.4L146.2 140.4L116.0 110.4L111.6 114.6L146.2 149.0L201.8 93.4L146.2 37.3L70.0 113.4L60.8 104.4L145.9 19.1L193.2 66.1L187.8 71.8L192.0 76.1L201.8 66.1L145.9 10.5L94.6 61.8L69.7 37.3L35.4 71.7L39.8 76.1L69.7 46.0L90.0 66.1L56.3 100.0L22.7 66.1L69.7 19.1L99.9 49.1L104.3 44.9Z";

export function Simbolo({ className, contorno = false }: { className?: string; contorno?: boolean }) {
  return (
    <svg viewBox="12 8 192 143" className={className} aria-hidden="true" fill="currentColor">
      <path
        d={tracoSimbolo}
        pathLength={1}
        {...(contorno && { stroke: "currentColor", strokeWidth: 0.9, fillOpacity: 0, vectorEffect: "non-scaling-stroke" })}
      />
    </svg>
  );
}

export function Assinatura({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <Simbolo className="h-[1.55em] w-auto" />
      <span className="font-titulo mt-[0.42em] text-[1em] tracking-[0.02em]">MOBIUS</span>
    </span>
  );
}
