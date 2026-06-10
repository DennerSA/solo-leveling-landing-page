document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('[data-tab-button]');
  const questions = document.querySelectorAll('[data-faq-question]');

  const heroSection = document.querySelector('.hero');
  const alturaHero = heroSection.clientHeight;

  window.addEventListener('scroll', () => {
    const posicaoAtual = window.scrollY;

    if (posicaoAtual < alturaHero) {
      ocultaElementosDoHeader();
    } else {
      exibeElementosDoHeader();
    }
  });

  function ocultaElementosDoHeader() {
    const header = document.querySelector('.header');
    header.classList.add('header--is-hidden');
  }

  function exibeElementosDoHeader() {
    const header = document.querySelector('.header');
    header.classList.remove('header--is-hidden');
  }

  // Secao de atracoes, programacao das abas
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function (botao) {
      const abaAlvo = botao.currentTarget.dataset.tabButton;
      const aba = document.querySelector(`[data-tab-id="${abaAlvo}"]`);
      esconderAbas();
      aba.classList.add('shows__list--is-active');
      removeBotaoAtivo();
      botao.target.classList.add('shows__tabs__button--is-active');
    });
  }

  // Secao FAQ, accordion 
  for (let i = 0; i < questions.length; i++) {
    questions[i].addEventListener('click', abrirOuFecharResposta);
  }

  // Carrossel de Personagens
  iniciarCarrossel();
});

function abrirOuFecharResposta(elemento) {
  const classe = 'faq__questions__item--is-open';
  const elementoPai = elemento.currentTarget.parentNode;
  elementoPai.classList.toggle(classe);
}

function iniciarCarrossel() {
  const carrosselContainers = document.querySelectorAll('.personagem-carousel');

  carrosselContainers.forEach((container) => {
    const carouselDiv = container.querySelector('.carousel-container');
    const prevBtn = container.querySelector('.carousel-prev');
    const nextBtn = container.querySelector('.carousel-next');
    const dots = container.querySelectorAll('.carousel-dots .dot');

    let currentIndex = 0;
    const totalImages = carouselDiv.querySelectorAll('img').length;

    function atualizarCarrossel() {
      const offset = -currentIndex * 100;
      carouselDiv.style.transform = `translateX(${offset}%)`;

      // Atualizar dots
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
      });
    }

    function proximaImagem() {
      currentIndex = (currentIndex + 1) % totalImages;
      atualizarCarrossel();
    }

    function imagemAnterior() {
      currentIndex = (currentIndex - 1 + totalImages) % totalImages;
      atualizarCarrossel();
    }

    prevBtn.addEventListener('click', imagemAnterior);
    nextBtn.addEventListener('click', proximaImagem);

    // Clique nos dots
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        currentIndex = parseInt(dot.dataset.index);
        atualizarCarrossel();
      });
    });
  });
}

function removeBotaoAtivo() {
  const buttons = document.querySelectorAll('[data-tab-button]');
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove('shows__tabs__button--is-active');
  }
}
function esconderAbas() {
  const tabsContainer = document.querySelectorAll('[data-tab-id]');

  for (let i = 0; i < tabsContainer.length; i++) {
    tabsContainer[i].classList.remove('shows__list--is-active');
  }
}