/** Dados institucionais. Fontes: catálogo nov/2026, Linktree e bio do Instagram da marca. */
export const marca = {
  nome: "Mobius Watch Co.",
  frase: "Um pequeno parênteses na eternidade.",
  instagram: "https://www.instagram.com/mobiuswatchco/",
  arroba: "@mobiuswatchco",
  email: "contato@mobiuswatches.com",
  whatsapp: "5511971383152",
  whatsappVisivel: "+55 11 97138-3152",
  linktree: "https://linktr.ee/mobiuswatchco",
  catalogo: "https://drive.google.com/file/d/1jetp4KT9gVestEcn9SDqN_JSouQnFhm-/view",
  prazoEncomenda: "aproximadamente 50 dias",
  pagamentos: ["American Express", "Visa", "Mastercard", "Elo", "Pix", "Boleto"],
} as const;

const dominioVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (dominioVercel ? `https://${dominioVercel}` : "http://localhost:3000");

export function linkWhatsapp(mensagem = "Olá! Vim pelo site e gostaria de saber mais sobre os relógios Mobius.") {
  return `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export function linkEmail(assunto: string) {
  return `mailto:${marca.email}?subject=${encodeURIComponent(assunto)}`;
}

export const reais = (valor: number) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export const milimetros = (valor: number) => `${valor.toLocaleString("pt-BR")} mm`;
