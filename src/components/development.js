export default function createDevelopment() {
  return `
    <section class="development" id="desenvolvimento">

      <div class="development__container container">

        <div class="development__header">

          <span class="development__eyebrow">
            04 / DESENVOLVIMENTO
          </span>

          <div class="development__main">

            <div class="development__content">

              <h2 class="development__title">
                Transformar ideias
                <span>em soluções.</span>
              </h2>

              <p class="development__description">
                O desenvolvimento é uma das áreas que despertam
                meu interesse pela tecnologia. Gosto da ideia de
                compreender como sistemas funcionam e como
                diferentes ferramentas podem ser utilizadas
                para construir soluções.
              </p>

              <p class="development__description">
                Tenho direcionado meus estudos para programação,
                lógica e desenvolvimento de software, buscando
                fortalecer minha base técnica e ampliar minha
                capacidade de transformar conceitos em aplicações.
              </p>

            </div>

            <div class="development__visual" aria-hidden="true">

              <div class="development__visual-header">

                <div class="development__window-controls">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <span class="development__file">
                  development.js
                </span>

                <span class="development__file-number">
                  01
                </span>

              </div>

              <!--
                ATENÇÃO: o CSS usa white-space: pre nas linhas de código.
                Por isso o conteúdo de cada linha fica TODO em uma linha só,
                sem quebras nem indentação entre os spans. Quebrar aqui
                vira quebra de linha visível no site.
              -->
              <div class="development__code">

                <div class="development__code-line">
                  <span class="development__line-number">01</span>
                  <span><span class="code-purple">const</span> <span class="code-blue">desenvolvimento</span> =</span>
                </div>

                <div class="development__code-line">
                  <span class="development__line-number">02</span>
                  <span class="code-yellow">{</span>
                </div>

                <div class="development__code-line development__code-line--indent">
                  <span class="development__line-number">03</span>
                  <span><span class="code-blue">objetivo</span>: <span class="code-green">'Construir soluções'</span>,</span>
                </div>

                <div class="development__code-line development__code-line--indent">
                  <span class="development__line-number">04</span>
                  <span><span class="code-blue">fundamentos</span>: <span class="code-green">'Programação'</span>,</span>
                </div>

                <div class="development__code-line development__code-line--indent">
                  <span class="development__line-number">05</span>
                  <span><span class="code-blue">processo</span>: <span class="code-green">'Aprender e evoluir'</span></span>
                </div>

                <div class="development__code-line">
                  <span class="development__line-number">06</span>
                  <span class="code-yellow">};</span>
                </div>

                <div class="development__code-line development__code-line--empty">
                  <span class="development__line-number">07</span>
                </div>

                <div class="development__code-line">
                  <span class="development__line-number">08</span>
                  <span><span class="code-purple">while</span> <span class="code-yellow">(</span><span class="code-blue">aprendizado</span><span class="code-yellow">)</span></span>
                </div>

                <div class="development__code-line">
                  <span class="development__line-number">09</span>
                  <span>&nbsp;&nbsp;<span class="code-blue">evoluir</span><span class="code-yellow">();</span></span>
                </div>

                <div class="development__cursor"></div>

              </div>

              <div class="development__visual-footer">
                <span>ESTRUTURA</span>
                <span>LÓGICA</span>
                <span>CONSTRUÇÃO</span>
              </div>

            </div>

          </div>

        </div>

        <div class="development__principles">

          <div class="development__principle">

            <span class="development__principle-number">
              01
            </span>

            <h3>Programação</h3>

            <p>
              Estudar linguagens, lógica e os fundamentos
              que dão vida às aplicações.
            </p>

          </div>

          <div class="development__principle">

            <span class="development__principle-number">
              02
            </span>

            <h3>Sistemas</h3>

            <p>
              Compreender estruturas, integrações e a
              maneira como diferentes componentes se conectam.
            </p>

          </div>

          <div class="development__principle">

            <span class="development__principle-number">
              03
            </span>

            <h3>Soluções</h3>

            <p>
              Aplicar conhecimento para desenvolver
              soluções funcionais e bem estruturadas.
            </p>

          </div>

        </div>

        <div class="development__footer">

          <span>
            PENSAR · ESTRUTURAR · DESENVOLVER
          </span>

          <span>
            04 — 07
          </span>

        </div>

      </div>

    </section>
  `;
}
