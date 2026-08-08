(function exposeGameCore(root, factory) {
  const api = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.TrincaCore = api;
  }
})(
  typeof globalThis !== "undefined" ? globalThis : this,
  function createGameCore() {
    const MOVES = {
      Pedra: { beats: "Tesoura", emoji: "🪨" },
      Papel: { beats: "Pedra", emoji: "📄" },
      Tesoura: { beats: "Papel", emoji: "✂️" },
    };

    // Mantém a regra central isolada da interface para facilitar testes.
    function determineWinner(player, bot) {
      if (!MOVES[player] || !MOVES[bot]) {
        throw new TypeError("Jogada inválida");
      }

      if (player === bot) return "draw";
      return MOVES[player].beats === bot ? "player" : "bot";
    }

    // Embaralha um conjunto completo para evitar repetições injustas do bot.
    function createMoveBag(random = Math.random) {
      const bag = Object.keys(MOVES);

      for (let index = bag.length - 1; index > 0; index--) {
        const target = Math.floor(random() * (index + 1));
        [bag[index], bag[target]] = [bag[target], bag[index]];
      }

      return bag;
    }

    function progressScale(mode, playerScore, botScore, goal = 10) {
      return mode === "round" ? goal : Math.max(goal, playerScore, botScore);
    }

    return { MOVES, determineWinner, createMoveBag, progressScale };
  },
);
