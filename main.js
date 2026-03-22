const painelBot = document.getElementById("bot");
const placar = document.getElementById("placar");

const pedra = document.getElementById("pedra");
const papel = document.getElementById("papel");
const tesoura = document.getElementById("tesoura");

const gameMode = ["Pedra", "Papel", "Tesoura"];
let botWon = 0;
let jogadorWon = 0;
function jogadaJogador(jogada) {
  const gameRound = gameMode[Math.floor(Math.random() * gameMode.length)];
  console.log("Jogador escolheu: " + jogada);
  console.log("Bot escolheu: " + gameRound);
  determinarVencedor(jogada, gameRound);
  placar.innerHTML = `Placar: bot ${botWon} x jogador ${jogadorWon}`;
}
function determinarVencedor(jogadaJogador, jogadaBot) {
  if (jogadaJogador === jogadaBot) {
    painelBot.innerHTML = `O bot escolheu: ${jogadaBot}<br>Empate!`;
  } else if (
    (jogadaJogador === "Pedra" && jogadaBot === "Tesoura") ||
    (jogadaJogador === "Papel" && jogadaBot === "Pedra") ||
    (jogadaJogador === "Tesoura" && jogadaBot === "Papel")
  ) {
    painelBot.innerHTML = `O bot escolheu: ${jogadaBot}<br>Você venceu!`;
    jogadorWon++;
  } else {
    painelBot.innerHTML = `O bot escolheu: ${jogadaBot}<br>Você perdeu!`;
    botWon++;
  }
}

pedra.addEventListener("click", () => jogadaJogador("Pedra"));
papel.addEventListener("click", () => jogadaJogador("Papel"));
tesoura.addEventListener("click", () => jogadaJogador("Tesoura"));

// eu chamo a funcao jogadaJogador toda vez que clico em um dos botoes;
// em jogada jogadaJogador, todas as vezes que ela for chamada, a outra função determinarVencedor também é chamada
//
