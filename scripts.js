const result = document.querySelector(".result");
const humanScore = document.querySelector("#human-score");
const machineScore = document.querySelector("#machine-score");

const humanChoiceElement = document.querySelector(".human-choice");
const machineChoiceElement = document.querySelector(".machine-choice");

const totalRounds = document.querySelector(".total-rounds");
const totalWins = document.querySelector(".total-wins");
const totalDraws = document.querySelector(".total-draws");
const winRate = document.querySelector(".win-rate");

const choiceButtons = document.querySelectorAll(".choice-button");
const newGameButton = document.querySelector(".new-game-button");
const clearHistoryButton = document.querySelector(".clear-history-button");
const resetAllButton = document.querySelector(".reset-all-button");

const historyList = document.querySelector(".history-list");
const roundsCount = document.querySelector(".rounds-count");

const choices = {
  rock: {
    name: "Pedra",
    icon: "✊",
    beats: "scissors",
  },
  paper: {
    name: "Papel",
    icon: "🖐️",
    beats: "rock",
  },
  scissors: {
    name: "Tesoura",
    icon: "✌️",
    beats: "paper",
  },
};

const defaultData = {
  humanScore: 0,
  machineScore: 0,
  draws: 0,
  history: [],
};

let data = JSON.parse(localStorage.getItem("jokenpo-data")) || defaultData;
data = { ...defaultData, ...data };

let isPlaying = false;

function saveData() {
  localStorage.setItem("jokenpo-data", JSON.stringify(data));
}

function playHuman(humanChoice) {
  if (isPlaying) return;

  isPlaying = true;
  clearActiveButtons();

  const selectedButton = document.querySelector(
    `[data-choice="${humanChoice}"]`,
  );
  selectedButton.classList.add("active");

  const machineChoice = playMachine();

  humanChoiceElement.textContent = choices[humanChoice].icon;
  machineChoiceElement.textContent = "⌛";

  result.className = "result";
  result.textContent = "Máquina pensando...";

  setTimeout(() => {
    machineChoiceElement.textContent = choices[machineChoice].icon;

    const roundResult = getRoundResult(humanChoice, machineChoice);

    updateScore(roundResult);
    updateResult(roundResult);
    addToHistory(humanChoice, machineChoice, roundResult);
    updateScreen();

    isPlaying = false;
  }, 600);
}

function playMachine() {
  const keys = Object.keys(choices);
  const randomIndex = Math.floor(Math.random() * keys.length);

  return keys[randomIndex];
}

function getRoundResult(humanChoice, machineChoice) {
  if (humanChoice === machineChoice) return "draw";

  if (choices[humanChoice].beats === machineChoice) return "win";

  return "lose";
}

function updateScore(roundResult) {
  if (roundResult === "win") data.humanScore++;

  if (roundResult === "lose") data.machineScore++;

  if (roundResult === "draw") data.draws++;

  saveData();
}

function updateResult(roundResult) {
  const messages = {
    win: "Você venceu a rodada!",
    lose: "A máquina venceu!",
    draw: "Empate!",
  };

  result.textContent = messages[roundResult];
  result.classList.add(roundResult);

  if (roundResult === "win") humanChoiceElement.classList.add("pulse");

  if (roundResult === "lose") {
    machineChoiceElement.classList.add("pulse");
    result.classList.add("shake");
  }

  if (roundResult === "draw") result.classList.add("shake");

  setTimeout(() => {
    humanChoiceElement.classList.remove("pulse");
    machineChoiceElement.classList.remove("pulse");
    result.classList.remove("shake");
  }, 400);
}

function addToHistory(humanChoice, machineChoice, roundResult) {
  const status = {
    win: "Vitória",
    lose: "Derrota",
    draw: "Empate",
  };

  data.history.unshift({
    human: humanChoice,
    machine: machineChoice,
    result: status[roundResult],
    type: roundResult,
    date: new Date().toISOString(),
  });

  if (data.history.length > 30) {
    data.history.pop();
  }

  saveData();
}

function renderHistory() {
  historyList.innerHTML = "";

  if (data.history.length === 0) {
    historyList.innerHTML = `<p class="empty-message">Nenhuma rodada jogada ainda.</p>`;
    return;
  }

  data.history.forEach((item) => {
    const historyItem = document.createElement("div");
    historyItem.className = "history-item";

    historyItem.innerHTML = `
      <strong>
        Você: ${choices[item.human].icon} ${choices[item.human].name}
        vs
        Máquina: ${choices[item.machine].icon} ${choices[item.machine].name}
      </strong>
      <span class="${item.type}">${item.result}</span>
    `;

    historyList.appendChild(historyItem);
  });
}

function updateScreen() {
  const rounds = data.humanScore + data.machineScore + data.draws;
  const percentage =
    rounds === 0 ? 0 : Math.round((data.humanScore / rounds) * 100);

  humanScore.textContent = data.humanScore;
  machineScore.textContent = data.machineScore;

  totalRounds.textContent = rounds;
  totalWins.textContent = data.humanScore;
  totalDraws.textContent = data.draws;
  winRate.textContent = `${percentage}%`;

  roundsCount.textContent = rounds === 1 ? "1 rodada" : `${rounds} rodadas`;

  renderHistory();
}

function clearActiveButtons() {
  choiceButtons.forEach((button) => {
    button.classList.remove("active");
  });
}

function resetRoundDisplay() {
  humanChoiceElement.textContent = "?";
  machineChoiceElement.textContent = "?";
  result.className = "result";
  result.textContent = "Faça sua jogada";
  clearActiveButtons();
}

function newGame() {
  if (!confirm("Deseja iniciar um novo jogo? O placar será zerado.")) return;

  data.humanScore = 0;
  data.machineScore = 0;
  data.draws = 0;

  resetRoundDisplay();
  saveData();
  updateScreen();
}

function clearHistory() {
  if (!confirm("Deseja limpar o histórico?")) return;

  data.history = [];
  saveData();
  updateScreen();
}

function resetAll() {
  if (!confirm("Deseja resetar todos os dados do jogo?")) return;

  data = { ...defaultData, history: [] };
  resetRoundDisplay();
  saveData();
  updateScreen();
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playHuman(button.dataset.choice);
  });
});

newGameButton.addEventListener("click", newGame);
clearHistoryButton.addEventListener("click", clearHistory);
resetAllButton.addEventListener("click", resetAll);

updateScreen();
