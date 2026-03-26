// 1 - Filme Favorito
document.getElementById("btnFilme").addEventListener("click", function () {
  const escolha = parseInt(document.getElementById("filme").value);
  const res = document.getElementById("resFilme");
  let estilo = "";

  switch (escolha) {
    case 1:
      estilo = "Ação";
      break;
    case 2:
      estilo = "Comédia";
      break;
    case 3:
      estilo = "Drama";
      break;
    case 4:
      estilo = "Terror";
      break;
    case 5:
      estilo = "Ficção Científica";
      break;
    case 6:
      estilo = "Romance";
      break;
    default:
      estilo = null;
  }

  if (estilo) {
    res.textContent = "Seu estilo de filme favorito é: " + estilo;
    res.style.color = "green";
  } else {
    res.textContent = "Opção inválida!";
    res.style.color = "red";
  }
});

// 2 - Gênero Musical
document.getElementById("btnMusica").addEventListener("click", function () {
  const escolha = parseInt(document.getElementById("musica").value);
  const res = document.getElementById("resMusica");
  let genero = "";

  switch (escolha) {
    case 1:
      genero = "Rock";
      break;
    case 2:
      genero = "Pop";
      break;
    case 3:
      genero = "Hip Hop";
      break;
    case 4:
      genero = "Eletrônica";
      break;
    case 5:
      genero = "Jazz";
      break;
    case 6:
      genero = "Clássica";
      break;
    default:
      genero = null;
  }

  if (genero) {
    res.textContent = "Seu gênero musical preferido é: " + genero;
    res.style.color = "green";
  } else {
    res.textContent = "Opção inválida!";
    res.style.color = "red";
  }
});

// 3 - Tema Escolhido
document.getElementById("btnTema").addEventListener("click", function () {
  const escolha = parseInt(document.getElementById("tema").value);
  const res = document.getElementById("resTema");
  let mensagem = "";

  switch (escolha) {
    case 1:
      mensagem =
        "Você escolheu Tecnologia! Explore programação, inovação e gadgets.";
      break;
    case 2:
      mensagem =
        "Você escolheu Esportes! Desenvolva habilidades físicas e estratégias.";
      break;
    case 3:
      mensagem = "Você escolheu Ciência! Invista em experimentos e pesquisas.";
      break;
    case 4:
      mensagem = "Você escolheu Arte! Explore criatividade, pintura e música.";
      break;
    case 5:
      mensagem =
        "Você escolheu Viagens! Descubra culturas, geografia e aventuras.";
      break;
    default:
      mensagem = null;
  }

  if (mensagem) {
    res.textContent = mensagem;
    res.style.color = "green";
  } else {
    res.textContent = "Opção inválida!";
    res.style.color = "red";
  }
});
