const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('cemeco-theme');
const preferDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  localStorage.setItem('cemeco-theme', theme);
}

setTheme(savedTheme || (preferDark ? 'dark' : 'light'));
themeToggle.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

const progress = document.querySelector('.progress span');
window.addEventListener('scroll', () => {
  const height = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${height ? (scrollY / height) * 100 : 0}%`;
}, { passive: true });

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.13 });
document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

document.querySelectorAll('[data-tilt]').forEach((stage) => {
  stage.addEventListener('pointermove', (event) => {
    const box = stage.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width - .5) * 13;
    const y = ((event.clientY - box.top) / box.height - .5) * -11;
    stage.style.transform = `rotateX(${y}deg) rotateY(${x}deg)`;
  });
  stage.addEventListener('pointerleave', () => { stage.style.transform = ''; });
});

const demo = document.querySelector('#curing-demo');
const demoButton = document.querySelector('.demo-trigger');
let demoTimer;
function runCuringDemo() {
  const steps = [...demo.querySelectorAll('.machine-step')];
  clearInterval(demoTimer);
  let index = 0;
  steps.forEach((step) => step.classList.remove('active'));
  steps[0].classList.add('active');
  demoTimer = setInterval(() => {
    steps[index].classList.remove('active');
    index += 1;
    if (index >= steps.length) {
      clearInterval(demoTimer);
      steps[steps.length - 1].classList.add('active');
      return;
    }
    steps[index].classList.add('active');
  }, 950);
}
demoButton.addEventListener('click', runCuringDemo);

const researchContent = {
  n1: '<b>01 · CLINKER-FREE BINDERS</b> — Geopolymer and alkali-activated systems that reduce or remove Portland clinker.',
  n2: '<b>02 · INDUSTRIAL BY-PRODUCTS</b> — Finding useful performance in slag, fly ash, fines and other secondary materials.',
  n3: '<b>03 · DURABILITY ADMIXTURES</b> — Concrete that takes less water and is engineered to hold up longer.',
  n4: '<b>04 · CONCRETE REPAIR</b> — Rapid mortars and crack-filling approaches that restore rather than replace.',
  n5: '<b>05 · PROTECTIVE COATINGS</b> — Mineral-silicate and anti-corrosive protection for concrete and steel.'
};
const readout = document.querySelector('.research-readout');
document.querySelectorAll('.map-node').forEach((node) => {
  node.addEventListener('click', () => {
    document.querySelectorAll('.map-node').forEach((item) => item.classList.remove('active'));
    node.classList.add('active');
    readout.innerHTML = researchContent[[...node.classList].find((name) => /^n\d$/.test(name))];
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
