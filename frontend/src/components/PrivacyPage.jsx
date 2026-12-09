import { useEffect } from 'react';
import { buildWhatsappLink } from '../config/storeConfig';

const pages = {
  '/privacidade': 'Política de Privacidade',
  '/termos': 'Termos de Uso',
  '/meus-dados': 'Meus dados pessoais',
};

function PrivacyPage({ route, whatsappNumber, theme, onToggleTheme, academicMode }) {
  const title = pages[route];
  const contact = buildWhatsappLink(whatsappNumber, 'Olá, Francisco! Gostaria de atendimento sobre meus dados pessoais.');
  const support = !academicMode && buildWhatsappLink(whatsappNumber, 'Olá, Francisco! Gostaria de atendimento sobre o catálogo.');
  useEffect(() => {
    const previous = document.title;
    document.title = title + ' | Catálogo Digital do Francisco';
    return () => { document.title = previous; };
  }, [title]);
  return <main className="francisco-shell francisco-legal">
    <header className="francisco-legal-top">
      <a href="/">← Voltar ao catálogo</a>
      <button type="button" className="legal-action" onClick={onToggleTheme}>{theme === 'dark' ? 'Tema claro' : 'Tema escuro'}</button>
    </header>
    <nav aria-label="Informações legais">
      {Object.entries(pages).map(([href, label]) => <a key={href} href={href} aria-current={route === href ? 'page' : undefined}>{label}</a>)}
    </nav>
    <h1>{title}</h1>
    {academicMode && <p><strong>Ambiente acadêmico:</strong> a simulação de compra não registra pedidos reais nem solicita dados pessoais. As condições comerciais descritas abaixo se referem à operação futura, sujeita à aprovação do revendedor. O canal de privacidade permanece disponível.</p>}
    {route === '/privacidade' && <>
      <p>Este catálogo é uma ferramenta de atendimento de Francisco, revendedor de produtos da Atlântica Natural. As informações fornecidas para pedidos são tratadas pelo responsável pela revenda, que pode ser contatado pelo canal abaixo.</p>
      <h2>1. Dados e finalidades</h2>
      <p>Para preparar e registrar pedidos, são utilizados nome, produtos, quantidades, forma de pagamento, modalidade, observações e, se for entrega, endereço. O telefone pode ser associado ao atendimento pelo WhatsApp ou à conta, quando disponível. Não solicitamos dados de cartão, documentos ou dados sensíveis no checkout. A finalidade é atender, confirmar e acompanhar pedidos, incluindo procedimentos pré-contratuais solicitados pelo cliente e execução de contratos, quando aplicável (art. 7º, V, da LGPD).</p>
      <p>Se a função opcional de contas estiver habilitada, o cadastro pode envolver nome, e-mail, senha protegida por hash, telefone informado e avaliações. Avaliações submetidas à moderação podem ser exibidas publicamente após aprovação. Dados técnicos de acesso podem ser tratados para funcionamento, prevenção de abuso e segurança, conforme a finalidade e base legal aplicável.</p>
      <h2>2. Serviços e compartilhamento</h2>
      <p>O catálogo e a API são hospedados na Vercel e o banco de dados utiliza TiDB Cloud. Serviços de infraestrutura podem processar informações técnicas e dados necessários ao funcionamento. Fontes externas do Google Fonts podem receber dados técnicos da conexão, como endereço IP. Quando você usa a busca de endereço, o CEP é consultado no ViaCEP. Ao abrir o WhatsApp, os dados do pedido podem integrar o link da mensagem; revise antes de enviar. Esses serviços têm suas próprias políticas. Se for necessário contratar entrega, o revendedor deverá compartilhar somente as informações indispensáveis ao transporte.</p>
      <p>Serviços de infraestrutura podem envolver processamento fora do Brasil. O responsável deve verificar as regiões, condições contratuais e mecanismos de transferência internacional aplicáveis antes do uso comercial.</p>
      <h2>3. Armazenamento e retenção</h2>
      <p>O navegador guarda tema, favoritos, carrinho e, quando aplicável, informações de sessão e autenticação. Uma chave de recuperação do pedido pode permanecer na sessão do navegador. Não compartilhe essa chave. O código da loja não inclui uma ferramenta própria de publicidade comportamental ou um sistema próprio de cookies de marketing. Serviços externos podem utilizar tecnologias próprias.</p>
      <p>Os pedidos são registrados no banco de dados para atendimento e acompanhamento. A retenção deve se limitar ao necessário para a finalidade, obrigações legais e exercício regular de direitos. A definição de prazos específicos e descarte depende das obrigações e da operação da revenda; consulte o responsável sobre seus registros.</p>
      <h2>4. Segurança e direitos</h2>
      <p>A aplicação utiliza conexão HTTPS na publicação, controles de acesso administrativo, validações de dados e proteção de senhas. Nenhuma medida elimina todos os riscos. Você pode solicitar confirmação, acesso, correção, informações sobre compartilhamento, anonimização, bloqueio ou eliminação quando cabível, portabilidade conforme regulamentação, oposição e revogação de consentimento quando essa for a base utilizada.</p>
      <p>Leia <a href="/meus-dados">Meus dados pessoais</a> para solicitar atendimento. Esta informação descreve o funcionamento atual do catálogo e deve ser revista quando os fluxos mudarem.</p>
    </>}
    {route === '/termos' && <>
      <p>O Catálogo Digital do Francisco facilita a consulta aos produtos comercializados pelo revendedor. Não é uma loja oficial da Atlântica Natural.</p>
      <h2>Produtos e pedidos</h2>
      <p>Consulte os detalhes e preços apresentados. O registro do pedido e a abertura do WhatsApp não confirmam o pagamento, a disponibilidade física nem a entrega. O cliente pode revisar seus itens antes do envio e deve confirmar as condições com o revendedor. Não há necessidade de cadastro para preparar o pedido.</p>
      <h2>Pagamento, retirada e entrega</h2>
      <p>A retirada ocorre no local informado pelo catálogo, com horário a confirmar. Para entrega, confirme disponibilidade, valor, prazo e modalidade pelo WhatsApp antes de concluir a compra. O total de produtos não inclui uma taxa de entrega ainda não definida. As formas de pagamento devem ser confirmadas com o revendedor; o catálogo não processa cartões ou pagamentos online.</p>
      <h2>Atendimento e direitos do consumidor</h2>
      <p>Para dúvidas, correção do pedido, cancelamento, troca, devolução ou exercício do direito de arrependimento quando aplicável, utilize o canal de atendimento. Estes termos não restringem direitos previstos no Código de Defesa do Consumidor ou em outras normas aplicáveis.</p>
      <p>Para saber como seus dados são utilizados, consulte a <a href="/privacidade">Política de Privacidade</a>.</p>
      {support && <p><a className="legal-action" href={support} target="_blank" rel="noopener noreferrer">Atendimento comercial pelo WhatsApp (nova aba)</a></p>}
    </>}
    {route === '/meus-dados' && <>
      <p>Você pode solicitar atendimento sobre o tratamento dos seus dados pessoais pelo responsável pela revenda, sem precisar criar uma conta.</p>
      <h2>O que você pode solicitar</h2>
      <ul>
        <li>Confirmação do tratamento e acesso aos seus dados.</li>
        <li>Correção de informações incompletas, inexatas ou desatualizadas.</li>
        <li>Informações sobre compartilhamento e finalidades.</li>
        <li>Anonimização, bloqueio ou eliminação de dados quando cabível; portabilidade conforme regulamentação.</li>
        <li>Oposição, revogação de consentimento e informações sobre consequências de não consentir, quando aplicáveis.</li>
      </ul>
      <h2>Como solicitar</h2>
      <p>Entre em contato pelo botão abaixo e indique o tipo de solicitação. O responsável poderá solicitar confirmação de identidade proporcional à solicitação. Evite enviar documentos, senhas ou dados sensíveis na primeira mensagem. O atendimento é gratuito, observadas as hipóteses e os prazos legais. Excluir dados do navegador não elimina pedidos gravados na loja.</p>
      <p>Para apagar preferências locais, use a configuração de dados do site no navegador. Isso pode remover carrinho, favoritos, sessão e a chave de recuperação, portanto faça isso somente após concluir ou recuperar pedidos pendentes.</p>
      <p>Se o atendimento não solucionar a questão, consulte os <a href="https://www.gov.br/anpd/pt-br/canais_atendimento/cidadao-titular-de-dados/denuncia-peticao-de-titular-referente-lgpd" target="_blank" rel="noopener noreferrer">canais oficiais da ANPD (nova aba)</a>.</p>
    </>}
    <section className="legal-contact" aria-label="Canal de atendimento">
      <h2>Fale com o responsável pela revenda</h2>
      {contact ? <a className="legal-action" href={contact} target="_blank" rel="noopener noreferrer">Atendimento sobre dados pessoais pelo WhatsApp (nova aba)</a> : <p>O número de atendimento ainda não está disponível no catálogo. Tente novamente quando o contato estiver configurado.</p>}
    </section>
    <p>Referência: <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm" target="_blank" rel="noopener noreferrer">Lei nº 13.709/2018 — LGPD (nova aba)</a>.</p>
  </main>;
}

export default PrivacyPage;
