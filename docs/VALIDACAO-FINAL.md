# Validação final do FRANCISCO

## Evidências existentes — 5 de dezembro de 2026

- [Qualidade (build, lint, testes e MySQL descartável)](https://github.com/anjoscode/francisco-catalogo-digital/actions/runs/47462511089): sucesso.
- [Auditoria responsiva e checkout](https://github.com/anjoscode/francisco-catalogo-digital/actions/runs/47462511146): sucesso.
- [Auditoria de dependências](https://github.com/anjoscode/francisco-catalogo-digital/actions/runs/47462137507): sucesso na execução indicada.
- [Lighthouse](https://github.com/anjoscode/francisco-catalogo-digital/actions/runs/47462511136): build isolado com fixture, não produção.

| Lighthouse | Mobile | Desktop |
|---|---:|---:|
| Performance | 91 | 100 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 100 | 100 |
| SEO | 100 | 100 |
| LCP | 1,5 s | 0,3 s |
| CLS | 0,001 | 0,014 |

Piso de CI: 90 em todas as quatro categorias, conforme metas existentes. Alvo de melhoria: performance mobile 95+; demais categorias 100. As pontuações variam conforme ambiente e rede; Lighthouse não substitui dados reais de campo. A auditoria isolada não prova segurança integral nem envio do WhatsApp.

## Verificações antes de liberar uso comercial

- [ ] Consolidar a branch principal mediante revisão dos conflitos, CI e versão implantada. Não forçar atualização nem descartar os commits exclusivos da main.
- [ ] Executar `node scripts/verificar-producao.cjs` com Node 22 (apenas GET) e registrar resultado. É possível usar o workflow manual após sua integração à branch padrão.
- [ ] Medir Lighthouse na URL pública, em mobile e desktop, sem registrar pedidos. Registrar versão, data, relatórios e limitações.
- [ ] Testar Samsung Internet em aparelho físico, incluindo temas, teclado e autofill; validar Safari em aparelho real quando disponível. Chrome, Firefox e WebKit automatizados são complementares.
- [ ] Em ambiente isolado, validar login/logout, expiração de sessão, CRUD de produtos e categorias, pedidos, configurações e, se ativadas, avaliações. Verificar rollback das alterações de teste.
- [ ] Com autorização do revendedor e depois da revisão de privacidade, confirmar o primeiro pedido legítimo: número, persistência, WhatsApp, pagamento e fluxo administrativo. Não criar pedido fictício na base comercial.
- [ ] Confirmar contato comercial pelo painel sem expor credenciais; confirmar plano de hospedagem apto para uso comercial, backups do TiDB e restauração em cluster isolado autorizado.
- [ ] Definir responsável pelos dados, canal de atendimento, finalidade, retenção, descarte, acesso e backup; revisar aviso de privacidade com o responsável. Não afirmar conformidade jurídica sem validação.
- [ ] Conferir os 169 produtos registrados na demonstração de 04/12 (contagem atual pode variar). Revisar candidatos em database/pending, verificar duplicidades, fotografias, descrição e preço com o revendedor antes de importar. Não sobrescrever preços ou publicar imagens não verificadas.
- [ ] Estoque físico e encomendas permanecem fora do escopo até decisão comercial; ativo/inativo não indica quantidade disponível.
- [ ] Manter contas de clientes desabilitadas até decisão de reativação e testes correspondentes.
- [ ] Criar versão oficial após CI, revisão da implantação e conclusão das verificações essenciais.

## Registro de cada teste manual

Registrar data, versão/commit, dispositivo/ambiente, cenário, resultado, evidência sem dados pessoais, responsável e pendências. Não publicar tokens, endereços de clientes, credenciais, pedidos ou chaves de recuperação.

## Evidências de produção — 7 de dezembro de 2026

[Verificação pública](https://github.com/anjoscode/francisco-catalogo-digital/actions/runs/47804058028): API persistente, 169 produtos, seis categorias, proteção de pedidos e catálogo privado, CORS, página pública, noindex do painel, 404, sitemap e robots aprovados.

| Lighthouse público | Mobile | Desktop |
|---|---:|---:|
| Performance | 81 | 100 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 96 | 96 |
| SEO | 100 | 100 |

O [Lighthouse isolado de 07/12](https://github.com/anjoscode/francisco-catalogo-digital/actions/runs/47804057806) também registrou 81 de performance mobile e TBT de 800 ms, contra 360 ms na medição anterior. A CI falhou corretamente. Para reduzir a variabilidade, a nova execução usa a mediana de três medições mobile, com o mesmo piso 90; todas as amostras devem ser válidas e atingir os demais critérios. Não representa melhora comprovada. As microinterações usam CSS nativo, sem dependências, sem atrasar o banner e com suporte a movimento reduzido. Resultados do novo commit ainda devem ser verificados.
