const PRODUTOS = {
  'Prato-1': {
    nome: 'Peixe do Dia / Mix de Legumes / Quinoa',
    imagem: './img/prato1.jpg',
    descricao: 'Peixe grelhado, mix de legumes, duo de quinoa, molho de ervas.',
    preco: 'R$ 97,00'
  },
  'Prato-2': {
    nome: 'Espaguete Carbonara',
    imagem: './img/prato2.jpg',
    descricao: 'Espaguete Carbonara, finalizado à mesa, flambado com maçarico no parmesão maturado 12 meses de 32kg, finalizado com bacon crocante, farofa de brioche Maison, cebolete e gema de ovo caipira.',
    preco: 'R$ 96,00'
  },
  'Prato-3': {
    nome: 'Costela Prensada',
    imagem: './img/prato3.jpg',
    descricao: 'Costela bovina prensada cozida em baixa temperatura, molho demi glace, purê de batata baroa e farofa crocante de bacon com ervas frescas.',
    preco: 'R$ 75,90'
  },
  'Prato-4': {
    nome: 'Lasanha Mil Folhas de Costela',
    imagem: './img/prato4.jpg',
    descricao: 'Camadas deliciosas da nossa massa fresca, recheada com ragu de costela, fonduta de queijo parmesão e molho de tomate da casa.',
    preco: 'R$ 74,90'
  },
  'Prato-5': {
    nome: 'Fetuccine Al Limone Com Camarão',
    imagem: './img/prato5.jpg',
    descricao: 'Massa fresca fabricada na casa, molho levinho de limão siciliano, camarão e lâminas de amêndoas.',
    preco: 'R$ 79,90'
  },
  'Prato-6': {
    nome: 'Peixe Caiçara',
    imagem: './img/prato6.jpg',
    descricao: 'Peixe grelhado com gremolata, banana da terra grelhada e molho super potente de moqueca.',
    preco: 'R$ 84,90'
  },
  'Prato-7': {
    nome: 'Carne de Porco',
    imagem: './img/prato7.jpg',
    descricao: 'Copa lombo marinado por 12h no tempero asiático. Acompanha aipim cozido na manteiga e farofa de banana',
    preco: 'R$ 59,90'
  },
  'Prato-8': {
    nome: 'Berinjela Com Missô',
    imagem: './img/prato8.jpg',
    descricao: 'Berinjela grelhada com missô, farofinha crocante com gergelim, risoto de beterraba e catupiry de castanha de caju.',
    preco: 'R$ 52,90'
  },

  // Exemplo de sobremesas
  'Sobremesa-1': {
    nome: 'Cheesecake de frutas vermelhas',
    imagem: './img/sobremesa1.jpg',
    descricao: 'Cheesecake cremoso sobre base crocante, finalizado com calda de frutas vermelhas frescas.',
    preco: 'R$ 29,90'
  },
  'Sobremesa-2': {
    nome: 'Choux Cream',
    imagem: './img/sobremesa2.jpg',
    descricao: 'Massa choux crocante recheada com nosso delicioso creme de baunilha, calda de brigadeiro quentinha e crocantes de amêndoas.',
    preco: 'R$ 29,90'
  },

  'Sobremesa-3': {
    nome: 'Tiramisu Clássico',
    imagem: './img/sobremesa3.jpg',
    descricao: 'Clássica sobremesa italiana feita com camadas de biscoito champagne embebidas em café, creme de mascarpone e cacau em pó.',
    preco: 'R$ 32,90'
  },
  'Sobremesa-4': {
    nome: 'Petit Gâteau',
    imagem: './img/sobremesa4.jpg',
    descricao: 'Bolo de chocolate com interior cremoso e quente, servido com uma bola de sorvete de baunilha.',
    preco: 'R$ 34,90'
  },

  // Exemplo de bebidas
  'Bebida-1': {
    nome: 'Vinho Tinto',
    imagem: './img/bebida1.jpg',
    descricao: 'Taça de vinho tinto selecionado, com taninos macios e notas de frutas maduras.',
    preco: 'R$ 39,00'
  },
  'Bebida-2': {
    nome: 'Limonada de Hibisco',
    imagem: './img/bebida2.jpg',
    descricao: 'Drink refrescante à base de espumante, bitter e cítricos, servido bem gelado.',
    preco: 'R$ 29,00'
  },

  'Bebida-3': {
    nome: 'Smoothie de Frutas Vermelhas',
    imagem: './img/bebida3.jpg',
    descricao: 'Bebida refrescante feita com água com gás e xarope de frutas (Maçã Verde, Morango ou Limão Siciliano).',
    preco: 'R$ 18,90'
  },

  'Bebida-4': {
    nome: 'Suco Natural',
    imagem: './img/bebida4.jpg',
    descricao: 'Suco da fruta feito na hora. Opções: Laranja, Limão ou Abacaxi com Hortelã.',
    preco: 'R$ 14,00'
  }
};

function obterIdDoProduto() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

function usuarioEstaLogado() {
  return localStorage.getItem('usuarioLogado') === 'true';
}

document.addEventListener('DOMContentLoaded', function () {
  const imgEl = document.getElementById('produto-imagem');
  const nomeEl = document.getElementById('produto-nome');
  const descEl = document.getElementById('produto-descricao');
  const precoEl = document.getElementById('produto-preco');
  const msgEl = document.getElementById('produto-mensagem');
  const btnPedido = document.getElementById('btn-pedido');

  const idProduto = obterIdDoProduto();

  if (!idProduto) {
    nomeEl.textContent = 'Produto não encontrado';
    descEl.textContent = '';
    precoEl.textContent = '';
    imgEl.style.display = 'none';
    msgEl.textContent = 'Nenhum item foi selecionado no cardápio.';
    btnPedido.style.display = 'none';
    return;
  }

  const produto = PRODUTOS[idProduto];

  if (!produto) {
    nomeEl.textContent = 'Produto não encontrado';
    descEl.textContent = '';
    precoEl.textContent = '';
    imgEl.style.display = 'none';
    msgEl.textContent = 'O item selecionado não está mais disponível.';
    btnPedido.style.display = 'none';
    return;
  }

  imgEl.src = produto.imagem;
  imgEl.alt = produto.nome;
  nomeEl.textContent = produto.nome;
  descEl.textContent = produto.descricao;
  precoEl.textContent = produto.preco;

  btnPedido.addEventListener('click', function () {
    if (!usuarioEstaLogado()) {
      msgEl.textContent = 'Você precisa estar cadastrado para concluir o pedido.';

      setTimeout(() => {
        window.location.href = 'cadastro.html';
      }, 1000);
    } else {

      msgEl.style.color = 'var(--verde)';
      msgEl.textContent = 'Pedido realizado com sucesso!';
    }
  });
});
