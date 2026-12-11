/* Snöns färg som [röd, grön, blå], 0–255 */
const color = [255, 255, 255];
/* Hur snabbt snön faller, prova 1–20 */
const speed = 5;
/* Max antal snöflingor samtidigt */
const maxParticles = 400;

const randomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min)) + min;
};

/* Skapa en canvas att rita snön på och lägg den i body */
const canvas = document.createElement("canvas");
canvas.id = "snow";
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

let particles = [];

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const spawnParticles = (amount) => {
  for (let i = 0; i < amount; i++) {
    particles.push(new Particle(randomInt(0, canvas.width), 0, color, speed));
  }
};

/* step körs en gång per bildruta (ca 60 ggr/s) */
const step = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((particle) => {
    particle.draw(ctx);
    particle.update(canvas.width, canvas.height);
  });

  particles = particles.filter((particle) => !particle.toDelete);

  if (particles.length < maxParticles) {
    spawnParticles(3);
  }

  window.requestAnimationFrame(step);
};

/* Respektera användare som stängt av animationer i sitt operativsystem */
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.requestAnimationFrame(step);
}

/* Ladda in text från URL-parametrar, t.ex. ?title=God%20jul&message=Hej */
const params = new URLSearchParams(window.location.search);
const title = params.get("title");
const message = params.get("message");

const titleElement = document.querySelector("#title");
const messageElement = document.querySelector("#message");
if (title && titleElement) titleElement.textContent = title;
if (message && messageElement) messageElement.textContent = message;
