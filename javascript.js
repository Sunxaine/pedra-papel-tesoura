
let vitoriasUsr = 0;
let vitoriasMaq = 0;

function respostaAleatoria() {
  let resposta = Math.floor(Math.random() * 3);

  switch (resposta) {
    case 0:
      return "pedra";
    case 1:
      return "papel";
    case 2:
      return "tesoura";
  }
}

function entradaUsr(resposta) {
  respostaLower = resposta.textContent.toLowerCase();
  jogarRodada(respostaLower, entradaMaq());
}
  
  function entradaMaq() {
    let resposta = respostaAleatoria();
    return resposta;
}

function jogarRodada(jogador1, jogador2) {
  if (jogador1 === jogador2) {
    resultado = "Empate";
    document.getElementById("resultado").textContent=resultado;
  }
  
  if (
    (jogador1 === "pedra" && jogador2 === "tesoura") ||
    (jogador1 === "papel" && jogador2 === "pedra")   ||
    (jogador1 === "tesoura" && jogador2 === "papel"))
    {
      vitoriasUsr += 1;
      document.getElementById("placarJogador").textContent=vitoriasUsr;
      resultado = "Vitória";
      document.getElementById("resultado").textContent=resultado;
      
    }else if(
      (jogador2 === "pedra" && jogador1 === "tesoura") ||
      (jogador2 === "papel" && jogador1 === "pedra")   ||
      (jogador2 === "tesoura" && jogador1=== "papel"))
      {
        vitoriasMaq += 1;
        document.getElementById("placarMaquina").textContent=vitoriasMaq;
        resultado = "Derrota";
        document.getElementById("resultado").textContent=resultado;
  }
  
}
