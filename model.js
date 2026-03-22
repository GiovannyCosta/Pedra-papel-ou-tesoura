var prompt = require("prompt-sync")();

const gameModel = ["Pedra", "Papel", "Tesoura"];
const randonSelected = gameModel[Math.floor(Math.random() * gameModel.length)];

console.log("--- Jogo: Pedra, Papel ou Tesoura ---");
console.log("Escolha: [1] Pedra, [2] Papel, [3] Tesoura");

// 1. Recebe a entrada do jogador
let jogadaJogador = prompt("Sua jogada: ");
let escolha = "";
let infoGame = "";

// 2. Define a escolha baseada no número digitado
switch (jogadaJogador) {
  case "1":
    escolha = gameModel[0];
    break;
  case "2":
    escolha = gameModel[1];
    break;
  case "3":
    escolha = gameModel[2];
    break;
  default:
    console.log("Opção inválida!");
    process.exit(); // Encerra o programa se a opção for inválida
}

// 3. Função para determinar o vencedor
function determinarVencedor(player, bot) {
  if (player === bot) {
    return "Empate!";
  } else if (
    (player === "Pedra" && bot === "Tesoura") ||
    (player === "Papel" && bot === "Pedra") ||
    (player === "Tesoura" && bot === "Papel")
  ) {
    return "Você venceu!";
  } else {
    return "O Bot venceu!";
  }
}

// 4. Executa e exibe os resultados
infoGame = determinarVencedor(escolha, randonSelected);

console.log("-----------------------");
console.log("Jogador escolheu: " + escolha);
console.log("Bot escolheu: " + randonSelected);
console.log("Resultado: " + infoGame);
console.log("-----------------------");
