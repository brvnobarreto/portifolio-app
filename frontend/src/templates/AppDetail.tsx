import { apps, profile } from "../data/portfolio";
import "./studio-origin.css";

export function AppDetail({ slug }: { slug: string }) {
  const app = apps.find((item) => item.slug === slug);

  if (!app) {
    return (
      <main className="app-detail app-detail--missing">
        <a className="skip-link" href="/#apps">Voltar para os apps</a>
        <p className="tp-kicker">404 / APP NÃO ENCONTRADO</p>
        <h1>Esse app ainda não existe.</h1>
        <a className="studio-btn studio-btn--primary" href="/#apps">
          Ver aplicativos
        </a>
      </main>
    );
  }

  return (
    <main className={`concept-page--estudio app-detail app-detail--${app.accent}`}>
      <a className="skip-link" href="#app-content">Pular para o conteúdo</a>
      <header className="app-detail__nav">
        <a href="/" className="studio-nav__brand">Bruno Barreto</a>
        <a href="/#apps" className="app-detail__back">← Todos os apps</a>
      </header>
      <div id="app-content" className="app-detail__content">
        <p className="tp-kicker">{app.eyebrow}</p>
        <div className="app-detail__heading">
          <div className="app-detail__mark" aria-hidden="true">
            {app.id === "pagamentos" ? "₿" : "✳"}
          </div>
          <div>
            <p className="app-detail__status">{app.status}</p>
            <h1>{app.name}</h1>
          </div>
        </div>
        <p className="app-detail__lead">{app.description}</p>
        {app.slug === "brotaqui" && (
          <nav className="app-detail__legal-nav" aria-label="Informações do Brotaqui">
            <a href="#privacidade">Privacidade</a>
            <a href="#excluir-conta">Excluir conta</a>
          </nav>
        )}
        <div className="app-detail__grid">
          <section aria-labelledby="app-about-title">
            <p className="tp-kicker" id="app-about-title">SOBRE O APP</p>
            <p>{app.detail}</p>
          </section>
          <section aria-labelledby="app-features-title">
            <p className="tp-kicker" id="app-features-title">O QUE ELE FAZ</p>
            <ul>
              {app.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </section>
        </div>
        {app.slug === "brotaqui" && (
          <div className="app-detail__legal">
            <section id="privacidade" aria-labelledby="privacy-title">
              <p className="tp-kicker">PRIVACIDADE</p>
              <h2 id="privacy-title">Política de privacidade</h2>
              <p>Atualizada em 26 de dezembro de 2026.</p>
              <h3>Dados tratados</h3>
              <p>Tratamos o e-mail, o identificador da conta e informações fornecidas pelo serviço de login. Você pode informar seu nome e registrar plantas, fotos, locais, anotações e datas de cuidados. Participantes autorizados de jardins compartilhados podem acessar os registros disponíveis ao grupo.</p>
              <p>A cidade escolhida é usada para consultar a previsão do tempo. Lembretes são agendados no aparelho. O aplicativo mantém dados locais necessários à sessão, preferências e acesso a fotos já consultadas.</p>
              <h3>Ritmo da região (opcional)</h3>
              <p>Desligado por padrão. Se você ligar nas configurações, guardamos no servidor a sua cidade (só o identificador e o nome, sem coordenadas) e usamos as regas e os testes de terra das suas plantas, junto com a espécie e o tipo de ambiente do cômodo (varanda, jardim ou dentro de casa), para calcular em quantos dias a terra costuma secar na sua cidade. Na primeira adesão entram os registros dos últimos 180 dias; ao trocar de cidade ou ligar de novo, a contagem começa naquele momento. Os seus dados passam a contar para outras pessoas depois de 7 dias.</p>
              <p>O aplicativo mostra só uma faixa de dias, calculada quando há dados de pelo menos 5 outras pessoas, e nenhum participante tem acesso aos registros de outro. Essas medidas reduzem a chance de identificar alguém, mas um número agregado não garante anonimato absoluto. Ao desligar, a cidade é apagada e os seus registros deixam de entrar no cálculo; guardamos apenas que a conta já desligou a opção, até a exclusão da conta.</p>
              <h3>Modo viagem</h3>
              <p>No Modo viagem, quem tem Premium escolhe um período de até 60 dias e compartilha um código. Quem entra com ele vê o nome de quem convidou e o período e, somente durante a viagem, os apelidos, as espécies, os cômodos, as fotos principais e o necessário para a rega de cada planta (frequência e últimas regas e testes da terra), podendo anotar regas e testes. Quem convidou vê o nome de quem ajuda. O acesso às plantas termina no fim do período, quando a viagem é encerrada ou se o Premium de quem convidou deixar de estar ativo. Os registros feitos por quem ajudou continuam no histórico, com o nome dessa pessoa; se ela sair da viagem ou excluir a conta, os registros permanecem sem o nome.</p>
              <h3>Assinatura do Premium</h3>
              <p>O pagamento é feito pela Apple: não recebemos nome, cartão nem endereço de cobrança. Para liberar o Premium, a Apple nos envia o plano, as datas da compra e do vencimento, o número da transação e se houve reembolso. Guardamos isso ligado à sua conta até ela ser excluída. Junto da compra vai para a Apple o identificador interno da sua conta, usado só para ligar a assinatura a ela. Excluir a conta não cancela a assinatura: cancele nos Ajustes do iPhone.</p>
              <h3>Finalidades e fornecedores</h3>
              <p>Usamos os dados para autenticar a conta, sincronizar o jardim, manter o histórico e oferecer compartilhamento e lembretes. Após sua confirmação no aplicativo, imagens e dados pertinentes à identificação ou análise de plantas são enviados aos serviços de IA e de reconhecimento de plantas. O registro automático de flores só funciona com a sua permissão, pedida no aplicativo ao salvar uma foto ou dada nas configurações (“Marcar flores sozinho”). Com ele ativo, cada foto nova de planta é enviada à OpenAI para verificar se há flor, sem nova confirmação a cada foto. Você pode desligar a opção nas configurações quando quiser.</p>
              <p>O Supabase fornece autenticação, banco e armazenamento. A OpenAI processa solicitações de identificação e análise e, se ativado, o registro automático de flores. A foto enviada para identificação também pode ser processada pelo Pl@ntNet, serviço especializado em reconhecimento de plantas, para conferir o resultado. Consultas de espécies e meteorologia podem utilizar Trefle e Open-Meteo. As fotos de referência das espécies vêm da Wikipédia e do iNaturalist, que recebem só o nome da espécie, nunca a sua foto. Mensagens de autenticação podem utilizar Resend. O login externo depende do provedor escolhido, como Google ou Apple. Esses serviços podem tratar dados em outros países, conforme suas condições e os acordos aplicáveis.</p>
              <h3>Retenção e direitos</h3>
              <p>Os dados são mantidos conforme a finalidade e as obrigações aplicáveis. Você pode editar registros, administrar o compartilhamento e solicitar a exclusão da conta. Registros de rega compartilhados podem permanecer sem seu nome para preservar o histórico do jardim.</p>
              <p>Você pode solicitar confirmação de tratamento, acesso, correção, informações sobre compartilhamento e, quando aplicável, eliminação, portabilidade ou revogação do consentimento. Consulte a <a href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados/direito-dos-titulares">ANPD</a> para conhecer seus direitos.</p>
              <p>Responsável pelo tratamento: Bruno de Sousa Barreto. Contato de privacidade: <a href="mailto:suporte@brvnobarreto.com">suporte@brvnobarreto.com</a>.</p>
            </section>
            <section id="excluir-conta" aria-labelledby="delete-title">
              <p className="tp-kicker">SEUS DADOS</p>
              <h2 id="delete-title">Excluir conta e dados</h2>
              <p>Você pode solicitar a exclusão da conta Brotaqui pelas configurações do aplicativo, na opção de exclusão de conta.</p>
              <p>Se não tiver acesso ao aplicativo, envie uma solicitação pelo endereço de contato abaixo, usando o e-mail cadastrado na conta. Não envie sua senha. Podemos solicitar uma confirmação de identidade antes de processar o pedido.</p>
              <p><a href="mailto:suporte@brvnobarreto.com?subject=Exclus%C3%A3o%20de%20conta%20Brotaqui">Solicitar exclusão por e-mail</a></p>
              <p>A exclusão remove a conta e os dados associados, incluindo plantas, fotos e registros pessoais. Registros de rega compartilhados podem permanecer sem seu nome no histórico do jardim. Backups exportados por você permanecem sob seu controle.</p>
              <p>Se houver uma assinatura na loja, confira também o gerenciamento de assinaturas na Google Play ou na App Store para evitar novas cobranças.</p>
              <p>Contato: <a href="mailto:suporte@brvnobarreto.com">suporte@brvnobarreto.com</a>.</p>
            </section>
          </div>
        )}
        <div className="app-detail__footer">
          <div>
            <p className="tp-kicker">TECNOLOGIAS</p>
            <div className="studio-app__stack" aria-label={`Tecnologias de ${app.name}`}>
              {app.stack.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </div>
          <a className="studio-btn studio-btn--primary" href={`mailto:${profile.email}`}>
            Conversar sobre o app ↗
          </a>
        </div>
      </div>
    </main>
  );
}
