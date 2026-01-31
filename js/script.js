
  const burger = document.getElementById('burger');
  const menu = document.querySelector('.header__menu');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    menu.classList.toggle('active');
  });

