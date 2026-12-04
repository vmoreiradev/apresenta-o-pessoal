const arrowIcon = (className) => `
  <svg
    class="${className}"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="square"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
`;

export default function createConnections() {
  return `
    <section class="connections" id="conexoes">

      <div class="connections__container container">

        <!-- CABEÇALHO -->

        <header class="connections__header">

          <span class="connections__eyebrow">
            07 / CONEXÕES
          </span>

          <span class="connections__overline">
            NOVAS IDEIAS COMEÇAM COM UMA CONVERSA
          </span>

          <h2 class="connections__title">
            Vamos construir
            <span>algo juntos?</span>
          </h2>

          <p class="connections__description">
            Estou aberto a conexões, trocas de conhecimento
            e oportunidades que contribuam para minha evolução
            profissional na tecnologia.
          </p>

          <a
            class="connections__email"
            href="mailto:vmoreira.tech@gmail.com"
          >
            <span class="connections__email-label">
              Entre em contato
            </span>

            <span class="connections__email-address">
              vmoreira.tech@gmail.com
            </span>

            ${arrowIcon('connections__arrow')}
          </a>

        </header>

        <!-- REDES PROFISSIONAIS -->

        <div class="connections__socials">

          <a
            class="connections__social"
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span class="connections__social-label">
              LINKEDIN
            </span>

            <span class="connections__social-description">
              Conexões profissionais
            </span>

            ${arrowIcon('connections__social-arrow')}
          </a>

          <a
            class="connections__social"
            href="https://github.com/vmoreiradev"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span class="connections__social-label">
              GITHUB
            </span>

            <span class="connections__social-description">
              Projetos e desenvolvimento
            </span>

            ${arrowIcon('connections__social-arrow')}
          </a>

        </div>

        <!-- RODAPÉ -->

        <footer class="connections__footer">

          <a class="connections__brand" href="#inicio">
            VM.
          </a>

          <span class="connections__copyright">
            © ${new Date().getFullYear()} · Desenvolvido por Victor.
          </span>

          <a class="connections__back-top" href="#inicio">
            VOLTAR AO TOPO ↑
          </a>

        </footer>

      </div>

    </section>
  `;
}
