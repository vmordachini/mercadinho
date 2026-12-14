# Mercadinho Residencial

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

[English](#english) · [Português](#português)

Live demo · Demo online: https://vmordachini.github.io/mercadinho

## English

Web app for a small in-building market in a residential condominium. Residents browse products and place orders for delivery to their apartment; the admin area handles products, stock and orders. Built with React and Vite. Data lives in the app's state, with sample products and orders loaded at start (no back-end).

### Features

**Store**
- Product catalog with search and category filter (drinks, bakery, dairy, snacks, groceries).
- Cart with quantity controls.
- Checkout with name, phone/WhatsApp and apartment.

**Admin**
- Products: create, edit and delete (name, price, category, emoji, initial and minimum stock).
- Stock: stock entries and exits, with status per product (healthy, warning, critical, out of stock) based on the minimum stock.
- Orders: list of orders with customer and apartment, and a button to mark them as delivered.

### Running

Requirements: Node.js.

```bash
git clone https://github.com/vmordachini/mercadinho.git
cd mercadinho
npm install
npm run dev
```

`npm run deploy` builds the project and publishes it to GitHub Pages (`gh-pages`).

## Português

Aplicação web para um mercadinho dentro de um condomínio residencial. Os moradores navegam pelos produtos e fazem pedidos com entrega no apartamento; a área de administração cuida de produtos, estoque e pedidos. Feita com React e Vite. Os dados ficam no estado da aplicação, com produtos e pedidos de exemplo carregados ao iniciar (sem back-end).

### Funcionalidades

**Loja**
- Catálogo com busca e filtro por categoria (bebidas, padaria, laticínios, snacks, mercearia).
- Carrinho com controle de quantidade.
- Finalização do pedido com nome, telefone/WhatsApp e apartamento.

**Administração**
- Produtos: cadastrar, editar e excluir (nome, preço, categoria, emoji, estoque inicial e mínimo).
- Estoque: entradas e saídas, com status por produto (saudável, atenção, crítico, esgotado) calculado a partir do estoque mínimo.
- Pedidos: lista de pedidos com cliente e apartamento, e botão para marcar como entregue.

### Como rodar

Pré-requisito: Node.js.

```bash
git clone https://github.com/vmordachini/mercadinho.git
cd mercadinho
npm install
npm run dev
```

`npm run deploy` gera o build e publica no GitHub Pages (`gh-pages`).
