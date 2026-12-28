/** Carrega GSAP e ScrollTrigger só quando uma seção animada precisa deles e o navegador está livre. */
const folga = () =>
  new Promise<void>((r) => ("requestIdleCallback" in window ? requestIdleCallback(() => r(), { timeout: 2500 }) : setTimeout(r, 300)));

let pronto: Promise<{ gsap: typeof import("gsap").gsap; ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger }> | null = null;

export function carregarGsap() {
  pronto ??= folga().then(() => Promise.all([import("gsap"), import("gsap/ScrollTrigger")])).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    return { gsap, ScrollTrigger };
  });
  return pronto;
}
