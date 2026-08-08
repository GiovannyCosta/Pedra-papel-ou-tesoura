const test = require("node:test");
const assert = require("node:assert/strict");
const {
  MOVES,
  determineWinner,
  createMoveBag,
  progressScale,
} = require("../src/js/game-core.js");

test("todas as jogadas vencem e perdem conforme a regra clássica", () => {
  assert.equal(determineWinner("Pedra", "Tesoura"), "player");
  assert.equal(determineWinner("Papel", "Pedra"), "player");
  assert.equal(determineWinner("Tesoura", "Papel"), "player");
  assert.equal(determineWinner("Pedra", "Papel"), "bot");
});

test("jogadas iguais resultam em empate", () => {
  Object.keys(MOVES).forEach((move) =>
    assert.equal(determineWinner(move, move), "draw"),
  );
});

test("jogadas inválidas são rejeitadas", () => {
  assert.throws(() => determineWinner("Lagarto", "Pedra"), /Jogada inválida/);
});

test("cada ciclo do bot contém as três jogadas sem repetição", () => {
  const bag = createMoveBag(() => 0.5);
  assert.deepEqual([...bag].sort(), ["Papel", "Pedra", "Tesoura"]);
});

test("modo infinito ajusta a escala ao maior placar", () => {
  assert.equal(progressScale("round", 15, 7), 10);
  assert.equal(progressScale("infinite", 15, 7), 15);
  assert.equal(progressScale("infinite", 2, 3), 10);
});
