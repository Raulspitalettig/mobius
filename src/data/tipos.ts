export type ColecaoId = "flagship" | "ranger" | "aquamaster" | "meridian" | "racetimer";
export type Movimento = "Automático" | "Automático GMT" | "Meca-quartzo";
export type Mostrador = "Preto" | "Azul" | "Verde" | "Claro";
export type Situacao = "catalogo" | "especial" | "pre-venda";

export interface Imagem {
  src: string;
  w: number;
  h: number;
  alt: string;
}

/**
 * Recorte do relógio. `eixo`, `centro` e `caixa` são frações da imagem
 * (centro da pulseira, altura do mostrador e largura da caixa sem a coroa).
 * Com elas os modelos aparecem alinhados e na mesma escala.
 */
export interface Recorte extends Imagem {
  eixo: number;
  centro: number;
  caixa: number;
}

export interface Colecao {
  id: ColecaoId;
  nome: string;
  resumo: string;
  diametro: number;
  movimento: Movimento;
  calibre: string;
  aPartirDe: number;
  specs: [rotulo: string, valor: string][];
  capa: Imagem;
}

export interface Relogio {
  slug: string;
  colecao: ColecaoId;
  nome: string;
  variante: string;
  referencia?: string;
  preco: number;
  situacao: Situacao;
  mostrador: Mostrador;
  movimento: Movimento;
  diametro: number;
  /** Cor de fundo usada na vitrine quando o modelo está no centro. */
  tom: string;
  recorte?: Recorte;
  /** Usada quando a marca só publicou o relógio em cena, sem recorte. */
  cena?: Imagem;
  fotos: Imagem[];
  video?: string;
  texto: string;
  /** Substitui a ficha da coleção quando a edição tem dados próprios. */
  specs?: [rotulo: string, valor: string][];
  post?: string;
}
