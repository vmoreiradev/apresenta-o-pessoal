
export default function createHero() {
  return `
    <section class="hero" id="inicio">

      <div class="hero__container container">

        <div class="hero__content">

          <span class="hero__eyebrow">
            TECNOLOGIA · QUALIDADE · SEGURANÇA
          </span>

          <h1 class="hero__title">
            Construindo meu caminho
            <span>na tecnologia.</span>
          </h1>

          <p class="hero__description">
            Uma trajetória em constante evolução, conectando
            desenvolvimento, qualidade de software e o interesse
            por segurança e novas tecnologias.
          </p>

          <div class="hero__actions">

            <a href="#sobre" class="hero__button hero__button--primary">
              Conheça minha trajetória
              <span aria-hidden="true">↗</span>
            </a>

            <a href="#conexoes" class="hero__button hero__button--secondary">
              Vamos conversar
            </a>

          </div>

          <div class="hero__footer">
            <span>DESENVOLVIMENTO CONTÍNUO</span>
            <span>01 — 07</span>
          </div>

        </div>

        <div class="hero__visual" aria-hidden="true">

          <div class="hero__visual-grid"></div>

          <div class="hero__orbital">

            <div class="hero__orbit hero__orbit--one"></div>
            <div class="hero__orbit hero__orbit--two"></div>
            <div class="hero__orbit hero__orbit--three"></div>

            <div class="hero__core">
              <span>TECH</span>
            </div>

            <span class="hero__node hero__node--one"></span>
            <span class="hero__node hero__node--two"></span>
            <span class="hero__node hero__node--three"></span>

          </div>

          <div class="hero__visual-label hero__visual-label--top">
            <span>TECNOLOGIA</span>
            <span>EVOLUÇÃO CONSTANTE</span>
          </div>

          <div class="hero__visual-label hero__visual-label--bottom">
            <span>DEVELOPMENT</span>
            <span>QUALITY ASSURANCE</span>
            <span>SECURITY</span>
          </div>

        </div>

      </div>

    </section>
  `;
}
