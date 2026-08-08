const { MOVES, determineWinner, createMoveBag, progressScale } = TrincaCore;
const GOAL = 10;
const REACTIONS = {
  botWinning: ["😘", "🔥", "😏", "🥱", "🤖", "😎", "🤭"],
  botLosing: ["😡", "🤬", "😤", "🙄", "🤨", "😵‍💫", "💢"],
  draw: ["😐", "🤔", "👀"],
};
const ROUND_DELAY = 700;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const ui = {
  game: $("#game"),
  arena: $("#arena"),
  result: $("#result"),
  status: $("#round-status"),
  playerScore: $("#player-score"),
  botScore: $("#bot-score"),
  playerProgress: $("#player-progress"),
  botProgress: $("#bot-progress"),
  playerHand: $("#player-hand"),
  botHand: $("#bot-hand"),
  playerChoice: $("#player-choice"),
  botChoice: $("#bot-choice"),
  round: $("#round-number"),
  playerStreak: $("#player-streak"),
  botStreak: $("#bot-streak"),
  history: $("#history-list"),
  modal: $("#match-modal"),
  particles: $("#particles"),
  sound: $("#sound-toggle"),
  botEmotes: $("#bot-emotes"),
  cooldown: $("#cooldown"),
  cooldownBar: $("#cooldown-bar"),
  cooldownText: $("#cooldown-text"),
};

let state = {
  player: 0,
  bot: 0,
  round: 1,
  streak: 0,
  botStreak: 0,
  history: [],
  locked: false,
  muted: false,
  match: 1,
  mode: "round",
};
let audioContext;
let moveBag = [];
let cooldownTimer;

window.addEventListener("load", () =>
  setTimeout(() => $("#loader").classList.add("is-hidden"), 1150),
);

