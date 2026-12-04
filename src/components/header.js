

export default function createHeader() {
  return `
    <header class="header" id="header">

      <div class="header__container container">

        <a href="#inicio" class="header__logo" aria-label="Voltar ao início">
          VM<span>.</span>
        </a>

        <button
          class="header__menu-toggle"
          id="menu-toggle"
          aria-label="Abrir menu"
          aria-expanded="false"
          aria-controls="main-navigation"
        >
          <span></span>
          <span></span>
        </button>

        <nav class="header__nav" id="main-navigation">

          <a href="#sobre">Sobre</a>
          <a href="#trajetoria">Trajetória</a>
          <a href="#desenvolvimento">Desenvolvimento</a>
          <a href="#qa-security">QA e Security</a>
          <a href="#proximos-passos">Próximos passos</a>
          <a href="#conexoes">Conexões</a>

          <a href="#conexoes" class="header__contact">
            Vamos conversar
          </a>

        </nav>

      </div>

    </header>
  `;
}
