var url = "https://rickandmortyapi.com/api/character";

function mostrarPersonagens(personagens) {
  var lista = document.getElementById("lista");
  lista.innerHTML = "";

  for (var i = 0; i < personagens.length; i++) {
    var p = personagens[i];

    lista.innerHTML +=
      '<div class="card">' +
        '<img src="' + p.image + '" alt="' + p.name + '">' +
        '<h3>' + p.name + '</h3>' +
        '<p>Status: ' + p.status + '</p>' +
        '<p>Espécie: ' + p.species + '</p>' +
        '<p>Origem: ' + p.origin.name + '</p>' +
      '</div>';
  }
}


function carregar(endereco) {
  var mensagem = document.getElementById("mensagem");
  mensagem.innerHTML = "Carregando...";

  fetch(endereco)
    .then(function (resposta) {
      if (!resposta.ok) {
        throw new Error("Nenhum personagem encontrado.");
      }
      return resposta.json();
    })
    .then(function (dados) {
      mensagem.innerHTML = "";
      mostrarPersonagens(dados.results);
    })
    .catch(function (erro) {
      document.getElementById("lista").innerHTML = "";
      mensagem.innerHTML = "Erro: " + erro.message;
    });
}

function buscar() {
  var nome = document.getElementById("campoBusca").value;
  carregar(url + "?name=" + nome);
}

carregar(url);