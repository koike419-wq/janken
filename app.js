const CHOICES = {
  rock: { emoji: "\u270A", name: "グー", beats: "scissors" },
  scissors: { emoji: "\u270C\uFE0F", name: "チョキ", beats: "paper" },
  paper: { emoji: "\uD83D\uDD90\uFE0F", name: "パー", beats: "rock" },
};

const state = {
  playerScore: 0,
  computerScore: 0,
  drawScore: 0,
};

const playerHandEl = document.getElementById("player-hand");
const computerHandEl = document.getElementById("computer-hand");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const drawScoreEl = document.getElementById("draw-score");
const resultEl = document.getElementById("result");
const resetBtn = document.getElementById("reset-btn");
const choiceBtns = document.querySelectorAll(".choice-btn");

function getComputerChoice() {
  const keys = Object.keys(CHOICES);
  return keys[Math.floor(Math.random() * keys.length)];
}

function judge(player, computer) {
  if (player === computer) return "draw";
  if (CHOICES[player].beats === computer) return "win";
  return "lose";
}

function play(playerChoice) {
  const computerChoice = getComputerChoice();
  const result = judge(playerChoice, computerChoice);

  playerHandEl.classList.remove("animate");
  computerHandEl.classList.remove("animate");
  void playerHandEl.offsetWidth;

  playerHandEl.textContent = CHOICES[playerChoice].emoji;
  computerHandEl.textContent = CHOICES[computerChoice].emoji;
  playerHandEl.classList.add("animate");
  computerHandEl.classList.add("animate");

  resultEl.className = "result " + result;

  if (result === "win") {
    state.playerScore++;
    resultEl.textContent =
      CHOICES[playerChoice].name +
      " vs " +
      CHOICES[computerChoice].name +
      " \u2014 あなたの勝ち!";
  } else if (result === "lose") {
    state.computerScore++;
    resultEl.textContent =
      CHOICES[playerChoice].name +
      " vs " +
      CHOICES[computerChoice].name +
      " \u2014 あなたの負け\u2026";
  } else {
    state.drawScore++;
    resultEl.textContent =
      CHOICES[playerChoice].name +
      " vs " +
      CHOICES[computerChoice].name +
      " \u2014 あいこ!";
  }

  playerScoreEl.textContent = state.playerScore;
  computerScoreEl.textContent = state.computerScore;
  drawScoreEl.textContent = state.drawScore;

  choiceBtns.forEach(function (btn) {
    btn.classList.toggle("selected", btn.dataset.choice === playerChoice);
  });
}

function reset() {
  state.playerScore = 0;
  state.computerScore = 0;
  state.drawScore = 0;
  playerScoreEl.textContent = "0";
  computerScoreEl.textContent = "0";
  drawScoreEl.textContent = "0";
  playerHandEl.textContent = "?";
  computerHandEl.textContent = "?";
  resultEl.textContent = "";
  resultEl.className = "result";
  choiceBtns.forEach(function (btn) {
    btn.classList.remove("selected");
  });
}

choiceBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    play(btn.dataset.choice);
  });
});

resetBtn.addEventListener("click", reset);
