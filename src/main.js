
import createHeader from './components/header.js';
import createHero from './components/hero.js';
import createAbout from './components/about.js';
import createTrajectory from './components/trajectory.js';
import createDevelopment from './components/development.js';
import createQaSecurity from './components/qa-security.js';
import createNextSteps from './components/next-steps.js';
import createConnections from './components/connections.js';

import './styles/header.css';
import './styles/hero.css';
import './styles/about.css';
import './styles/trajectory.css';
import './styles/development.css';
import './styles/qa-security.css';
import './styles/next-steps.css';
import './styles/connections.css';

const app = document.querySelector('#app');

app.innerHTML = `
  ${createHeader()}
  ${createHero()}
  ${createAbout()}
  ${createTrajectory()}
  ${createDevelopment()}
  ${createQaSecurity()}
  ${createNextSteps()}
  ${createConnections()}
`;

// HEADER

const header = document.querySelector('#header');
const menuToggle = document.querySelector('#menu-toggle');
const navigation = document.querySelector('#main-navigation');

function handleScroll() {
  header.classList.toggle('is-scrolled', window.scrollY > 20);
}

window.addEventListener('scroll', handleScroll);
handleScroll();

// MENU MOBILE

menuToggle.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');

  menuToggle.classList.toggle('is-active', isOpen);

  menuToggle.setAttribute('aria-expanded', String(isOpen));

  menuToggle.setAttribute(
    'aria-label',
    isOpen ? 'Fechar menu' : 'Abrir menu'
  );
});

// FECHAR MENU AO CLICAR EM UM LINK

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');

    menuToggle.classList.remove('is-active');

    menuToggle.setAttribute('aria-expanded', 'false');

    menuToggle.setAttribute('aria-label', 'Abrir menu');
  });
});
