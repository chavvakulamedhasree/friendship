
// Open and close the love letter
const openButton = document.getElementById("openLetter");
const closeButton = document.getElementById("closeLetter");
const overlay = document.getElementById("letterOverlay");

openButton.addEventListener("click", () => {
  overlay.classList.add("show");
  document.body.style.overflow = "hidden";
  launchCelebration();
});

closeButton.addEventListener("click", closeLetter);

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closeLetter();
});

function closeLetter() {
  overlay.classList.remove("show");
  document.body.style.overflow = "";
}

// Floating hearts
const heartContainer = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.innerHTML = Math.random() > 0.5 ? "♥" : "♡";

  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (12 + Math.random() * 20) + "px";
  heart.style.animationDuration = (7 + Math.random() * 7) + "s";

  heartContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 14000);
}

setInterval(createHeart, 650);


// Fireworks canvas
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let width, height;
let particles = [];
let rockets = [];

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const colors = [
  "#ffd166",
  "#ff8fab",
  "#ffffff",
  "#e8a4c9",
  "#ffb347",
  "#d8b4fe"
];

class Rocket {
  constructor() {
    this.x = Math.random() * width;
    this.y = height;
    this.targetY = height * (0.15 + Math.random() * 0.45);
    this.speed = 5 + Math.random() * 3;
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.y -= this.speed;

    if (this.y <= this.targetY) {
      explode(this.x, this.y, this.color);
      return false;
    }

    return true;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

class Particle {
  constructor(x, y, color, angle, speed) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.speedX = Math.cos(angle) * speed;
    this.speedY = Math.sin(angle) * speed;
    this.alpha = 1;
    this.gravity = 0.035 + Math.random() * 0.035;
    this.size = 1.5 + Math.random() * 2.5;
    this.decay = 0.009 + Math.random() * 0.012;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.speedY += this.gravity;
    this.speedX *= 0.99;
    this.speedY *= 0.99;
    this.alpha -= this.decay;

    return this.alpha > 0;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.shadowBlur = 12;
    ctx.shadowColor = this.color;
    ctx.fillStyle = this.color;

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

function explode(x, y, color) {
  const count = 75 + Math.floor(Math.random() * 55);

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 1.5 + Math.random() * 5;

    particles.push(
      new Particle(x, y, color, angle, speed)
    );
  }
}

function animate() {
  ctx.clearRect(0, 0, width, height);

  rockets = rockets.filter(rocket => {
    rocket.draw();
    return rocket.update();
  });

  particles = particles.filter(particle => {
    particle.draw();
    return particle.update();
  });

  requestAnimationFrame(animate);
}

animate();

// Random fireworks
setInterval(() => {
  if (rockets.length < 5) {
    rockets.push(new Rocket());
  }
}, 850);

// Extra fireworks when the letter opens
function launchCelebration() {
  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      rockets.push(new Rocket());
    }, i * 300);
  }
}

// Initial celebration
setTimeout(launchCelebration, 700);
