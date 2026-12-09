# Privacidade e LGPD — Catálogo Digital do Francisco

## Escopo e estado

O catálogo é um projeto acadêmico destinado à revenda de Francisco. Avisos, termos e canal de direitos são medidas iniciais, não certificação de conformidade. O controlador deve confirmar sua identidade completa, contato, papel dos prestadores, bases legais, prazos, condições comerciais e eventual enquadramento como agente de pequeno porte antes de uso comercial. Não publicar CPF, endereço residencial ou outros dados sem análise da necessidade legal e de privacidade. Não armazenar dados de clientes neste repositório.

## Inventário de tratamento e bases a confirmar

| Dados | Finalidade / base proposta | Local ou destinatário |
|---|---|---|
| Nome, telefone quando informado, itens, modalidade, pagamento, endereço somente para entrega e observações | Procedimentos pré-contratuais e execução de contrato (art. 7º V) | API, TiDB, revendedor; WhatsApp ao abrir o link |
| Chave de recuperação, hash da solicitação e número de atendimento associado | Recuperação e consistência do pedido, segurança | sessão do navegador e tabela order_checkout |
| Tema, carrinho e favoritos | funcionalidade e preferência solicitada pelo visitante | localStorage |
| Conta, autenticação e avaliações opcionais | prestação da funcionalidade solicitada; analisar publicação de avaliações e base aplicável | navegador, API e banco, avaliações aprovadas públicas |
| IP e metadados técnicos | funcionamento, segurança e prevenção de abuso; avaliar interesse legítimo e obrigações aplicáveis | Vercel, serviços de infraestrutura, Google Fonts |
| CEP consultado sob ação do usuário | preenchimento de endereço | ViaCEP |
| Dados necessários ao transporte (futuro) | execução de entrega contratada | parceiro logístico escolhido; não há contratação automática |

Não incluir dados sensíveis, cartão ou documentos nas observações. Avaliar tratamento envolvendo crianças e adolescentes, se houver. Não coletar dados desnecessários. Validar contratos, regiões de hospedagem, subprocessadores e garantias de transferência internacional conforme Resolução ANPD 19/2024; não assumir que todos os dados permanecem no Brasil.

## Direitos e atendimento

As rotas /privacidade, /termos e /meus-dados e os links no checkout apontam para o canal configurado pelo revendedor. Confirmar que Francisco recebe e atende solicitações antes de abrir vendas. Definir responsável e substituto, procedimento gratuito e registro privado de pedido, data, verificação de identidade proporcional, finalidade, resposta e prazo. Não pedir documentos por padrão; quando indispensável, selecionar canal seguro. Não divulgar dados de terceiros. Art. 19: confirmação/acesso em formato simplificado imediatamente ou declaração completa em até 15 dias, observadas regras aplicáveis. Avaliar demais prazos e exceções com orientação jurídica. Se não puder atender, informar motivos e alternativas. Nunca publicar solicitações no GitHub. Não automatizar exclusão sem análise de obrigações e autenticação.

## Retenção e descarte — política operacional proposta, a aprovar

Definir prazo por categoria e evento de início (encerramento do pedido, encerramento da conta, incidente, etc.). Manter pedidos enquanto necessários para atendimento, obrigações fiscais/consumeristas aplicáveis e exercício de direitos; após o término, excluir ou anonimizar de modo efetivo. Revisar registros periodicamente (proposta: mensalmente), incluindo pedidos abandonados, tokens, chaves de recuperação, contas inativas, logs, mensagens e backups. Proteger registros sob guarda legal; registrar a decisão e o prazo sem guardar dados pessoais no repositório. Ao aprovar os prazos, implementar processo verificável, com simulação e backup isolado, sem exclusão indiscriminada. O sistema atual não possui expurgo automático. O cliente pode limpar os dados locais, mas isso não exclui registros do servidor.

## Segurança e incidentes

- Restringir administradores, usar senha forte exclusiva, habilitar MFA nas contas Vercel/GitHub/TiDB quando disponível, revisar permissões e revogar acessos desnecessários.
- Proteger segredos e backups, exigir HTTPS e conexão TLS verificada com o banco, testar autenticação/autorização em ambiente isolado, revisar logs para evitar dados pessoais e segredos.
- Confirmar política de backup, região e retenção no console TiDB; testar restauração em ambiente separado, com autorização. Rollback de Vercel não restaura banco.
- Em incidente: conter acesso, preservar evidências em local privado, identificar dados e titulares afetados, registrar risco/dano, corrigir e informar o controlador imediatamente. Se houver risco ou dano relevante, comunicar ANPD e titulares conforme Resolução 15/2024, regra geral de três dias úteis após conhecimento, verificando hipóteses e prazos especiais. Documentar incidentes e decisões conforme a norma. Não inserir dados ou chaves em tickets públicos.
- Antes de qualquer venda real, confirmar identidade do fornecedor e requisitos de comércio eletrônico/CDC, contato efetivo, condições de preço, entrega, cancelamento, troca e devolução; obter revisão jurídica proporcional. A página de termos não substitui essas definições.

## Armazenamento no navegador

A revisão do código encontrou localStorage (tema, favoritos, carrinho, autenticação) e sessionStorage (chave de recuperação); fontes do Google e integrações externas. Não foi incluído rastreador de marketing ou banner de consentimento artificial. Verificar cookies e requisições efetivos em produção (incluindo scripts/provedores e configurações). Caso sejam adotadas tecnologias não essenciais baseadas em consentimento, implementar escolha prévia granular, rejeição tão acessível quanto aceitação e revogação. Não remover dados da sessão de um pedido em andamento.

## Checklist antes da operação comercial

- [ ] Confirmar nome completo/identificação legal do revendedor e informações de fornecedor exigíveis; aprovar os textos públicos.
- [ ] Confirmar canal de titulares e responsável pelo atendimento, critérios de pequeno porte e encarregado quando exigível.
- [ ] Aprovar inventário, bases, contratos e transferências, e periodicidade/prazos de retenção; executar revisão e descarte controlado.
- [ ] Inspecionar cookies, armazenamento, logs e requisições no domínio real; revisar terceiros e permissões.
- [ ] Testar backup e restauração isolada, procedimento de incidentes e atendimento a titular fictício.
- [ ] Confirmar condições comerciais e regras de entrega e pagamentos; conferir elegibilidade dos planos dos serviços para uso comercial.
- [ ] Validar textos e procedimentos com profissional jurídico, conforme necessidade.

## Referências oficiais

- [Lei 13.709/2018 — LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm)
- [ANPD — Resolução 2/2022 (pequeno porte)](https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-2-de-27-de-janeiro-de-2022)
- [ANPD — Guia de segurança](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-sobre-seguranca-da-informacao-para-agentes-de-tratamento-de-pequeno-porte)
- [ANPD — Cookies](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais)
- [ANPD — Comunicação de incidente](https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis)
- [ANPD — Transferência internacional](https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados)
