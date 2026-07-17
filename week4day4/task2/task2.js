// Task 2 (40 min) - requestAnimationFrame Animation Loop
// 542. Build a smooth animated counter using rAF: use performance.now() for timing and an ease-out-cubic easing function
// 543. Build a particle system: 200 particles with random position, velocity, colour drawn to canvas, updated each frame
// 544. Add pause/resume with cancelAnimationFrame. Verify 60fps in the DevTools FPS meter.

const counterDiv = document.querySelector("#counter");
let perfomanceTimer = null;

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}
const duration = 2000;
const target = 452423;

const addCount = () => {
  if (!perfomanceTimer) perfomanceTimer = performance.now();
  const elapsed = performance.now() - perfomanceTimer;
  const progress = Math.min(elapsed / duration, 1);
  const easeProgress = easeOutCubic(progress);
  const currentValue = easeProgress * target;

  counterDiv.textContent = `${currentValue.toFixed(0)}`;
  if (progress < 1) {
    requestAnimationFrame(addCount);
  }
};

requestAnimationFrame(addCount);

let id = null;

class Particle {
  colors = ["red", "white", "blue", "yellow", "green", "brown"];
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 10 + 1;
    this.speedX = Math.random() * 3 - 1.5;
    this.speedY = Math.random() * 3 - 1.5;
    this.color = this.colors[Math.floor(Math.random() * this.colors.length)];
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
  }

  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

const canvas = document.querySelector("#canvas");
const ctx = canvas.getContext("2d");
let particlesArray = [];

const dpr = window.devicePixelRatio || 1;
const rect = canvas.getBoundingClientRect();
canvas.width = rect.width * dpr;
canvas.height = rect.height * dpr;
ctx.scale(dpr, dpr);

for (let i = 0; i < 200; i++) {
  particlesArray[i] = new Particle(
    Math.random() * canvas.width,
    Math.random() * canvas.height,
  );
}

function animate() {
  // Clear canvas with a semi-transparent color for a trailing effect
  ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Update and draw particles
  for (let i = 0; i < particlesArray.length; i++) {
    particlesArray[i].update();
    particlesArray[i].draw(ctx);
  }

  id = requestAnimationFrame(animate);
}
animate();

function pauseAnimation() {
  cancelAnimationFrame(id);
}

function resumeAnimation() {
  animate();
}
