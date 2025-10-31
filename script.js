// ======= PHÁO HOA =======
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
});

function random(min, max) {
  return Math.random() * (max - min) + min;
}

let fireworks = [];

function createFirework() {
  const x = random(0, w);
  const y = random(h / 2, h);
  const color = `hsl(${random(0, 360)}, 100%, 60%)`;
  for (let i = 0; i < 40; i++) {
    fireworks.push({ x, y, vx: random(-4, 4), vy: random(-8, -2), alpha: 1, color });
  }
}

function updateFireworks() {
  ctx.clearRect(0, 0, w, h);
  for (let i = fireworks.length - 1; i >= 0; i--) {
    const f = fireworks[i];
    f.x += f.vx;
    f.y += f.vy;
    f.vy += 0.15;
    f.alpha -= 0.01;
    if (f.alpha <= 0) fireworks.splice(i, 1);
    else {
      ctx.globalAlpha = f.alpha;
      ctx.fillStyle = f.color;
      ctx.beginPath();
      ctx.arc(f.x, f.y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

setInterval(createFirework, 700);
function loop() {
  updateFireworks();
  requestAnimationFrame(loop);
}
loop();

// ======= BONG BÓNG =======
function createBalloon() {
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');
  balloon.style.left = `${Math.random() * 100}vw`;
  balloon.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 60%)`;
  balloon.style.animationDuration = `${8 + Math.random() * 4}s`;
  document.body.appendChild(balloon);
  setTimeout(() => balloon.remove(), 12000);
}
setInterval(createBalloon, 400);

// ======= CHUỖI LỜI CHÚC =======
const messages = [
  { id: 'msg1', delay: 5000 }, // 💥 hiển thị lâu hơn 3s
  { id: 'msg2', delay: 4000 },
  { id: 'msg3', delay: 4000 },
  { id: 'msg4', delay: 4000 },
  { id: 'msg5', delay: 4000 },
];

let totalDelay = 0;
messages.forEach((m) => {
  totalDelay += m.delay;
  setTimeout(() => {
    const el = document.getElementById(m.id);
    el.style.opacity = 1;
    setTimeout(() => { el.style.opacity = 0; }, m.delay - 1000);
  }, totalDelay);
});

// ======= NHẠC =======
document.addEventListener('click', () => {
  document.getElementById('music').play();
});
