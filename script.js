const levels = 10;
const baseTime = 5000; // base ms per word
let currentLevel = 1;
let score = 0;
let timer;
let currentWord = '';
let speedMultiplier = 1; // 1 = normal

const wordsByLevel = [
  ['cat','dog','sun','hat','cup'],
  ['milk','book','fish','bird','tree'],
  ['apple','house','green','water','smile'],
  ['purple','yellow','rabbit','garden','school'],
  ['window','pencil','planet','orange','family'],
  ['holiday','picture','mountain','teacher','computer'],
  ['elephant','bicycle','umbrella','sandwich','building'],
  ['adventure','telephone','chocolate','dinosaur','language'],
  ['astronaut','microscope','electricity','photograph','university'],
  ['imagination','conversation','responsible','environment','celebration']
];

function createUI() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div id="game-container">
      <h1>Typing Game</h1>
      <div>Level: <span id="level-display">1</span> / ${levels}</div>
      <div>Score: <span id="score-display">0</span></div>
      <div id="word-display">Press Start</div>
      <input id="input-box" type="text" disabled />
      <div id="controls">
        <label>Speed: <input type="range" id="speed-control" min="0.5" max="2" step="0.5" value="1"></label>
        <button id="start-btn">Start</button>
      </div>
    </div>
  `;

  document.getElementById('start-btn').addEventListener('click', startGame);
  document.getElementById('speed-control').addEventListener('input', (e)=>{
    speedMultiplier = parseFloat(e.target.value);
  });
  document.getElementById('input-box').addEventListener('input', handleInput);
}

function startGame() {
  currentLevel = 1;
  score = 0;
  updateDisplays();
  document.getElementById('input-box').value = '';
  document.getElementById('input-box').disabled = false;
  nextWord();
}

function updateDisplays() {
  document.getElementById('level-display').textContent = currentLevel;
  document.getElementById('score-display').textContent = score;
}

function nextWord() {
  if (currentLevel > levels) {
    endGame();
    return;
  }
  const words = wordsByLevel[currentLevel-1];
  currentWord = words[Math.floor(Math.random()*words.length)];
  document.getElementById('word-display').textContent = currentWord;
  document.getElementById('input-box').value = '';
  document.getElementById('input-box').focus();

  clearTimeout(timer);
  timer = setTimeout(()=>{
    // time up
    currentLevel++;
    updateDisplays();
    nextWord();
  }, baseTime / speedMultiplier);
}

function handleInput(e) {
  if (e.target.value.trim() === currentWord) {
    score += currentWord.length;
    currentLevel++;
    updateDisplays();
    nextWord();
  }
}

function endGame() {
  clearTimeout(timer);
  document.getElementById('word-display').textContent = `Game Over! Your score: ${score}`;
  document.getElementById('input-box').disabled = true;
}

document.addEventListener('DOMContentLoaded', createUI);
