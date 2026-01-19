# Moura Tech Challenge - B2B Portal

Este projeto é uma aplicação Frontend em React desenvolvida como parte do Tech Challenge. Ela simula um portal B2B para venda de baterias, focando em uma experiência de usuário rica e responsiva.

## 🚀 Tecnologias

- **React 19**
- **Vite**
- **TypeScript**
- **Tailwind CSS** (via CDN para prototipagem rápida)
- **Lucide React** (Ícones)
- **Context API** para gerenciamento de estado

## 📋 Funcionalidades Implementadas

- **Catálogo de Produtos**: Listagem visual de baterias com preços e estoque.
- **Carrinho de Compras**:
  - Adição de itens com validação de estoque em tempo real.
  - Alteração de quantidades e remoção de itens.
  - Persistência local do carrinho.
- **Gestão de Estado**:
  - `ContextoLoja` gerencia produtos, carrinho e notificações globalmente.
  - Dados persistidos no `localStorage` do navegador para simular um banco de dados.
- **Painel Responsivo**: Layout adaptável para diferentes tamanhos de tela.
- **Validações**:
  - Bloqueio de venda se estoque insuficiente.
  - Feedback visual (Toasts) para ações do usuário.

## 🛠️ Como Rodar o Projeto

1. **Instale as dependências**:
   ```bash
   npm install
   ```

2. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

3. **Acesse a aplicação**:
   Abra `http://localhost:5173` no seu navegador.

## 📂 Estrutura do Projeto

- `src/componentes`: Componentes visuais reutilizáveis (Botões, Cards, etc.)
- `src/contextos`: Lógica global de estado (ContextoLoja)
- `src/funcionalidades`: Módulos principais (Carrinho, Produtos, Admin)
- `src/tipos`: Definições de tipos TypeScript

## 📝 Notas

- O projeto utiliza Tailwind CSS via CDN (`<script src="https://cdn.tailwindcss.com"></script>`) para facilitar a estilização sem necessidade de configuração de build complexa nesta etapa.
- As imagens são referenciadas da pasta `public/imagens`.
- A persistência é feita via `localStorage` com a chave `moura_tech_produtos_v1`. Para resetar os dados, há uma função de debug/reset acessível no código ou limpando o storage do navegador.

## ✒️ Autor

Projeto desenvolvido para o Moura Tech Challenge.
