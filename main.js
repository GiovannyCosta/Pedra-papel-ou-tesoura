const choices = ["Pedra", "Papel", "Tesoura"];
const winsAgainst = {
  Pedra: "Tesoura",
  Papel: "Pedra",
  Tesoura: "Papel",
};

const result = document.getElementById("result");
const roundStatus = document.getElementById("round-status");
const playerScore = document.getElementById("player-score");
const botScore = document.getElementById("bot-score");
const playerChoice = document.getElementById("player-choice");
const botChoice = document.getElementById("bot-choice");
const choiceButtons = document.querySelectorAll(".choice-button");

let score = {
  player: 0,
  bot: 0,
};

function getBotChoice() {
  return choices[Math.floor(Math.random() * choices.length)];
}

function getRoundResult(playerMove, botMove) {
  if (playerMove === botMove) {
    return "draw";
  }

  return winsAgainst[playerMove] === botMove ? "player" : "bot";
}

function updateSelectedButton(playerMove) {
  choiceButtons.forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.choice === playerMove);
  });
}

function updateScoreboard(roundWinner) {
  if (roundWinner === "player") {
    score.player += 1;
  }

  if (roundWinner === "bot") {
    score.bot += 1;
  }

  playerScore.textContent = score.player;
  botScore.textContent = score.bot;
}

function updateRoundText(playerMove, botMove, roundWinner) {
  playerChoice.textContent = playerMove;
  botChoice.textContent = botMove;

  if (roundWinner === "draw") {
    roundStatus.textContent = "Empate";
    result.textContent = `Voces dois escolheram ${playerMove}. A rodada ficou empatada.`;
    return;
  }

  if (roundWinner === "player") {
    roundStatus.textContent = "Voce venceu";
    result.textContent = `${playerMove} vence ${botMove}. Ponto para voce!`;
    return;
  }

  roundStatus.textContent = "Bot venceu";
  result.textContent = `${botMove} vence ${playerMove}. Ponto para o bot.`;
}

function playRound(playerMove) {
  const botMove = getBotChoice();
  const roundWinner = getRoundResult(playerMove, botMove);

  updateSelectedButton(playerMove);
  updateScoreboard(roundWinner);
  updateRoundText(playerMove, botMove, roundWinner);
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.dataset.choice);
  });
});
