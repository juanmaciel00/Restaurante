document.addEventListener('DOMContentLoaded', function () {
  const botoes = document.querySelectorAll('.filtro-cardapio');
  const pratos = document.querySelectorAll('.prato');

  function filtrarCardapio(categoria) {
    pratos.forEach(prato => {
      const categoriaPrato = prato.dataset.categoria;
      if (categoriaPrato === categoria) {
        prato.classList.remove('oculto');
      } else {
        prato.classList.add('oculto');
      }
    });
  }

  filtrarCardapio('principais');

  botoes.forEach(botao => {
    botao.addEventListener('click', () => {

      botoes.forEach(b => b.classList.remove('ativo'));
      botao.classList.add('ativo');

      const categoria = botao.dataset.categoria;
      filtrarCardapio(categoria);
    });
  });

  pratos.forEach(prato => {
    prato.addEventListener('click', () => {
      const id = prato.dataset.id;
      if(id) {
        window.location.href = `pedido.html?id=${id}`;
      }
    });
  });
});