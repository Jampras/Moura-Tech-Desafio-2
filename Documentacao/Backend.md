# Documentação do Backend (Contrato de API)

Embora o Backend (Java/Spring Boot ou .NET) esteja desacoplado, o Frontend foi construído esperando um contrato de API específico.

Esta documentação serve de guia para a implementação do serviço RESTful.

## Endpoints Esperados

### Produtos

#### `GET /api/products`
Retorna a lista de produtos disponíveis.
*   **Response**: `200 OK`
*   **Body**: Array de objetos `Produto` (Ver Schemas).

#### `POST /api/products`
Cria um novo produto.
*   **Body**:
    ```json
    {
      "name": "Bateria Moura 60Ah",
      "description": "...",
      "price": 450.00,
      "stock": 10,
      "image": "/url..."
    }
    ```
*   **Regras de Backend**:
    *   Validar `price > 0`.
    *   Validar `stock >= 0`.
*   **Response**: `201 Created` contendo o objeto criado com `id`.

#### `PUT /api/products/{id}`
Atualiza um produto existente.
*   **Body**: Mesmo do POST.
*   **Response**: `200 OK` (Dados atualizados).

#### `DELETE /api/products/{id}`
Remove um produto ou marca como inativo (Soft Delete).
*   **Response**: `204 No Content`.

### Pedidos (Checkout)

#### `POST /api/orders`
Finaliza uma compra, processando o carrinho.
*   **Body**:
    ```json
    {
      "items": [
        { "productId": "1", "quantity": 2 },
        { "productId": "5", "quantity": 1 }
      ]
    }
    ```
*   **Lógica Crítica no Backend**:
    *   **Transacionalidade (@Transactional)**: A verificação de estoque e a baixa (update) devem ocorrer na mesma transação.
    *   **Concorrência**: Verificar se o estoque ainda existe no momento exato da gravação do pedido (evitar venda duplicada).
*   **Response**: `201 Created` (Com ID do pedido e total).

## Integração Frontend
Para conectar o Frontend a este Backend:
1.  Vá em `src/contextos/ContextoLoja.tsx`.
2.  Substitua as funções de manipulação de estado local (`setProdutos`) por chamadas `fetch` ou `axios` para os endpoints acima.
