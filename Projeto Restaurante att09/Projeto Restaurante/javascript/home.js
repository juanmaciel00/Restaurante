// Menu mobile acessível
const btn = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');

btn?.addEventListener('click', ()=>{
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
});
