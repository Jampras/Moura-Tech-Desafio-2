# Documentação do Banco de Dados

Esta seção detalha a modelagem de dados esperada para suportar a aplicação Moura Tech.

## Modelo Entidade-Relacionamento (Conceitual)

### Tabela: `TB_PRODUCTS`
Armazena o catálogo de baterias.

| Coluna | Tipo (SQL) | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `id` | BIGINT / UUID | Sim | Chave Primária (PK). |
| `name` | VARCHAR(255) | Sim | Nome do produto. |
| `description` | TEXT | Não | Detalhes técnicos. |
| `price` | DECIMAL(10, 2) | Sim | Preço de venda. Check `> 0`. |
| `stock` | INTEGER | Sim | Quantidade física. Check `>= 0`. |
| `image_url` | VARCHAR(500) | Não | Caminho da imagem. |

### Tabela: `TB_ORDERS`
Registra os cabeçalhos dos pedidos realizados.

| Coluna | Tipo (SQL) | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `id` | BIGINT / UUID | Sim | Chave Primária (PK). |
| `created_at` | TIMESTAMP | Sim | Data/Hora da compra. |
| `total_value` | DECIMAL(15, 2)| Sim | Valor total calculado (Snapshot). |

### Tabela: `TB_ORDER_ITEMS`
Relacionamento N:N entre Pedidos e Produtos (Itens comprados).

| Coluna | Tipo (SQL) | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `id` | BIGINT | Sim | PK. |
| `order_id` | BIGINT | Sim | FK para `TB_ORDERS`. |
| `product_id` | BIGINT | Sim | FK para `TB_PRODUCTS`. |
| `quantity` | INTEGER | Sim | Quantidade comprada do item. |
| `unit_price` | DECIMAL(10, 2)| Sim | Preço no momento da compra (Histórico). |

## Regras de Integridade
1.  **Estoque**: A coluna `stock` na tabela `TB_PRODUCTS` é a fonte da verdade. O Frontend usa, mas o Banco de Dados deve garantir a consistência final (Atomicidade).
2.  **Histórico de Preço**: A tabela `TB_ORDER_ITEMS` deve salvar o `unit_price` para que alterações futuras no preço do produto não alterem o valor de pedidos passados.

## Simulação Atual (Frontend)
No estado atual da aplicação (Frontend Only), este esquema é representado pelas interfaces TypeScript em `src/tipos/index.ts`:

- `interface Produto` (mapeia para `TB_PRODUCTS`)
- `interface ItemCarrinho` (mapeia parcialmente para `TB_ORDER_ITEMS` em memória)
