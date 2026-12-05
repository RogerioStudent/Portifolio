// Efeito de digitação no subtítulo do hero (classe .habilidades)
const typed = new Typed('.habilidades', {
  strings: ['Estudante de Tecnologia', 'Foco em Banco de Dados e BI', 'Scrum Master no Aprende+'],
  typeSpeed: 70,
  backSpeed: 50,
  backDelay: 1200,
  loop: true
});

// Animações que acontecem ao rolar a página
const scrollReveal = ScrollReveal({
  distance: '80px',
  duration: 1000,
  delay: 150,
  reset: false
});

scrollReveal.reveal('.titulo-secao', { origin: 'top' });
scrollReveal.reveal('.hero-texto, .sobre-imagem', { origin: 'left' });
scrollReveal.reveal('.hero-imagem, .sobre-texto', { origin: 'right' });
scrollReveal.reveal('.card, .projeto, footer', { origin: 'bottom', interval: 100 });

// Menu hambúrguer (mobile)
const botaoMenu = document.querySelector('.menu-toggle');
const navegacao = document.querySelector('.cabecalho nav');

botaoMenu.addEventListener('click', () => {
  const aberto = navegacao.classList.toggle('aberto');
  botaoMenu.setAttribute('aria-expanded', aberto);
});

navegacao.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navegacao.classList.remove('aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
  });
});

// Destaca no menu a seção que está visível
const links = document.querySelectorAll('.menu a');
const secoes = document.querySelectorAll('main section, footer');

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      links.forEach((l) => l.classList.toggle('ativo', l.getAttribute('href') === '#' + entrada.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });

secoes.forEach((s) => observador.observe(s));