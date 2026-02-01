const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const yesBtn2 = document.getElementById("yesBtn2");
const alsoYesBtn = document.getElementById("alsoYesBtn");

const buttons = document.getElementById("buttons");
const gaslightButtons = document.getElementById("gaslightButtons");
const celebration = document.getElementById("celebration");
const question = document.getElementById("question");
const music = document.getElementById("bgMusic");

/* ---------- NO BUTTON RUNS AWAY ---------- */
function moveNoButton() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);

/* ---------- GASLIGHT MODE ---------- */
noBtn.addEventListener("click", () => {
  question.innerText = "Wait… did you mean YES?";
  buttons.classList.add("hidden");
  gaslightButtons.classList.remove("hidden");
});

/* ---------- ALL YES PATHS ---------- */
function goToCelebration() {
  buttons.classList.add("hidden");
  gaslightButtons.classList.add("hidden");
  celebration.classList.remove("hidden");
  music.play();
  startConfetti();
}

yesBtn.addEventListener("click", goToCelebration);
yesBtn2.addEventListener("click", goToCelebration);
alsoYesBtn.addEventListener("click", goToCelebration);

/* ---------- CONFETTI ---------- */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];

function startConfetti() {
  confetti = [];
  for (let i = 0; i < 150; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 5 + 2,
      color: `hsl(${Math.random() * 360},100%,70%)`
    });
  }
  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confetti.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = c.color;
    ctx.fill();
    c.y += c.d;
    if (c.y > canvas.height) c.y = -10;
  });
  requestAnimationFrame(animateConfetti);
}
