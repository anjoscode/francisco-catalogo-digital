# 🌿 Francisco - Perfumes & Bem-Estar — Catálogo Digital de Revenda

> Sistema completo e didático de catálogo virtual para a revenda de perfumes e bem-estar (Atlântica Natural), com filtro por categorias, carrinho de compras inteligente com envio formatado para o WhatsApp e painel administrativo para gestão de estoque e configurações.

---

## 🎯 Sobre o Projeto

O **Projeto FRANCISCO** foi desenvolvido seguindo os princípios de **Clean Code para Estudantes**, priorizando:
* Funções simples e de fácil leitura;
* Nomes de variáveis e métodos claros e autoexplicativos;
* Separação rigorosa de responsabilidades entre **Front-End (React)**, **Back-End (Node/Express)** e **Banco de Dados (MySQL)**;
* Ausência de *overengineering* (sem abstrações excessivas que dificultem a explicação aos professores);
* Lógica de fluxo totalmente transparente e rastreável.

---

## 🏗️ Arquitetura e Estrutura de Pastas

```text
francisco-project/
├── backend/
│   ├── .env                           # Configurações do servidor e banco de dados
│   ├── package.json                   # Dependências do Express, mysql2, cors, etc.
│   ├── server.js                      # Ponto de entrada do servidor Node.js
│   ├── database/
│   │   └── schema.sql                 # Script SQL de criação das tabelas e carga inicial
│   └── src/
│       ├── config/
│       │   └── database.js            # Conexão MySQL com mysql2/promise e fallback seguro
│       ├── controllers/
│       │   ├── categoriesController.js# Regras de negócio de categorias
│       │   ├── productsController.js  # CRUD e filtros de produtos
│       │   ├── ordersController.js    # Registro de pedidos e montagem do link WhatsApp
│       │   └── adminController.js     # Login administrativo e configurações da loja
│       └── routes/
│           ├── categoriesRoutes.js    # Rotas: /api/categories
│           ├── productsRoutes.js      # Rotas: /api/products
│           ├── ordersRoutes.js        # Rotas: /api/orders
│           └── adminRoutes.js         # Rotas: /api/admin
│
├── frontend/
│   ├── index.html                     # HTML base do React (Vite)
│   ├── package.json                   # Dependências do React
│   └── src/
│       ├── App.jsx                    # Componente mestre com integração à API
│       ├── App.css                    # Estilização moderna e responsiva
│       ├── main.jsx                   # Inicialização da aplicação React
│       └── components/
│           ├── Header.jsx             # Barra de topo, busca e contador do carrinho
│           ├── CategoryFilter.jsx     # Filtros rápidos por categoria
│           ├── ProductCard.jsx        # Card de exibição do perfume/cosmético
│           ├── CartModal.jsx          # Carrinho, dados de entrega e envio ao WhatsApp
│           └── AdminModal.jsx         # Painel administrativo com abas e CRUD
└── README.md                          # Este guia completo do projeto
```

---

## 🗄️ Modelagem do Banco de Dados (MySQL)

O banco de dados relacional foi modelado no arquivo [`database/schema.sql`](file:///C:/Users/anjos/francisco-project/database/schema.sql) com 6 tabelas:

1. **`categories`**: Categorias do catálogo (`id`, `name`, `slug`).
2. **`products`**: Frascos e cosméticos (`id`, `category_id`, `name`, `description`, `price`, `image_url`, `is_featured`, `is_active`).
   * *Relacionamento:* `category_id` é Chave Estrangeira (FK) referenciando `categories(id)`.
3. **`administrators`**: Usuários com permissão para gerenciar o catálogo (`id`, `name`, `email`, `password_hash`).
4. **`orders`**: Pedidos dos clientes (`id`, `customer_name`, `customer_phone`, `delivery_address`, `total_amount`, `status`).
5. **`order_items`**: Itens de cada pedido (`id`, `order_id`, `product_id`, `product_name`, `unit_price`, `quantity`).
   * *Relacionamentos:* `order_id` (FK de `orders`) e `product_id` (FK de `products`).
6. **`store_settings`**: Configurações gerais (`store_name`, `whatsapp_number`, `greeting_message`).

---

## 🔄 Fluxo de Dados Transparente (Sem Lógica Oculta)

Exemplo prático do fluxo de criação de um pedido com envio ao WhatsApp:

```text
1. Cliente escolhe os perfumes no React
    ↓
2. Clica em "Carrinho" e preenche Nome, WhatsApp e Endereço
    ↓
3. Clica em "Enviar Pedido para o WhatsApp"
    ↓
4. React dispara: POST http://localhost:5000/api/orders
    ↓
5. Express recebe na rota: backend/src/routes/ordersRoutes.js
    ↓
6. Controlador: backend/src/controllers/ordersController.js
    - Calcula o total
    - Grava na tabela 'orders'
    - Grava cada item na tabela 'order_items'
    - Monta a URL: https://api.whatsapp.com/send?phone=...&text=...
    ↓
7. Retorna JSON com o status 201 e a 'whatsapp_url'
    ↓
8. React recebe a resposta e abre o WhatsApp do cliente já com o pedido pronto!
```

---

## 🚀 Como Executar o Projeto Localmente

### 1. Iniciar o Back-End (API Node.js)
Abra um terminal na pasta `backend`:
```powershell
cd C:\Users\anjos\francisco-project\backend
npm install
node server.js
```
* O servidor iniciará em: `http://localhost:5000`
* Teste de verificação: `http://localhost:5000/api/status`

### 2. Iniciar o Front-End (React)
Abra outro terminal na pasta `frontend`:
```powershell
cd C:\Users\anjos\francisco-project\frontend
npm install
npm run dev -- --port 3000
```
* Acesse no navegador: `http://localhost:3000`

---

## 🔐 Acesso ao Painel Administrativo

Para testar o gerenciamento do catálogo no frontend:
* **Botão:** Clique no botão superior direito **`⚙️ Admin`**.
* **E-mail:** `admin@francisco.com`
* **Senha:** `admin123`

No painel você pode:
* Cadastrar novos perfumes com foto, descrição e preço;
* Ativar/desativar produtos ou marcar como destaque;
* Acompanhar os pedidos gerados e mudar seus status;
* Alterar o número do WhatsApp da loja onde os pedidos chegam.

---

## 🧪 Rotas Principais da API REST

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/api/status` | Verifica a saúde da API e status do banco de dados |
| `GET` | `/api/categories` | Lista todas as categorias |
| `GET` | `/api/products` | Lista os produtos (aceita filtros `?category_id=` e `?search=`) |
| `POST` | `/api/products` | Cadastra novo produto |
| `PUT` | `/api/products/:id` | Edita um produto existente |
| `DELETE` | `/api/products/:id` | Remove um produto |
| `POST` | `/api/orders` | Registra pedido e gera link do WhatsApp |
| `GET` | `/api/orders` | Lista todos os pedidos registrados |
| `POST` | `/api/admin/login` | Autenticação do gestor do catálogo |
| `GET` | `/api/admin/settings` | Obtém telefone e nome da loja |
| `PUT` | `/api/admin/settings` | Atualiza dados e WhatsApp da loja |

---
*Projeto FRANCISCO — Desenvolvido para apresentação acadêmica e aprendizado técnico profissional.*

