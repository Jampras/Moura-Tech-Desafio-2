# Documentação do Frontend

## Tecnologias e Estrutura
O frontend foi desenvolvido utilizando **React 19** com **TypeScript** e build via **Vite**. A estilização utiliza **Tailwind CSS** para rapidez e consistência.

### Árvore de Diretórios Relevante
```
src/
├── componentes/        # Componentes visuais "burros" (UI)
│   ├── layout/         # Navbar, Footer
│   └── ui/             # Botões, Inputs, Modais (Reutilizáveis)
├── contextos/          # Lógica de Estado Global (O "Cérebro" do App)
│   └── ContextoLoja.tsx
├── funcionalidades/    # Módulos de Negócio
│   ├── admin/          # Painel Administrativo
│   ├── carrinho/       # Lógica e UI do Carrinho/Checkout
│   └── produtos/       # Listagem e Cards de Produtos
└── tipos/              # Contratos de Dados (Interfaces TS)
```

## 🧠 Lógicas Cruciais

### 1. Gerenciamento de Estado (`ContextoLoja.tsx`)
O arquivo `ContextoLoja.tsx` é o coração da aplicação. Ele substitui (nesta etapa) o Backend, gerenciando:
*   **Lista de Produtos**: Carregada do `localStorage` ou iniciada com dados mockados (`PRODUTOS_INICIAIS`).
*   **Carrinho**: Estado volátil contendo itens selecionados e suas quantidades.
*   **Ações (CRUD)**: Funções `adicionarProduto`, `atualizarProduto`, `deletarProduto`.

### 2. Validação de Estoque (Carrinho)
A lógica de adição ao carrinho (`adicionarAoCarrinho`) possui uma regra de negócio crítica:
**Regra**: Impedir que o usuário adicione mais itens do que o disponível em estoque.

```typescript
// Trecho simplificado da lógica em ContextoLoja.tsx
const adicionarAoCarrinho = (produto) => {
    // Verifica quantidade atual no carrinho
    const itemExistente = carrinho.find(i => i.id === produto.id);
    const qtdNoCarrinho = itemExistente ? itemExistente.quantity : 0;

    // BLOQUEIO: Se qtd desejada > estoque real
    if (qtdNoCarrinho + 1 > produto.stock) {
        exibirErro("Estoque insuficiente!");
        return; // Interrompe a adição
    }
    
    // ... prossegue com a adição
}
```

### 3. Validação de Cadastro (`FormularioProduto.tsx`)
No painel administrativo, o formulário implementa validações de entrada antes de submeter os dados:
*   **Preço Negativo**: Bloqueado. O preço deve ser estritamente `> 0`.
*   **Estoque Negativo**: Bloqueado. Mínimo 1 unidade.
*   **Campos Obrigatórios**: Nome é mandatório.

Essas validações garantem que dados "sujos" não cheguem ao estado global (e futuramente ao Backend).

### 4. Persistência Local
Utilizamos o `localStorage` do navegador para simular um banco de dados persistente. Isso permite que, ao atualizar a página (F5), os produtos editados ou criados não sejam perdidos.
*   **Chave**: `moura_tech_produtos_v1`
*   **Funcionamento**: Um `useEffect` monitora mudanças na lista de produtos e salva no storage automaticamente.
