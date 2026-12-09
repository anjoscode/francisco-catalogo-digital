# Guia técnico do FRANCISCO

> Documentação detalhada preservada da versão acadêmica anterior. Para a apresentação rápida, consulte o [README](../README.md). Para resultados recentes e limitações, consulte [Validação final](VALIDACAO-FINAL.md). Algumas seções registram etapas históricas do desenvolvimento.


<div align="center">

# FRANCISCO

### Produtos & Bem-Estar

**Catálogo digital de produtos da Atlântica Natural**

Uma experiência digital que conecta perfumaria, cuidados pessoais e bem-estar, facilitando a descoberta de produtos, a realização de pedidos e o gerenciamento do catálogo.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Frontend-646CFF?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=flat-square&logo=mysql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

![Status](https://img.shields.io/badge/Status-Demonstra%C3%A7%C3%A3o%20online-17382C?style=flat-square)
![Projeto](https://img.shields.io/badge/Projeto-Acadêmico-17382C?style=flat-square)

[**Acessar o catálogo**](https://francisco-catalogo-digital.vercel.app) · [Painel administrativo](https://francisco-catalogo-digital.vercel.app/admin) · [Status da API](https://francisco-catalogo-digital-q4g7.vercel.app/api/status)

[Sobre](#sobre-o-projeto) •
[Funcionalidades](#funcionalidades) •
[Tecnologias](#tecnologias) •
[Arquitetura](#arquitetura) •
[Instalação](#instalação-e-execução) •
[API](#documentação-da-api) •
[Roadmap](#roadmap-e-critérios-de-entrega)

</div>

---

## Sobre o projeto

O **FRANCISCO — Produtos & Bem-Estar** é uma aplicação web full-stack desenvolvida para facilitar a divulgação e comercialização de perfumes, produtos de cuidados pessoais e bem-estar da Atlântica Natural.

O projeto surgiu de uma necessidade real: oferecer uma solução digital para auxiliar um revendedor na apresentação de seus produtos, no atendimento aos clientes e na organização dos pedidos.

A plataforma reúne um catálogo digital, ferramentas de pesquisa, carrinho de compras, integração com o WhatsApp e uma área administrativa para gerenciamento da loja.

Além de sua finalidade comercial, o projeto foi desenvolvido como trabalho individual do 3º ano A do Ensino Médio integrado ao curso técnico em Desenvolvimento de Sistemas da E. E. Prefeito Antônio Prátici, aplicando conhecimentos de programação, desenvolvimento web, banco de dados, engenharia de software e experiência do usuário.

## Demonstração online

| Ambiente | Endereço |
|---|---|
| Catálogo | [Abrir FRANCISCO](https://francisco-catalogo-digital.vercel.app) |
| Administração | [Painel administrativo](https://francisco-catalogo-digital.vercel.app/admin) |
| API REST | [Status da API](https://francisco-catalogo-digital-q4g7.vercel.app/api/status) |

Frontend React e backend Express publicados separadamente na Vercel, com persistência em TiDB Cloud (compatível com MySQL). A versão de demonstração utiliza a branch `melhorias-catalogo-digital`.

**Referência da versão publicada em 04/12/2026.** A API apresentou 169 produtos em seis categorias com MySQL ativo. A listagem de pedidos sem autenticação respondeu com HTTP 401.

### Roteiro para apresentação

1. Abra o catálogo público. Pesquise uma fragrância, use o filtro de categoria e abra os detalhes de um produto.
2. Adicione um item ao carrinho. Mostre a retirada na portaria e alterne para entrega para ver os campos de endereço. Na produção, encerre a demonstração antes de registrar o pedido.
3. Em ambiente isolado, demonstre a finalização, a recuperação de pedido e a lista administrativa com dados fictícios. No site público, apresente a tela de acesso ao painel.
4. Abra uma URL inexistente no domínio do catálogo. A página 404 oferece um link para voltar à loja.
5. Use os [checks integrados do PR #2](https://github.com/anjoscode/francisco-catalogo-digital/pull/2/checks) como referência para os testes já executados.

## Objetivos

- Digitalizar a apresentação dos produtos comercializados.
- Facilitar a consulta de fragrâncias e produtos de bem-estar.
- Simplificar a preparação de pedidos pelo WhatsApp.
- Centralizar informações de produtos, categorias e pedidos.
- Facilitar a administração do catálogo pelo revendedor.
- Desenvolver uma aplicação responsiva, intuitiva e de fácil manutenção.
- Aplicar boas práticas de desenvolvimento de software em um contexto real.

## Funcionalidades

### Catálogo digital

- Página inicial com apresentação da loja.
- Produtos organizados por categorias.
- Pesquisa de produtos.
- Exibição de fotografias, descrições e preços.
- Visualização de detalhes dos produtos.
- Seleção de produtos em destaque.
- Consultoria de produtos e agrupamento de fragrâncias por volume.
- Favoritos, filtros por características aromáticas e carregamento progressivo.
- Avaliações de clientes sujeitas à moderação.
- Atalhos de navegação móvel.
- Interface responsiva.
- Alternância entre temas claro e escuro.

### Experiência de compra

- Adição e remoção de produtos no carrinho.
- Alteração de quantidades.
- Cálculo dos valores do pedido.
- Persistência do carrinho no navegador.
- Checkout sem cadastro, com retirada na portaria ou entrega em domicílio.
- Consulta opcional de CEP por ViaCEP e preenchimento manual do endereço.
- Recuperação de pedidos com a mesma chave de envio após falha de conexão.
- Preparação de pedidos para envio pelo WhatsApp.

Ao finalizar, a API valida os produtos ativos, as quantidades e os preços no banco. O cliente vê o número do pedido registrado e abre o WhatsApp do Revendedor por uma ação explícita. O próprio cliente envia a mensagem.

- **Retirada no local** é a opção inicial. A retirada ocorre na portaria do Condomínio Ipês, Av. Papa João Paulo, 5444, Vila Aeroporto. Nenhum endereço residencial é solicitado. Confirme o horário pelo WhatsApp.
- **Entrega em domicílio** exige CEP, rua ou avenida, número, bairro, cidade e UF. Complemento e referência são opcionais. A busca de CEP apenas sugere campos e o endereço pode ser preenchido ou corrigido manualmente. Disponibilidade, valor e prazo são combinados pelo WhatsApp. O total exibido representa os produtos.
- **Pagamento** pode ser PIX, cartão ou dinheiro. Em dinheiro, indique se precisa de troco e para quanto. As condições da entrega são confirmadas com o revendedor.
- **Recuperação** mantém a chave da tentativa na sessão do navegador. Se a conexão falhar, use **Consultar se o pedido foi registrado**. A API responde com o mesmo pedido se já tiver sido gravado. Evite divulgar a chave, que permite recuperar os dados da tentativa.

### Conta do cliente

- Cadastro de usuários.
- Autenticação por e-mail e senha.
- Consulta do perfil autenticado.
- Reutilização de informações do cliente durante o pedido.

### Painel administrativo

- Interface dedicada de administração.
- Autenticação administrativa.
- Gerenciamento de produtos.
- Gerenciamento de categorias.
- Atualização de preços e disponibilidade.
- Consulta e gerenciamento de pedidos.
- Alteração da situação dos pedidos.
- Configurações gerais da loja.
- Configuração do número de atendimento pelo WhatsApp.

O painel inclui gráficos de pedidos e disponibilidade, além de moderação de avaliações. Os fluxos administrativos completos ainda estão em validação.

## Categorias de produtos

O catálogo contempla diferentes linhas comercializadas pela revenda:

| Categoria | Produtos |
|---|---|
| Perfumaria masculina | Fragrâncias masculinas Bortoletto |
| Perfumaria feminina | Fragrâncias femininas Bortoletto |
| Cuidados pessoais | Produtos de higiene e cuidados pessoais |
| Bem-estar | Produtos de cuidado corporal |
| Massagem e alívio | Linha Geoflex |
| Saúde e cafés | Linha de cafés Marita |

A disponibilidade e os preços dos produtos são definidos pela revenda.

## Identidade visual

A interface foi concebida para transmitir sofisticação, naturalidade e acolhimento, preservando a identidade própria do FRANCISCO.

A direção visual utiliza:

- Verde profundo como cor principal.
- Tons de creme e marfim.
- Detalhes dourados discretos.
- Tipografia elegante e legível.
- Fotografias dos produtos em destaque.
- Componentes consistentes.
- Navegação intuitiva.
- Layouts adaptáveis a diferentes dispositivos.

A experiência visual busca equilibrar estética, funcionalidade, acessibilidade e desempenho.

## Tecnologias

### Frontend

| Tecnologia | Finalidade |
|---|---|
| React 19 | Construção da interface e componentes reutilizáveis |
| JavaScript | Lógica e interatividade |
| Vite | Ambiente de desenvolvimento e build |
| HTML5 | Estrutura semântica |
| CSS3 | Estilização, responsividade e temas |
| LocalStorage | Persistência local do carrinho e preferências |

### Backend

| Tecnologia | Finalidade |
|---|---|
| Node.js | Ambiente de execução JavaScript |
| Express 5 | Desenvolvimento da API REST |
| mysql2 | Comunicação com o MySQL |
| JSON Web Token | Autenticação |
| bcryptjs | Hash e verificação de senhas |
| dotenv | Configuração de variáveis de ambiente |
| CORS | Controle de comunicação entre origens |

### Banco de dados e ferramentas

| Tecnologia | Finalidade |
|---|---|
| MySQL / TiDB Cloud | Persistência relacional local e na nuvem |
| Vercel | Hospedagem do frontend e da API |
| GitHub Actions | Validação automatizada |
| Git | Controle de versão |
| GitHub | Hospedagem do repositório |
| Visual Studio Code | Ambiente de desenvolvimento |
| Oxlint | Análise estática do frontend |
| Node.js --watch | Reinicialização do backend durante o desenvolvimento |

## Arquitetura

A aplicação utiliza uma arquitetura cliente-servidor, com separação de responsabilidades entre interface, API e persistência de dados.

```mermaid
flowchart TD
    C[Cliente] --> F[Frontend React]
    A[Administrador] --> P[Painel administrativo]
    P --> F
    F <-->|HTTP e JSON| B[API REST - Express]
    B --> R[Rotas]
    R --> CT[Controllers]
    CT --> DB[MySQL]
    CT -.-> M[Contingência em memória]
    F --> W[WhatsApp]
```

### Camadas da aplicação

**Apresentação**

Responsável pela interface, navegação, pesquisa, visualização dos produtos, carrinho e painel administrativo.

**Aplicação**

Responsável pelo processamento das requisições HTTP, autenticação, regras de negócio e gerenciamento dos dados.

**Persistência**

Responsável pelo armazenamento relacional de produtos, categorias, usuários, pedidos e configurações.

A aplicação também possui um mecanismo de contingência em memória para demonstração local quando a conexão inicial com o MySQL não está disponível.

Esse mecanismo não substitui um banco de dados persistente em produção.

## Estrutura do projeto

Estrutura simplificada dos principais arquivos e diretórios:

```text
francisco-catalogo-digital/
│
├── backend/
│   ├── database/
│   │   └── schema.sql
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   └── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── database/
│   └── schema.sql
│
├── frontend/
│   ├── public/
│   │   └── images/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AdminPage.jsx
│   │   │   ├── AuthModal.jsx
│   │   │   ├── CategoryFilter.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── OrderDrawer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductQuickView.jsx
│   │   │   ├── ProductAssistantModal.jsx
│   │   │   └── StorefrontHome.jsx
│   │   ├── config/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Storefront.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

## Modelagem do banco de dados

O projeto utiliza o MySQL como banco de dados relacional.

As principais entidades são:

| Tabela | Responsabilidade |
|---|---|
| `categories` | Armazenamento das categorias |
| `products` | Informações dos produtos |
| `users` | Contas de usuários |
| `administrators` | Dados de administradores |
| `orders` | Registro dos pedidos |
| `order_items` | Produtos e quantidades de cada pedido |
| `store_settings` | Configurações gerais da loja |
| `order_checkout` | Modalidade, endereço estruturado quando aplicável e recuperação de pedidos |
| `product_reviews` | Avaliações de clientes e situação da moderação |

### Relacionamentos

```mermaid
erDiagram
    CATEGORIES ||--o{ PRODUCTS : classifica
    PRODUCTS ||--o{ ORDER_ITEMS : compoe
    ORDERS ||--o{ ORDER_ITEMS : possui

    CATEGORIES {
        int id PK
        varchar name
        varchar slug
    }

    PRODUCTS {
        int id PK
        int category_id FK
        varchar name
        text description
        decimal price
        varchar image_url
        boolean is_featured
        boolean is_active
    }

    ORDERS {
        int id PK
        varchar customer_name
        varchar customer_phone
        text delivery_address
        decimal total_amount
        varchar status
    }

    ORDER_ITEMS {
        int id PK
        int order_id FK
        int product_id FK
        varchar product_name
        decimal unit_price
        int quantity
    }
```

Arquivos SQL disponíveis:

- [`database/init_seguro.sql`](../database/init_seguro.sql) — inicialização aditiva recomendada, com oito tabelas e sem dados fictícios.
- [`database/migrations/001_product_reviews.sql`](../database/migrations/001_product_reviews.sql) — migração aditiva de avaliações para instalações anteriores.
- [`database/schema.sql`](../database/schema.sql) e [`backend/database/schema.sql`](../backend/database/schema.sql) — scripts históricos destrutivos, não indicados para bancos em uso.

> [!WARNING]
> Os dois arquivos históricos `schema.sql` contêm comandos `DROP TABLE`. Não os execute sobre o banco da loja. Utilize a inicialização aditiva, faça backup de bancos existentes e revise a estrutura antes de aplicar migrações. `CREATE TABLE IF NOT EXISTS` não atualiza automaticamente colunas de tabelas antigas.

## Fluxo de um pedido

```mermaid
sequenceDiagram
    actor Cliente
    participant React as Frontend React
    participant API as API Express
    participant DB as MySQL
    participant WA as WhatsApp

    Cliente->>React: Seleciona os produtos
    Cliente->>React: Preenche os dados do pedido
    React->>API: POST /api/orders
    API->>DB: Registra pedido e itens
    DB-->>API: Retorna resultado
    API-->>React: Retorna dados do pedido
    React->>WA: Abre mensagem preparada
    Cliente->>WA: Confirma o envio
```

O diagrama representa o fluxo esperado quando a API e o banco estão operacionais.

O backend valida e registra o pedido antes de preparar o link. A abertura do WhatsApp não confirma o envio da mensagem, o pagamento nem a retirada.

## Instalação e execução

### Pré-requisitos

Antes de executar o projeto, instale:

- Node.js 22.12 ou superior, preferencialmente uma versão LTS compatível com o Vite.
- npm.
- MySQL 8 ou superior.
- Git.
- Visual Studio Code ou outro editor de código.

### 1. Clonar o repositório

```bash
git clone -b melhorias-catalogo-digital https://github.com/anjoscode/francisco-catalogo-digital.git

cd francisco-catalogo-digital
```

### 2. Configurar o backend

Entre no diretório do backend:

```bash
cd backend
npm ci
```

Crie um arquivo `.env` utilizando o arquivo `.env.example` como referência.

No PowerShell:

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

No Linux ou macOS:

```bash
test -f .env || cp .env.example .env
```

Configure as variáveis de acordo com seu ambiente:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=francisco_catalog

JWT_SECRET=seu_segredo_gerado_localmente

STORE_NAME="FRANCISCO - Produtos & Bem-Estar"
WHATSAPP_NUMBER=
```

Para gerar um segredo JWT aleatório:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Utilize o resultado como valor de `JWT_SECRET`.

Nunca compartilhe ou versione o arquivo `.env`.

### 3. Configurar o MySQL

Inicie o serviço MySQL. Para uma instalação nova, utilize o cliente MySQL com uma conta administrativa local e senha solicitada interativamente (`mysql -u root -p`, ou o caminho completo do executável). No cliente MySQL, execute `SOURCE` com o caminho absoluto do arquivo `database/init_seguro.sql`. O script cria o banco `francisco_catalog` e as tabelas iniciais sem apagar registros nem cadastrar pedidos de demonstração. A API aplica as migrações aditivas ao conectar. Em Windows, utilize barras `/` no caminho.

Configure no `.env` um usuário próprio da aplicação com as permissões necessárias sobre esse banco, evitando utilizar root como usuário da API. Preserve as variáveis já existentes e nunca forneça senhas como argumentos de linha de comando.

No diretório `backend`, execute:

```bash
npm run db:check
npm run db:seed-catalog
```

O diagnóstico consulta a estrutura e as contagens. A carga inicial do catálogo deve preservar os produtos existentes; revise o resultado. Para provisionar um administrador permanente, configure localmente `FRANCISCO_ADMIN_NAME`, `FRANCISCO_ADMIN_EMAIL` e `FRANCISCO_LOCAL_ADMIN_PASSWORD_HASH` (hash bcrypt com custo de 10 a 14, gerado por procedimento local seguro, sem senha em texto claro no repositório). Em seguida, execute `npm run db:bootstrap-admin`. O comando não redefine a senha de contas já existentes. Use uma senha administrativa forte e distinta da senha do MySQL.

Antes de operar comercialmente, confirme a conexão em `/api/status`, teste o login, configure o WhatsApp pelo painel e valide a persistência depois de reiniciar a API. Faça backup antes de qualquer migração em um banco existente.

### 4. Executar o backend

```bash
npm run dev
```

Ou:

```bash
npm start
```

A API estará disponível, por padrão, em:

```text
http://localhost:5000
```

Para verificar a comunicação com o servidor:

```text
http://localhost:5000/api/status
```

A resposta informa o estado da API e o modo de armazenamento utilizado.

### 5. Executar o frontend

Abra um segundo terminal na raiz do projeto:

```bash
cd frontend
npm ci
npm run dev
```

Acesse:

```text
http://localhost:5173
```

Caso a porta esteja ocupada, consulte o endereço informado pelo Vite no terminal.

### Endereços locais

| Serviço | Endereço |
|---|---|
| Catálogo digital | http://localhost:5173 |
| Painel administrativo | http://localhost:5173/admin |
| API REST | http://localhost:5000/api |
| Status da API | http://localhost:5000/api/status |

## Variáveis de ambiente

### Backend

| Variável | Descrição |
|---|---|
| `PORT` | Porta do servidor Express |
| `DB_HOST` | Endereço do servidor MySQL |
| `DB_PORT` | Porta do MySQL |
| `DB_USER` | Usuário do banco de dados |
| `DB_PASSWORD` | Senha do banco de dados |
| `DB_NAME` | Nome do banco de dados |
| `JWT_SECRET` | Segredo utilizado na autenticação |
| `STORE_NAME` | Nome da loja |
| `WHATSAPP_NUMBER` | Número de atendimento |
| `DB_SSL` | Ativa TLS verificado para conexão remota |
| `DB_SSL_CA` | Certificado CA opcional |
| `CORS_ORIGINS` | Origens autorizadas, separadas por vírgula |

### Frontend

O frontend usa `VITE_API_BASE_URL` para definir a URL da API. Sem essa variável, utiliza `/api`, encaminhado pelo proxy Vite no desenvolvimento. `VITE_WHATSAPP_NUMBER` é uma alternativa ao número configurado pela loja.

Exemplo de configuração em `frontend/.env`:

```env
VITE_API_BASE_URL=/api
VITE_WHATSAPP_NUMBER=
```

O número deve ser informado somente com dígitos, incluindo o código do país e o DDD.

Variáveis com prefixo `VITE_` podem ficar disponíveis no código entregue ao navegador. Nunca armazene senhas, tokens secretos ou credenciais nessas variáveis.

## Documentação da API

URL base no ambiente de desenvolvimento:

```text
http://localhost:5000/api
```

### Status

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/status` | Consulta o estado da API |

### Autenticação

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/auth/register` | Cadastra um cliente |
| POST | `/auth/login` | Autentica um usuário |
| GET | `/auth/me` | Consulta o perfil autenticado |
| POST | `/admin/login` | Autenticação administrativa |

### Produtos

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/products` | Lista os produtos |
| GET | `/products/:id` | Consulta um produto |
| POST | `/products` | Cadastra um produto |
| PUT | `/products/:id` | Atualiza um produto |
| DELETE | `/products/:id` | Remove um produto |

Parâmetros de consulta disponíveis:

```text
GET /api/products?category_id=1
GET /api/products?search=fortune
```

### Categorias

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/categories` | Lista as categorias |
| POST | `/categories` | Cadastra uma categoria |
| DELETE | `/categories/:id` | Remove uma categoria |

### Pedidos

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/orders` | Registra um pedido |
| GET | `/orders` | Lista os pedidos (administrador) |
| GET | `/orders/:id/items` | Consulta itens do pedido (administrador) |
| PATCH | `/orders/:id/status` | Atualiza a situação de um pedido |

### Configurações

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/admin/settings` | Consulta as configurações |
| PUT | `/admin/settings` | Atualiza as configurações |

> As operações administrativas exigem autorização por JWT. A rejeição de acesso anônimo à moderação foi verificada; a cobertura completa das permissões permanece em validação.

### Avaliações de produtos

| Método | Endpoint | Acesso |
|---|---|---|
| GET | `/reviews/products/:id` | Público: avaliações aprovadas e média |
| PUT | `/reviews/products/:id` | Cliente autenticado: nota e comentário |
| GET | `/reviews/moderation?status=pending` | Administrador: fila de moderação |
| PATCH | `/reviews/moderation/:id` | Administrador: aprovar ou rejeitar |

### Habilitação das avaliações no MySQL

A inicialização segura já inclui a tabela `product_reviews`. Para instalações anteriores, verifique primeiro se a tabela existe. Somente se estiver ausente, confirme que `products` e `users` possuem chaves primárias compatíveis, faça backup e execute [001_product_reviews.sql](../database/migrations/001_product_reviews.sql) no banco selecionado.

A migração cria uma tabela adicional sem apagar registros existentes. Não execute novamente os scripts completos de inicialização para habilitar avaliações. O modo de contingência em memória não aceita avaliações, para evitar perda de registros.

As avaliações ficam pendentes até aprovação administrativa. O sistema não apresenta avaliações fictícias nem comprova compra realizada. A consulta pública de avaliações já foi validada no TiDB Cloud; envio e moderação autenticados ainda precisam de teste completo.

## Integração com o WhatsApp

O sistema utiliza a integração por link para preparar uma mensagem de atendimento contendo os produtos selecionados e as informações do pedido.

O número de atendimento pode ser configurado pela administração da loja.

Formato utilizado:

```text
https://wa.me/NUMERO?text=MENSAGEM
```

A aplicação não utiliza a API oficial do WhatsApp Business para envio automatizado de mensagens.

O cliente deve revisar e confirmar o envio no próprio WhatsApp.

## Acesso administrativo

O painel pode ser acessado em:

```text
http://localhost:5173/admin
```

As credenciais devem ser configuradas no ambiente local.

Senhas administrativas não são disponibilizadas neste README.

Caso seja necessário recuperar o acesso, utilize um procedimento seguro de redefinição de senha com armazenamento por hash.

## Qualidade de código

O desenvolvimento prioriza:

- Separação de responsabilidades.
- Componentes reutilizáveis.
- Nomenclatura clara.
- Organização dos arquivos.
- Legibilidade.
- Manutenibilidade.
- Tratamento de erros.
- Versionamento incremental.
- Redução de duplicidades.
- Evolução contínua da arquitetura.

### Comandos disponíveis

Frontend:

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

Backend:

```bash
npm run dev
npm start
npm test
npm run db:check
npm run db:seed-catalog
npm run db:bootstrap-admin
npm run db:import-new-products
```

O último comando valida o manifesto sem inserir registros. Confira categorias, preços de referência, imagens e duplicidades antes de executar `npm run db:import-new-products -- --apply`. O lote aprovado para a demonstração preserva os produtos existentes e permite deixar vazia a foto que ainda não foi confirmada.

### Build de produção

No diretório `frontend`:

```bash
npm run build
```

Os arquivos gerados estarão no diretório:

```text
frontend/dist/
```

Para visualizar o build localmente:

```bash
npm run preview
```

A publicação exige também a configuração da API, do banco de dados e das URLs utilizadas pelo frontend.

### Teste em celular na rede local

Com o backend em execução na porta 5000, execute no diretório frontend:

```bash
npm run dev -- --host 0.0.0.0
```

No celular conectado à mesma rede Wi-Fi, abra o endereço Network informado pelo Vite. O proxy encaminha as chamadas /api ao backend do computador. Se necessário, permita o acesso ao Vite no firewall apenas em redes privadas confiáveis. Não exponha o servidor de desenvolvimento à internet.

Em produção, configure VITE_API_BASE_URL ou encaminhe /api ao backend por um proxy reverso HTTPS. Configure as origens permitidas no backend. Reinicie o Vite depois de alterar a configuração.

## Publicação na Vercel

A hospedagem utiliza dois projetos vinculados ao mesmo repositório:

| Projeto | Diretório raiz | Framework |
|---|---|---|
| `francisco-catalogo-digital` | `frontend` | Vite |
| `francisco-catalogo-digital-q4g7` | `backend` | Express |

Configure `VITE_API_BASE_URL` no frontend com a URL HTTPS da API seguida de `/api`. No backend, configure as variáveis do banco, JWT e origens permitidas. O TiDB utiliza conexão TLS com verificação de certificado. A API exige banco conectado na Vercel; não utiliza contingência em produção. O arquivo `frontend/vercel.json` permite acesso direto à rota administrativa.

Mantenha credenciais apenas nas configurações privadas do ambiente. O plano Hobby da Vercel é destinado a uso pessoal ou não comercial. Para a demonstração acadêmica, confira os limites publicados e as regras vigentes da infraestrutura. [Plano Hobby da Vercel](https://vercel.com/docs/plans/hobby).

## Feature flag de contas de clientes

Por padrão, cadastro, login de clientes e envio de avaliações estão desativados. A navegação, favoritos locais e pedidos via WhatsApp continuam públicos. O login administrativo e a leitura de avaliações aprovadas permanecem disponíveis. Nenhuma conta existente é apagada.

Para reativar, configure `ENABLE_CUSTOMER_ACCOUNTS=true` no backend e publique a API novamente. O frontend consulta `GET /api/features` para ajustar a interface; a API aplica a restrição independentemente da interface. Sem resposta válida da API, as contas permanecem ocultas.

## Segurança e privacidade

O projeto utiliza mecanismos de autenticação por JWT e hash de senhas com bcryptjs.

Antes da disponibilização pública, devem ser concluídas e validadas as seguintes medidas:

- Autorização das operações administrativas.
- Proteção dos dados pessoais dos clientes.
- Validação dos dados recebidos pela API.
- Validação dos preços no servidor.
- Integridade das operações de criação de pedidos.
- Configuração adequada de CORS.
- Utilização de HTTPS.
- Proteção das credenciais.
- Revisão das dependências.
- Backups do banco de dados.
- Adequação às obrigações aplicáveis da LGPD.

> [!IMPORTANT]
> A aplicação está publicada para demonstração acadêmica e permanece em validação. A existência de autenticação não garante, por si só, a segurança de todas as rotas. Não utilize o ambiente de demonstração para armazenar dados reais de clientes antes da validação das medidas de segurança.

## Testes e desempenho

A estratégia de qualidade contempla:

- Testes de integração entre frontend e backend.
- Validação das operações do banco de dados.
- Testes da experiência de compra.
- Testes de pesquisa e filtros.
- Validação do painel administrativo.
- Testes de responsividade.
- Verificação de imagens indisponíveis.
- Análise de acessibilidade.
- Testes automatizados com Playwright.
- Auditorias de desempenho com Lighthouse.

Playwright e Lighthouse integram a estratégia de validação e melhoria contínua. A execução e os resultados devem ser registrados conforme sua implementação.

### Metas de qualidade

| Indicador | Meta |
|---|---|
| Lighthouse Performance | 90+ |
| Lighthouse Accessibility | 90+ |
| Lighthouse Best Practices | 90+ |
| Lighthouse SEO | 90+ |
| LCP | Até 2,5 segundos |
| INP | Até 200 milissegundos |
| CLS | Até 0,1 |

Os indicadores representam metas de desenvolvimento. As pontuações isoladas registradas em 05/12/2026 e o roteiro de validação comercial estão em [Validação final](VALIDACAO-FINAL.md). O workflow Lighthouse exige o piso de 90 em cada categoria no mobile e desktop; a medição não representa produção. Para checar o domínio publicado sem alterar dados, execute `node scripts/verificar-producao.cjs` com Node.js 22.

## Roadmap e critérios de entrega

Os itens marcados indicam implementação no código, não aprovação em testes de integração.

### Implementação existente

- [x] Catálogo, pesquisa, filtros, favoritos e carregamento progressivo.
- [x] Home com campanhas editoriais e temas claro e escuro.
- [x] Consultoria de produtos com agrupamento de fragrâncias por volume.
- [x] Navegação móvel com atalhos.
- [x] Detalhes de produtos e galeria.
- [x] Gestão administrativa de produtos, categorias, pedidos e configurações.
- [x] Gráficos de pedidos e disponibilidade com visualizações alternativas.
- [x] API e interface de avaliações com moderação.
- [x] Validações de autenticação e preços no servidor.

### Validação obrigatória antes da entrega

- [ ] Executar build do frontend e testes do backend; registrar resultados.
- [ ] Verificar login, logout e rejeição de acessos administrativos não autorizados.
- [ ] Testar pesquisa, filtros, favoritos, carregamento progressivo e detalhes no celular.
- [ ] Testar consultoria com as variantes de 15 ml e 100 ml.
- [ ] Verificar carrinho, quantidades, total e mensagem do pedido por WhatsApp.
- [x] Confirmar conexão MySQL na hospedagem e consulta de produtos e categorias.
- [ ] Validar persistência de pedidos após reinicialização.
- [x] Confirmar consulta pública de avaliações e bloqueio da moderação anônima.
- [ ] Testar envio, aprovação e rejeição de avaliações autenticadas.
- [ ] Verificar CRUD administrativo, gráficos e estados de erro com dados persistentes.
- [ ] Registrar evidências de testes e limitações para apresentação acadêmica.

### Acabamento e publicação comercial

- [ ] Revisar imagens, ícones, contraste e responsividade dos dois temas.
- [ ] Conferir embalagens e preços dos 12 cadastros candidatos em `database/pending/novos-produtos-atlantica.json` antes do cadastro.
- [ ] Completar perfis olfativos somente com informações verificadas.
- [x] Configurar URLs HTTPS de produção.
- [ ] Configurar WhatsApp comercial definitivo e backups.
- [ ] Revisar credenciais, dependências, privacidade e autorizações.
- [ ] Executar auditorias de desempenho e acessibilidade.
- [ ] Validar a versão comercial com o revendedor.

**Atenção:** o modo de contingência contém pedidos demonstrativos e não garante persistência. Não deve ser utilizado como ambiente comercial. Não executar scripts destrutivos de inicialização em um banco com dados existentes.

## Contexto acadêmico

| Informação | Detalhe |
|---|---|
| Escola | E. E. Prefeito Antônio Prátici |
| Estudante | Matheus Henrique |
| Turma | 3º ano A |
| Formação | Ensino Médio integrado ao Técnico em Desenvolvimento de Sistemas |
| Modalidade | Projeto individual |
| Área | Desenvolvimento Full-Stack |
| Tema | Catálogo digital de revenda |
| Ano | 2026 |

O desenvolvimento integra conhecimentos de:

- Lógica de programação.
- Desenvolvimento frontend e backend.
- Programação web.
- APIs REST.
- Banco de dados relacionais.
- Modelagem de sistemas.
- Engenharia de software.
- Experiência do usuário.
- Segurança da informação.
- Controle de versão.
- Testes de software.

## Direitos e atribuições

O Catálogo Digital do Francisco é um projeto independente de catálogo digital para revenda.

As marcas Atlântica Natural, Bortoletto, Geoflex e Marita, assim como seus respectivos nomes, embalagens e identidades visuais, pertencem aos seus titulares.

A utilização das fotografias e materiais comerciais deve respeitar as permissões e os direitos dos respectivos proprietários.

## Autor

**Matheus Henrique**

Estudante do 3º ano A do Ensino Médio integrado ao curso técnico em Desenvolvimento de Sistemas.

**Escola:** E. E. Prefeito Antônio Prátici.

[![GitHub](https://img.shields.io/badge/GitHub-anjoscode-181717?style=flat-square&logo=github)](https://github.com/anjoscode)

---

<div align="center">

**FRANCISCO - Produtos & Bem-Estar**

Tecnologia aplicada a uma necessidade real.

Desenvolvido com React, Node.js, Express e MySQL.

2026

</div>


## Retirada e auditorias

- Retirada na portaria do Condomínio Ipês, Av. Papa João Paulo, 5444, Vila Aeroporto. Confirme o horário pelo WhatsApp do Revendedor.
- Estoque físico e encomendas não foram implementados: aguardam definição comercial. Ativo/inativo é uma situação de publicação, não uma quantidade em estoque.
- Os novos produtos em `database/pending/` não devem ser publicados antes da aprovação de preço, fotografia e disponibilidade pelo revendedor.
- As auditorias responsiva e Lighthouse utilizam um servidor local isolado (`scripts/servidor-auditoria.cjs`) com dados de teste, sem pedidos ou conexão com a base comercial. As pontuações não representam produção.
- A auditoria de dependências e a validação do build são executadas no GitHub Actions. Antes da publicação comercial, valide as credenciais e a configuração do contato, além do plano de hospedagem.

### Catálogo da apresentação escolar

Em 03/12/2026 foram autorizados 16 novos produtos ativos para demonstração, com preços públicos de referência e sem inventar quantidades em estoque. O manifesto rastreável está em `backend/src/config/demoCatalog.json`. No fallback local, os produtos são acrescentados automaticamente. No MySQL, a variável `FRANCISCO_IMPORT_DEMO_CATALOG=true` habilita uma migração única, transacional, sem sobrescrever produtos existentes. Fotografias não confirmadas ficam vazias, e não são substituídas por embalagens sintéticas. Não há promessa de estoque ou confirmação de compra. O kit tem preço pela soma de seus componentes.


## Atualização do checkout

A rota `POST /api/orders` aceita `fulfillment_method` igual a `pickup` ou `delivery`. Para entrega, envie `address` com `postal_code`, `street`, `number`, `district`, `city` e `state`. Os campos `complement` e `reference` são opcionais. Para retirada, a API usa o endereço fixo. A versão anterior do frontend, que só oferecia retirada, continua aceitando o contrato sem modalidade. Clientes atualizados enviam um UUID aleatório em `request_key`. `POST /api/orders/recover` recebe a mesma chave no corpo e devolve a confirmação original quando o pedido já foi registrado.

A migração [002_order_checkout.sql](../backend/database/migrations/002_order_checkout.sql) cria a tabela auxiliar com chave de envio única. A API também acrescenta as colunas de pagamento ausentes em instalações antigas. As informações são gravadas em uma transação junto com os itens. Pedidos antigos permanecem com modalidade desconhecida e aparecem como tal no painel.

### Publicação e verificação

1. Confirme o backup do banco e aplique a migração aditiva antes da publicação do frontend. A conta que aplica a migração precisa de permissão para criar tabelas e acrescentar colunas. O ambiente de teste deve usar um banco descartável.
2. Confira `WHATSAPP_NUMBER` no backend e o número público em `GET /api/admin/settings`. A configuração salva pelo administrador tem prioridade. Alterações do número são feitas pelo painel administrativo.
3. Publique e verifique a API primeiro. Verifique `GET /api/status`, `GET /api/products` e CORS para a origem do catálogo. Depois publique o frontend no endereço acadêmico existente. Use ambiente isolado para registrar pedidos de teste.
4. Para testar no Samsung Internet, abra a versão de teste num Android. Confira os temas claro e escuro da loja com o modo escuro automático do navegador ativado e desativado. Em **Meu Pedido**, teste a rolagem, teclado, autofill, retirada sem endereço, entrega com CEP e com digitação manual. Desconecte a rede após o envio, reconecte e consulte o pedido. Abra o link preparado e confira endereço, modalidade e resumo sem enviar mensagem real. Os testes Chromium, Firefox e WebKit são complementares.


### Privacidade, recuperação e manutenção

O checkout registra os dados informados para atender o pedido. O endereço é solicitado para entrega. A consulta opcional ao ViaCEP usa o CEP informado. Ao abrir o WhatsApp, o cliente pode conferir a mensagem com os dados do pedido antes de enviá-la. A chave de recuperação fica no navegador durante a sessão e deve ser tratada como confidencial.

Antes de uso comercial, o responsável precisa definir o canal de atendimento aos titulares, a identificação do responsável pelo tratamento, os prazos de retenção e descarte e quem pode acessar pedidos e backups. O aviso do checkout descreve o fluxo técnico atual.

- Confira o plano e os snapshots disponíveis na aba de backups do cluster no TiDB Cloud. A documentação informa retenção de um dia para a modalidade Starter gratuita. O plano e os snapshots efetivos do projeto devem ser confirmados no console. [Backups do TiDB Cloud](https://docs.pingcap.com/tidbcloud/backup-and-restore-serverless/)
- Antes de uma migração, confirme a existência de um ponto de recuperação e registre o horário, a versão publicada e a configuração aplicável. Mantenha cópias e acessos em local privado e com permissões restritas.
- Restaure somente em um cluster isolado autorizado. Valide contagens, relacionamentos, migrações e fluxos com dados de teste antes de decidir qualquer intervenção em produção. Se o plano atual não permitir restauração isolada sem custos, registre a limitação.
- Para regressões de publicação, use o rollback da Vercel para o último deployment compatível. Valide o contrato entre API e frontend e confirme o domínio público pelo painel. Rollback de deployment não reverte alterações no banco. [Rollback na Vercel](https://vercel.com/docs/deployments/instant-rollback)
- Para recuperar configurações, confirme o ambiente e compare nomes e escopos das variáveis no painel da Vercel. Revise o WhatsApp pelo painel da loja e confirme o valor público na API. Evite salvar credenciais em arquivos de recuperação versionados.
