
export default function createTrajectory() {
  return `
    <section class="trajectory" id="trajetoria">

      <div class="trajectory__container container">

        <div class="trajectory__header">

          <span class="trajectory__eyebrow">
            03 / TRAJETÓRIA
          </span>

          <h2 class="trajectory__title">
            Cada etapa constrói
            <span>o próximo passo.</span>
          </h2>

          <p class="trajectory__description">
            Uma jornada de aprendizado e evolução, construída
            a partir do contato com a tecnologia, da formação
            acadêmica e de novos objetivos profissionais.
          </p>

        </div>

        <div class="trajectory__timeline">

          <!-- ETAPA 01 — ETEC -->

          <article class="trajectory__item">

            <div class="trajectory__marker">
              <span>01</span>
            </div>

            <div class="trajectory__content">

              <span class="trajectory__category">
                PRIMEIROS CONTATOS
              </span>

              <h3 class="trajectory__institution">
                ETEC
              </h3>

              <p class="trajectory__text">
                Foi durante o ensino técnico que meu contato
                com a tecnologia começou a ganhar forma,
                despertando a curiosidade por entender como
                sistemas e ferramentas funcionam.
              </p>

            </div>

            <span class="trajectory__index">
              01 — 04
            </span>

          </article>

          <!-- ETAPA 02 — ENIAC -->

          <article class="trajectory__item">

            <div class="trajectory__marker">
              <span>02</span>
            </div>

            <div class="trajectory__content">

              <span class="trajectory__category">
                FORMAÇÃO ACADÊMICA
              </span>

              <h3 class="trajectory__institution">
                ENIAC
              </h3>

              <span class="trajectory__course">
                Análise e Desenvolvimento de Sistemas
              </span>

              <span class="trajectory__status">
                Em andamento
              </span>

              <p class="trajectory__text">
                A graduação amplia minha compreensão sobre
                desenvolvimento de software, programação,
                sistemas e os fundamentos necessários para
                construir soluções tecnológicas.
              </p>

            </div>

            <span class="trajectory__index">
              02 — 04
            </span>

          </article>

          <!-- ETAPA 03 — EBAC -->

          <article class="trajectory__item">

            <div class="trajectory__marker">
              <span>03</span>
            </div>

            <div class="trajectory__content">

              <span class="trajectory__category">
                QUALIDADE DE SOFTWARE
              </span>

              <h3 class="trajectory__institution">
                EBAC
              </h3>

              <span class="trajectory__course">
                Engenheiro de Qualidade de Software
              </span>

              <span class="trajectory__status">
                Em andamento
              </span>

              <p class="trajectory__text">
                Uma formação direcionada à qualidade de
                software, aprofundando meus conhecimentos
                em testes, identificação de falhas e
                processos de validação.
              </p>

            </div>

            <span class="trajectory__index">
              03 — 04
            </span>

          </article>

          <!-- ETAPA 04 — AI SECURITY -->

          <article class="trajectory__item trajectory__item--future">

            <div class="trajectory__marker">
              <span>04</span>
            </div>

            <div class="trajectory__content">

              <span class="trajectory__category">
                PRÓXIMO HORIZONTE
              </span>

              <h3 class="trajectory__institution">
                AI SECURITY
              </h3>

              <span class="trajectory__course">
                Segurança aplicada à Inteligência Artificial
              </span>

              <p class="trajectory__text">
                Meu próximo objetivo é aprofundar os estudos
                em segurança de sistemas de inteligência
                artificial, explorando áreas como AI Red
                Teaming e investigação de vulnerabilidades.
              </p>

            </div>

            <span class="trajectory__index">
              04 — 04
            </span>

          </article>

        </div>

        <div class="trajectory__footer">

          <span>
            APRENDIZADO CONTÍNUO
          </span>

          <span>
            EM CONSTANTE EVOLUÇÃO.
          </span>

        </div>

      </div>

    </section>
  `;
}
