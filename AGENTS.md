# FRANCISCO

Catálogo de perfumes, cosméticos e produtos de bem-estar da Atlântica Natural, apresentado como projeto acadêmico. Preserve a experiência aprovada no catálogo e a segurança do painel administrativo.

## Estrutura e execução

- `frontend/` contém React, Vite, CSS, a loja e o painel `/admin`.
- `backend/` contém Express, API REST, validações e integração com MySQL/TiDB.
- `database/` contém inicialização segura e migrações de dados. `backend/database/migrations/` contém migrações utilizadas pela API publicada.
- `scripts/` contém auditorias isoladas. `.github/workflows/` contém a CI.
- Use Node.js 22 e execute `npm ci` em `backend` e `frontend`. Use `npm run dev` nas duas pastas para desenvolvimento.
- Execute `npm test` em `backend` e `npm run lint` e `npm run build` em `frontend`. Para auditorias de interface, use os comandos do workflow com Playwright. Execute `npm audit` em ambos os pacotes.

## Código e interface

- Use JavaScript legível, mantenha os contratos existentes e reutilize componentes e validações. Valide dados no limite da API e use parâmetros nas consultas SQL.
- Preserve verde profundo, creme, dourado discreto e tipografia editorial. Reutilize os tokens e componentes da loja. Teste temas, navegação por teclado, estados de foco e larguras móveis.
- Use fotos reais e descrições com origem verificável. Preserve os preços registrados. A publicação de um produto e o estoque físico são conceitos distintos. O estoque físico fica fora do escopo.

## Pedidos

- Retirada na portaria é a opção inicial e usa o endereço fixo da loja. Somente entrega exige endereço residencial. ViaCEP é opcional e o cliente pode corrigir os dados.
- Disponibilidade, taxa e prazo da entrega são tratados pelo WhatsApp do Revendedor. A confirmação da interface representa o registro do pedido e a preparação da mensagem.
- Preserve a idempotência do checkout. Registre pedido, modalidade e itens em uma transação e permita recuperar a confirmação com a chave original. Use transações para alterações relacionadas.
- Preserve os pedidos anteriores e a modalidade desconhecida. Use somente migrações aditivas. Teste pedidos exclusivamente em ambiente isolado.

## Versionamento e publicação

- Use branches curtas com escopo definido e commits em português. Preserve a branch estável, abra PR para a base correspondente e confira o diff e a CI antes da integração.
- Frontend e backend são publicados separadamente na Vercel. Preserve o domínio acadêmico existente e o TiDB Cloud. Valide banco e API antes de atualizar o frontend.
- Mantenha segredos em variáveis privadas. Use `.env.example` para registrar nomes sem valores sensíveis. Evite expor pedidos, endereços ou chaves de recuperação em logs, testes ou relatórios.
- Preserve o número de WhatsApp alterável pelo painel. Migre número legado somente quando o valor antigo conhecido ainda estiver gravado.
- Valide build, fluxos da loja, rotas administrativas alteradas, migrações e recuperações antes de entregar. Registre evidências e limitações, incluindo testes que ainda exigem dispositivo real.
