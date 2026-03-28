document.addEventListener('DOMContentLoaded', function () {
  // Seleciona o formulário e elementos de mensagem
  const formCadastro = document.getElementById('form-cadastro');
  const mensagemEl = document.getElementById('cadastro-mensagem');

  const nomeEl = document.getElementById('cad-nome');
  const emailEl = document.getElementById('cad-email');
  const telEl = document.getElementById('cad-telefone');
  const senhaEl = document.getElementById('cad-senha');
  const senha2El = document.getElementById('cad-senha2');

  // Ao enviar o formulário
  formCadastro.addEventListener('submit', function (event) {
    event.preventDefault(); // impede o envio padrão

    const nome = nomeEl.value.trim();
    const email = emailEl.value.trim();
    const telefone = telEl.value.trim();
    const senha = senhaEl.value.trim();
    const senha2 = senha2El.value.trim();

    // Validações básicas para o projeto
    if (!nome || !email || !senha || !senha2) {
      mensagemEl.textContent = 'Preencha todos os campos obrigatórios.';
      return;
    }

    if (senha.length < 6) {
      mensagemEl.textContent = 'A senha deve ter pelo menos 6 caracteres.';
      return;
    }

    if (senha !== senha2) {
      mensagemEl.textContent = 'As senhas não conferem.';
      return;
    }

    // Aqui você poderia "salvar" os dados no backend.
    // Para o projeto, vamos apenas simular o cadastro.

    // Marca como logado imediatamente após o cadastro
    localStorage.setItem('usuarioLogado', 'true');

    // Limpa mensagem de erro
    mensagemEl.style.color = 'var(--verde)';
    mensagemEl.textContent = 'Cadastro realizado com sucesso! Redirecionando...';

    // Redireciona para o cardápio depois de um pequeno delay
    setTimeout(() => {
      window.location.href = 'cardapio.html';
    }, 1200);
  });
});
