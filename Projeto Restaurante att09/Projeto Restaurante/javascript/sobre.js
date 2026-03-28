// ANIMAÇÃO DE APARIÇÃO PARA A PÁGINA SOBRE NÓS

// Seleciona elementos que devem animar ao aparecer na tela
const elementosAnimados = document.querySelectorAll(".sobre-texto, .sobre-img");

// Função que aplica a animação quando o elemento entra na área visível
function animarAparecimento() {
  elementosAnimados.forEach(elemento => {
    const posicao = elemento.getBoundingClientRect().top;
    const alturaTela = window.innerHeight;

    // Se o elemento entrar na área visível, ativa a classe "aparecer"
    if (posicao < alturaTela - 80) {
      elemento.classList.add("aparecer");
    }
  });
}

// Ativa ao rolar a página
window.addEventListener("scroll", animarAparecimento);

// Ativa imediatamente ao carregar, caso já esteja visível
animarAparecimento();
