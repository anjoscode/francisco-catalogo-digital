<div align="center">

<img src="docs/assets/francisco-banner.svg" alt="FRANCISCO — Produtos &amp; Bem-Estar" width="100%">

# FRANCISCO — Catálogo Digital

**Projeto acadêmico full-stack | Desenvolvimento de Sistemas**

[![Acessar catálogo](https://img.shields.io/badge/Acessar%20catálogo-17382C?style=for-the-badge&logo=vercel&logoColor=white)](https://francisco-catalogo-digital.vercel.app/)

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-222222?style=flat-square&logo=express)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel)

[Sobre](#sobre-o-projeto) · [Tecnologias](#tecnologias) · [Como rodar](#como-rodar) · [Testes](#testes-e-qualidade) · [Autor](#autor)

</div>

> [!IMPORTANT]
> Esta apresentação descreve a [versão atual do projeto](https://github.com/anjoscode/francisco-catalogo-digital/tree/melhorias-catalogo-digital), publicada na Vercel. A branch `main` mantém código histórico enquanto a consolidação das branches permanece pendente. Para executar localmente, utilize a branch indicada nos comandos abaixo.

## Sobre o projeto

O **FRANCISCO — Catálogo Digital** é uma aplicação web full-stack desenvolvida para Francisco, revendedor de produtos da Atlântica Natural, com o objetivo de modernizar a divulgação de seus produtos, facilitar o atendimento aos clientes e organizar os pedidos.

A plataforma oferece um catálogo digital de perfumes, cuidados pessoais e produtos de bem-estar, com ferramentas de pesquisa, filtros, carrinho de compras, integração com o WhatsApp e painel administrativo.

Desenvolvido como projeto acadêmico individual do curso técnico em Desenvolvimento de Sistemas, o sistema aplica conhecimentos de programação e desenvolvimento web para solucionar uma necessidade real.

### Principais funcionalidades

- Catálogo com busca, filtros, categorias, favoritos e detalhes dos produtos.
- Consultoria de fragrâncias, vitrines editoriais e interface responsiva com temas claro e escuro.
- Carrinho com quantidades, subtotal, retirada na portaria ou entrega com endereço e consulta opcional ao ViaCEP.
- Registro de pedidos pela API e recuperação após falha de conexão; envio da mensagem confirmado pelo cliente no WhatsApp.
- Painel administrativo protegido para gerenciar produtos, categorias, pedidos, configurações e avaliações.

O checkout não exige cadastro. A entrega tem disponibilidade, valor e prazo combinados pelo WhatsApp; o ViaCEP consulta endereços, mas não calcula frete nem contrata entregadores.

**Demonstração:** [Catálogo online](https://francisco-catalogo-digital.vercel.app/) · [Painel administrativo (autenticação necessária)](https://francisco-catalogo-digital.vercel.app/admin) · [Status da API](https://francisco-catalogo-digital-q4g7.vercel.app/api/status).

## Tecnologias

| Camada | Tecnologias |
|---|---|
| Frontend | React, JavaScript, HTML, CSS e Vite |
| Backend | Node.js, Express e API REST |
| Banco de dados | MySQL e TiDB Cloud (compatível com MySQL) |
| Autenticação | JWT e bcryptjs |
| Integrações | ViaCEP e links do WhatsApp |
| Hospedagem | Vercel (frontend e API em projetos separados) |
| Qualidade e versionamento | Git, GitHub Actions, Oxlint, Playwright, axe-core e Lighthouse |

## Arquitetura

```mermaid
flowchart LR
    C[Cliente] --> F[React / Vite]
    A[Administrador] --> F
    F <-->|HTTP / JSON| B[API Express]
    B <-->|SQL| D[(MySQL / TiDB)]
    F --> V[ViaCEP]
    F --> W[WhatsApp]
```

```text
francisco-catalogo-digital/
├── frontend/          # Loja e painel administrativo
├── backend/           # API REST e regras de negócio
├── database/          # Inicialização e migrações
├── scripts/           # Auditorias e verificações
├── .github/workflows/ # Integração contínua
└── docs/              # Documentação complementar
```

## Como rodar

**Pré-requisitos:** Git, Node.js 22 (22.12 ou superior), npm e MySQL 8 para persistência local.

### 1. Clonar o projeto

```bash
git clone -b melhorias-catalogo-digital https://github.com/anjoscode/francisco-catalogo-digital.git
cd francisco-catalogo-digital
```

### 2. Configurar o backend

```bash
cd backend
npm ci
```

Crie `backend/.env` copiando `backend/.env.example`. Configure `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET` e, se necessário, `WHATSAPP_NUMBER`. Gere um segredo JWT exclusivo:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Em um banco **local novo**, execute [database/init_seguro.sql](https://github.com/anjoscode/francisco-catalogo-digital/blob/melhorias-catalogo-digital/database/init_seguro.sql) pelo cliente MySQL (por exemplo, `mysql -u root -p`, seguido de `SOURCE caminho/absoluto/database/init_seguro.sql;`). Configure um usuário próprio da aplicação no `.env` e execute, na pasta `backend`:

```bash
npm run db:check
npm run db:seed-catalog
npm run dev
```

API: http://localhost:5000/api/status.

> Não use credenciais ou banco de produção para testes. A contingência local em memória permite demonstração sem persistência, mas não substitui o MySQL. Consulte o [guia técnico](https://github.com/anjoscode/francisco-catalogo-digital/blob/melhorias-catalogo-digital/docs/GUIA-TECNICO.md#instalação-e-execução) para configuração completa, administrador e alternativas de ambiente. Nunca execute os scripts históricos `schema.sql` sobre dados existentes.

### 3. Executar o frontend

Em outro terminal, a partir da raiz do repositório:

```bash
cd frontend
npm ci
npm run dev
```

Acesse **http://localhost:5173**. O proxy do Vite encaminha `/api` ao backend local na porta 5000.

## Testes e qualidade

| Diretório | Comandos |
|---|---|
| `backend/` | `npm test` |
| `frontend/` | `npm run lint` e `npm run build` |

O GitHub Actions executa validações de código, dependências, responsividade, checkout e Lighthouse em ambiente isolado. Consulte [Actions](https://github.com/anjoscode/francisco-catalogo-digital/actions) e [validação final](https://github.com/anjoscode/francisco-catalogo-digital/blob/melhorias-catalogo-digital/docs/VALIDACAO-FINAL.md) para evidências e limitações. A auditoria não substitui testes em dispositivos reais.

## Documentação complementar

- [Guia técnico completo](https://github.com/anjoscode/francisco-catalogo-digital/blob/melhorias-catalogo-digital/docs/GUIA-TECNICO.md) — instalação avançada, arquitetura, API, banco de dados, segurança, manutenção e publicação.
- [Validação final](https://github.com/anjoscode/francisco-catalogo-digital/blob/melhorias-catalogo-digital/docs/VALIDACAO-FINAL.md) — resultados, critérios de qualidade e verificações pendentes.

## Autor

**Matheus Henrique** · [GitHub @anjoscode](https://github.com/anjoscode)

Ensino Médio integrado ao Técnico em Desenvolvimento de Sistemas — 3º ano A  
E. E. Prefeito Antônio Prátici · Projeto individual · 2026

As marcas e fotografias comerciais pertencem aos respectivos titulares. O FRANCISCO é um projeto independente de catálogo para revenda.

<div align="center">

**FRANCISCO — Tecnologia aplicada a uma necessidade real.**

</div>
