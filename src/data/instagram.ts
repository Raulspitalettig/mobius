import { fotos } from "./imagens";
import type { Imagem } from "./tipos";

export interface Publicacao {
  url: string;
  legenda: string;
  data: string;
  imagem: Imagem;
  /** Nome do arquivo em public/video, sem extensão. */
  video?: string;
}

const base = "https://www.instagram.com/mobiuswatchco/";

/** Publicações do perfil oficial. Legendas reproduzidas como estão no post. */
export const publicacoes: Publicacao[] = [
  { url: `${base}reel/DNggoCuxURz/`, legenda: "Esse Aquamaster é simplesmente maravilhoso!", data: "2025-08-18", imagem: fotos["aquamaster-mao"], video: "aquamaster-pulso" },
  { url: `${base}p/DPSTkkDDMT_/`, legenda: "Preparado para qualquer desafio! Na dúvida, vá de Ranger!", data: "2025-10-01", imagem: fotos["ranger-musgo"] },
  { url: `${base}p/DgyAfGPSElY/`, legenda: "Novos apliques metalizados para os mostradores, adicionados manualmente", data: "2026-12-10", imagem: fotos["ranger-apliques"] },
  { url: `${base}reel/DUQ2Q1UkWPR/`, legenda: "Racetimer saindo do forninho!", data: "2026-02-02", imagem: fotos["racetimer-mostrador"] },
  { url: `${base}p/DPSROQtjEvc/`, legenda: "O companheiro perfeito!", data: "2025-10-01", imagem: fotos["aquamaster-praia"] },
  { url: `${base}p/DKiACk8Ska1/`, legenda: "Se fizer o que ama, o percurso será tão prazeroso quanto a linha de chegada.", data: "2025-06-05", imagem: fotos["meridian-bezel"] },
  { url: `${base}reel/DQwrMMPEREw/`, legenda: "Escolha difícil!", data: "2025-11-07", imagem: fotos["duas-escolhas"] },
  { url: `${base}p/DZOAr2-Ssw_/`, legenda: "Um bom relógio precisa de uma boa pulseira", data: "2026-06-05", imagem: fotos["meridian-camurca"] },
];
