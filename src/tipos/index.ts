/**
 * @file index.ts
 * @description Definições de tipos e contratos de dados do Frontend.
 * Este arquivo serve como o CONTRATO entre Frontend e Backend.
 * O Backend (Java/Spring) deve retornar JSONs que sigam estas estruturas.
 */

/**
 * Interface Produto
 * Representa um item no catálogo.
 * Correspondência no Backend: Entity/DTO `Product`
 */
export interface Produto {
  /** Identificador único (UUID ou Long convertido para string) */
  id: string;
  /** Nome comercial do produto */
  name: string;
  /** Descrição curta ou técnica para exibição no card */
  description: string;
  /** Preço unitário. No Java deve ser BigDecimal. */
  price: number;
  /** Quantidade disponível em estoque. O Backend deve validar se > 0 antes da venda. */
  stock: number;
  /** URL da imagem (pode ser link externo ou caminho relativo em public/imagens) */
  image: string;
}

/**
 * Interface ItemCarrinho
 * Extende o Produto adicionando a quantidade selecionada pelo usuário.
 * Correspondência no Backend: Item de `OrderItem` ou objeto de sessão
 */
export interface ItemCarrinho extends Produto {
  /** Quantidade que o usuário deseja comprar deste produto */
  quantity: number;
}

/**
 * Tipo DadosProduto
 * Usado para formulários de criação/edição. Omite o ID pois é gerado pelo Backend.
 * Correspondência no Backend: `ProductDTO` (Create/Update)
 */
export type DadosProduto = Omit<Produto, 'id'>;

/**
 * Tipos de Notificação para feedback visual (Toast)
 */
export type TipoNotificacao = 'success' | 'error' | 'info';

export interface Notificacao {
  id: string;
  type: TipoNotificacao;
  message: string;
}