
/*  
// plano geral:
    rock paper scissors 
      primeiro, o uruário irá escrever "pedra" ou "papel" ou "tesoura"
        processar a entrada
      a maquina vao 'escolher' 'aleatoriamente' uma opção 
      comparar as duas respostas e devinir o vencedor do round 
      mostrar a pontuação atual dos jogadores
      repetir esse processo ate que algum dos dois chegue a 5 pontos.  

// pseudocode 
   //criando em linguagem natural, o funcionamento do codigo

//inicio 
// considerando o uso de variáveis glovbais**




  entradaUsr(){
    resposta = input("escreva uma das três opções para jogar:pedra, papel ou tesoura")
    return resposta; 
  }
  entradaMaq(){
    lista["pedra","papel","tesoura"]
    escolha = escolhaAleatoria(lista)
    return escolha;
    }
    
  jogarRodada(jogador1, jogador2){
    se (jogador1 == jogador2){return "Empate. Jogue Novamente"}
    
    se(jogador1 == "pedra" e jogador2 =="tesoura"
    ou jogador1 == "papel" e jogador2 == "pedra"
    ou jogador1 == "tesoura" e jogador2 =="papel"){
      escoreUsr += 1
      retunr "placar: "escoreUsr "x" escoreMaq 
      }
      
      se(jogador2 == "pedra" e jogador1 =="tesoura"
      ou jogador2 == "papel" e jogador1 == "pedra"
      ou jogador2 == "tesoura" e jogador1 =="papel") 
    {
      escoreMaq +=1
      retunr "placar: (você)" escoreUsr "x" escoreMaq "(Maquina)" 
    }

  defina escoreUsr, escoreMaq = 0;
  enquanto escoreUsr !=5 ou escoreMaq !=5;
    jogarRodada(entradaUsr(), entradaMaq())

//fim

sobre a parte escolha=aleatório(lista)
para fazermos uma aplicação pratica, decidi usar o switch, Math.floor(arredonda para baixo) Math.random()

//inicio
let numeroAleatorio = Math.floor(Match.random() * 3)

switch(numeroAleatorio){
    case 0:
      return "pedra";
    case 1:
      return "papel";
    case 2:
      return "tesoura";
}
//fim
      
*/
let rodadasTotal = 0;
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

function entradaUsr() {
  let resposta = prompt("Por favor, escolha entre: Papel, Tesoura, Pedra\n(use o console para ver os resultados)");
  resposta = resposta.trim().toLowerCase();
  return resposta;
}

function entradaMaq() {
  let resposta = respostaAleatoria();
  return resposta;
}

function jogarRodada(jogador1, jogador2) {
  rodadasTotal += 1;
  console.log(`Round atual: ${rodadasTotal}`);
  console.log(`jogadas da rodada: (você) ${jogador1}x${jogador2} (Maquina)`);

  if (jogador1 === jogador2) {
    return "Empate. Jogue novamente.";
  }

  if (
    (jogador1 === "pedra" && jogador2 === "tesoura") ||
    (jogador1 === "papel" && jogador2 === "pedra") ||
    (jogador1 === "tesoura" && jogador2 === "papel")
  ) {
    vitoriasUsr += 1;
    return `vitória!\n Placar Atual:${vitoriasUsr}x${vitoriasMaq}`;
  } else {
    vitoriasMaq += 1;
    return `Derrota!\n Placar Atual:${vitoriasUsr}x${vitoriasMaq}`;
  }
}

while (vitoriasUsr < 5 && vitoriasMaq < 5) {
  console.log(jogarRodada(entradaUsr(), entradaMaq()));
}