function tone(frequency, duration = 0.09, type = "sine", volume = 0.035) {
  if (state.muted) return;
  audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(volume, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + duration,
  );
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

function playAudio(id, volume = 0.55) {
  if (state.muted) return;
  const audio = $(id);
  audio.volume = volume;
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

function botMove() {
  if (!moveBag.length) {
    moveBag = createMoveBag();
  }
  return moveBag.pop();
}

function setButtons(disabled) {
  $$(".choice-button").forEach((button) => {
    button.disabled = disabled;
  });
}

function renderScore() {
  ui.playerScore.textContent = state.player;
  ui.botScore.textContent = state.bot;
  const scale = progressScale(state.mode, state.player, state.bot, GOAL);
  ui.playerProgress.style.width = `${Math.min(100, (state.player / scale) * 100)}%`;
  ui.botProgress.style.width = `${Math.min(100, (state.bot / scale) * 100)}%`;
  ui.round.textContent = `ROUND ${String(state.round).padStart(2, "0")}`;
  ui.playerStreak.textContent =
    state.streak >= 2 ? `🔥 SEQUÊNCIA DE ${state.streak}` : "PRONTO PARA LUTAR";
  ui.botStreak.textContent =
    state.botStreak >= 2
      ? `⚠ SEQUÊNCIA DE ${state.botStreak}`
      : "MODO IMPREVISÍVEL";
  ui.history.innerHTML = Array.from({ length: 5 }, (_, i) => {
    const item = state.history[i];
    return item
      ? `<i class="${item.result}">${MOVES[item.move].emoji}</i>`
      : "<i>—</i>";
  }).join("");
}

function launchBotEmotes(kind, milestone = false) {
  if (!milestone && Math.random() > 0.38) return;
  const pool = REACTIONS[kind];
  const amount = milestone ? 2 + Math.floor(Math.random() * 2) : 1;
  for (let i = 0; i < amount; i++) {
    const emoji = document.createElement("i");
    emoji.textContent = pool[Math.floor(Math.random() * pool.length)];
    emoji.style.setProperty("--emote-x", `${-28 + Math.random() * 56}px`);
    emoji.style.setProperty("--emote-delay", `${i * 110}ms`);
    emoji.style.setProperty("--emote-rotate", `${-20 + Math.random() * 40}deg`);
    ui.botEmotes.appendChild(emoji);
    setTimeout(() => emoji.remove(), 1800 + i * 110);
  }
  if (milestone) {
    ui.game.classList.remove("milestone-shake");
    void ui.game.offsetWidth;
    ui.game.classList.add("milestone-shake");
    setTimeout(() => ui.game.classList.remove("milestone-shake"), 650);
    tone(kind === "botWinning" ? 660 : 125, 0.32, "sawtooth", 0.045);
  }
}

function startCooldown() {
  // O relógio bloqueia mouse e teclado até a próxima rodada estar liberada.
  clearInterval(cooldownTimer);
  const startedAt = performance.now();
  ui.cooldown.classList.add("active");
  ui.cooldownBar.style.width = "0%";
  const update = () => {
    const elapsed = performance.now() - startedAt;
    const remaining = Math.max(0, ROUND_DELAY - elapsed);
    ui.cooldownBar.style.width = `${Math.min(100, (elapsed / ROUND_DELAY) * 100)}%`;
    ui.cooldownText.textContent =
      remaining > 0
        ? `PRÓXIMA JOGADA EM ${(remaining / 1000).toFixed(1)}s`
        : "PODE JOGAR!";
    if (remaining <= 0) {
      clearInterval(cooldownTimer);
      state.locked = false;
      setButtons(false);
      ui.cooldown.classList.remove("active");
      setTimeout(() => {
        ui.cooldownText.textContent = "PRONTO PARA JOGAR";
        ui.cooldownBar.style.width = "0%";
      }, 500);
    }
  };
  update();
  cooldownTimer = setInterval(update, 50);
}

function animateParticles(type) {
  const symbols = type === "victory" ? ["★", "✦", "●", "◆"] : ["×", "!", "▲"];
  ui.particles.innerHTML = Array.from(
    { length: type === "victory" ? 42 : 22 },
    (_, i) =>
      `<i style="--x:${Math.random() * 100}%;--delay:${Math.random() * 0.8}s;--drift:${-80 + Math.random() * 160}px;--hue:${i * 17}">${symbols[i % symbols.length]}</i>`,
  ).join("");
  ui.particles.className = `particles ${type}`;
  setTimeout(() => {
    ui.particles.className = "particles";
    ui.particles.innerHTML = "";
  }, 3600);
}

function finishMatch(victory) {
  state.locked = true;
  setButtons(true);
  const card = ui.modal.querySelector(".modal-card");
  card.className = `modal-card ${victory ? "victory" : "defeat"}`;
  $("#modal-icon").textContent = victory ? "🏆" : "💥";
  $("#modal-kicker").textContent = victory ? "10 VITÓRIAS" : "10 DERROTAS";
  $("#modal-title").innerHTML = victory
    ? "VOCÊ DOMINOU<br>A ARENA!"
    : "A ARENA<br>VENCEU DESTA VEZ";
  $("#modal-copy").textContent = victory
    ? "Uma sequência digna de campeão."
    : "Respire, ajuste a estratégia e busque a revanche.";
  $("#final-player").textContent = state.player;
  $("#final-bot").textContent = state.bot;
  animateParticles(victory ? "victory" : "defeat");
  if (victory) playAudio("#sound-achievement", 0.7);
  else {
    tone(130, 0.7, "sawtooth", 0.06);
    ui.game.classList.add("defeat-shake");
  }
  setTimeout(() => {
    ui.modal.hidden = false;
    requestAnimationFrame(() => ui.modal.classList.add("show"));
  }, 700);
}

function reveal(player, bot, result) {
  // A pontuação só muda depois que a escolha do bot é revelada ao jogador.
  ui.botHand.classList.remove("mystery", "thinking");
  ui.botHand.textContent = MOVES[bot].emoji;
  ui.botChoice.textContent = bot.toUpperCase();
  ui.arena.classList.remove("round-win", "round-loss", "round-draw");
  void ui.arena.offsetWidth;

  if (result === "draw") {
    state.streak = 0;
    state.botStreak = 0;
    ui.status.textContent = "EMPATE";
    ui.result.textContent = `${player} contra ${bot}. Ninguém pontuou.`;
    ui.arena.classList.add("round-draw");
    tone(240, 0.18, "triangle");
    launchBotEmotes("draw");
  } else if (result === "player") {
    state.player++;
    state.streak++;
    state.botStreak = 0;
    ui.status.textContent = "VOCÊ VENCEU";
    ui.result.textContent = `${player} vence ${bot}. Belo golpe!`;
    ui.arena.classList.add("round-win");
    playAudio(state.streak >= 3 ? "#sound-streak" : "#sound-win", 0.45);
    launchBotEmotes("botLosing", state.player % 5 === 0);
  } else {
    state.bot++;
    state.botStreak++;
    state.streak = 0;
    ui.status.textContent = "BOT VENCEU";
    ui.result.textContent = `${bot} vence ${player}. Hora da revanche.`;
    ui.arena.classList.add("round-loss");
    tone(150, 0.28, "sawtooth", 0.045);
    launchBotEmotes("botWinning", state.bot % 5 === 0);
  }

  state.history.unshift({ move: player, result });
  state.history = state.history.slice(0, 5);
  state.round++;
  renderScore();
  if (state.mode === "round" && (state.player === GOAL || state.bot === GOAL))
    finishMatch(state.player === GOAL);
  else startCooldown();
}

function playRound(player) {
  if (state.locked) return;
  state.locked = true;
  setButtons(true);
  tone(420, 0.06, "square", 0.025);
  const bot = botMove();
  $$(".choice-button").forEach((button) =>
    button.classList.toggle("selected", button.dataset.choice === player),
  );
  setTimeout(
    () =>
      $$(".choice-button").forEach((button) =>
        button.classList.remove("selected"),
      ),
    180,
  );
  ui.playerHand.textContent = MOVES[player].emoji;
  ui.playerChoice.textContent = player.toUpperCase();
  ui.botHand.textContent = "?";
  ui.botHand.classList.add("mystery", "thinking");
  ui.botChoice.textContent = "PENSANDO...";
  ui.status.textContent = "DUELO";
  ui.result.textContent = "O bot está escolhendo...";
  setTimeout(() => reveal(player, bot, determineWinner(player, bot)), 720);
}

function resetMatch() {
  state = {
    ...state,
    player: 0,
    bot: 0,
    round: 1,
    streak: 0,
    botStreak: 0,
    history: [],
    locked: false,
    match: state.match + 1,
  };
  moveBag = [];
  clearInterval(cooldownTimer);
  ui.botEmotes.innerHTML = "";
  ui.cooldown.classList.remove("active");
  ui.cooldownText.textContent = "PRONTO PARA JOGAR";
  ui.cooldownBar.style.width = "0%";
  $("#match-number").textContent = String(state.match).padStart(2, "0");
  ui.modal.classList.remove("show");
  ui.modal.hidden = true;
  ui.game.classList.remove("defeat-shake");
  ui.arena.classList.remove("round-win", "round-loss", "round-draw");
  ui.playerHand.textContent = "?";
  ui.botHand.textContent = "?";
  ui.botHand.classList.add("mystery");
  ui.playerChoice.textContent = "AGUARDANDO";
  ui.botChoice.textContent = "OCULTA";
  ui.status.textContent = "ESCOLHA";
  ui.result.textContent = "Escolha sua arma. O bot não vai pegar leve.";
  $$(".choice-button").forEach((button) => button.classList.remove("selected"));
  setButtons(false);
  renderScore();
}

$$(".choice-button").forEach((button) =>
  button.addEventListener("click", () => {
    playRound(button.dataset.choice);
    button.blur();
  }),
);
$$(".mode-switch button").forEach((button) =>
  button.addEventListener("click", () => {
    if (state.mode === button.dataset.mode) {
      button.blur();
      return;
    }
    state.mode = button.dataset.mode;
    $$(".mode-switch button").forEach((item) =>
      item.classList.toggle("active", item === button),
    );
    $("#target-label").textContent =
      state.mode === "round" ? "PRIMEIRO A" : "SEM LIMITE";
    $("#target-value").textContent = state.mode === "round" ? "10" : "∞";
    resetMatch();
    button.blur();
  }),
);
document.addEventListener("keydown", (event) => {
  if (!ui.modal.hidden && (event.key === "Enter" || event.key === " "))
    return resetMatch();
  const move = { 1: "Pedra", 2: "Papel", 3: "Tesoura" }[event.key];
  if (move) playRound(move);
});
$("#reset-button").addEventListener("click", resetMatch);
$("#play-again").addEventListener("click", resetMatch);
ui.sound.addEventListener("click", () => {
  state.muted = !state.muted;
  ui.sound.textContent = state.muted ? "🔇" : "🔊";
  ui.sound.setAttribute(
    "aria-label",
    state.muted ? "Ativar som" : "Desativar som",
  );
  ui.sound.title = state.muted ? "Som desligado" : "Som ligado";
  if (!state.muted) tone(520);
});
renderScore();
