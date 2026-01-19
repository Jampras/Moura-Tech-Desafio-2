# Visão Geral do Projeto

Este projeto é um **Portal B2B (Business-to-Business)** desenvolvido para o **Moura Tech Challenge**. O objetivo é simular uma plataforma funcional de e-commerce focada na venda de baterias, permitindo que clientes visualizem produtos, montem pedidos e realizem compras, enquanto administradores podem gerenciar o catálogo.

## 🎯 Objetivo
Fornecer uma interface rica, responsiva e intuitiva para:
1.  **Listagem de Produtos**: Catálogo visual com filtros e paginação.
2.  **Gestão de Carrinho**: Adição, remoção e ajuste de quantidades com validação de estoque em tempo real.
3.  **Administração**: Painel para adicionar, editar e excluir produtos do catálogo.

## 🏗️ Arquitetura Resumida

O projeto segue uma arquitetura separada (Frontend desacoplado), preparado para se conectar a uma API RESTful.

*   **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS.
    *   Gerencia todo o estado da interface.
    *   Realiza validações de regras de negócio (preço negativo, estoque limite) no cliente para feedback imediato.
    *   Utiliza `Context API` para gerenciar estado global (Produtos, Carrinho, Notificações).
*   **Backend (Simulado)**:
    *   Atualmente, o backend é simulado através do `ContextoLoja.tsx` e persistência via `localStorage`.
    *   A estrutura está pronta para substituição por chamadas `fetch/axios` para uma API Java Spring Boot ou .NET.

## 🚀 Fluxo de Usuário

1.  **Catálogo**: O usuário acessa a home, vê os produtos.
2.  **Carrinho**: Ao clicar em "Comprar", o item vai para a gaveta lateral (Carrinho). O sistema checa se há estoque disponível.
3.  **Checkout**: Ao finalizar, o pedido seria enviado ao backend para processamento e baixa real no estoque.
4.  **Admin**: Permite cadastro de novos produtos, exigindo nome, preço (>0), estoque (>0) e imagem.
