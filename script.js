let score = 0;
let gameActive = false;
let currentColors = [];
let correctAnswer = "";

const colorMixes = {
  "red+blue": "purple",
  "blue+red": "purple",
  "red+yellow": "orange",
  "yellow+red": "orange",
  "blue+yellow": "green",
  "yellow+blue": "green",
};

const scoreEl = document.getElementById("score");
const questionEl = document.getElementById("question");
const color1El = document.getElementById("color1");
const color2El = document.getElementById("color2");
const label1El = document.getElementById("label1");
const label2El = document.getElementById("label2");
const colorResultEl = document.getElementById("colorResult");
const answerOptionsEl = document.getElementById("answerOptions");
const feedbackEl = document.getElementById("feedback");

function startGame() {
  if (gameActive) return;

  gameActive = true;
  score = 0;
  scoreEl.textContent = score;
  feedbackEl.textContent = "";
  nextQuestion();
}

function nextQuestion() {
  if (!gameActive) return;

  feedbackEl.textContent = "";
  colorResultEl.style.background = "white";

  const primaries = ["red", "blue", "yellow"];
  currentColors = [
    primaries[Math.floor(Math.random() * 3)],
    primaries[Math.floor(Math.random() * 3)],
  ];

  while (currentColors[0] === currentColors[1]) {
    currentColors[1] = primaries[Math.floor(Math.random() * 3)];
  }

  correctAnswer = colorMixes[currentColors.join("+")];

  color1El.style.background = currentColors[0];
  color2El.style.background = currentColors[1];
  label1El.textContent = currentColors[0];
  label2El.textContent = currentColors[1];

  questionEl.textContent = `What color do ${currentColors[0].toUpperCase()} + ${currentColors[1].toUpperCase()} make?`;

  createAnswerButtons();
}

function createAnswerButtons() {
  const colors = ["purple", "orange", "green"];
  answerOptionsEl.innerHTML = "";

  colors.forEach((color) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = color;
    btn.style.background = color;
    btn.onclick = () => checkAnswer(color);
    answerOptionsEl.appendChild(btn);
  });
}

function checkAnswer(selected) {
  if (!gameActive) return;

  if (selected === correctAnswer) {
    score++;
    scoreEl.textContent = score;
    feedbackEl.textContent = "✅ Correct!";
    feedbackEl.style.color = "green";
    setTimeout(nextQuestion, 1200);
  } else {
    feedbackEl.textContent = "❌ Try again!";
    feedbackEl.style.color = "red";
  }
}

function resetGame() {
  gameActive = false;
  score = 0;
  scoreEl.textContent = score;
  questionEl.textContent = "Click START to begin mixing colors!";
  color1El.style.background = "white";
  color2El.style.background = "white";
  colorResultEl.style.background = "white";
  label1El.textContent = "";
  label2El.textContent = "";
  answerOptionsEl.innerHTML = "";
  feedbackEl.textContent = "";
}

