document.addEventListener('DOMContentLoaded', function () {
  // Seleciona o formulário e elementos de mensagem
  const formLogin = document.getElementById('form-login');
  const mensagemEl = document.getElementById('login-mensagem');
  const emailEl = document.getElementById('login-email');
  const senhaEl = document.getElementById('login-senha');

  // Ao enviar o formulário
  formLogin.addEventListener('submit', function (event) {
    event.preventDefault(); // impede o envio padrão

    const email = emailEl.value.trim();
    const senha = senhaEl.value.trim();

    // validação simples  (sem backend)
    if (!email || !senha) {
      mensagemEl.textContent = 'Preencha e-mail e senha para continuar.';
      return;
    }

    // só esta simulando q o login deu certo.

    // Marca usuário como "logado" no localStorage
    localStorage.setItem('usuarioLogado', 'true');

    // Limpa mensagem de erro (se houver)
    mensagemEl.textContent = '';

    // Redireciona pro cardápio 
    window.location.href = 'cardapio.html';
  });
});
