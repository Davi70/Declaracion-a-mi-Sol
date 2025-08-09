// Animación fondo idéntica a tu original
const canvas = document.getElementById("background");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const palabras = ["I love you so much baby♡", "Te amo♡", "Mi Bonita♡", "❤", "Me encantas♡", "Mi niñaa♡", "ojitos bonitos"];
let elementos = [];

for (let i = 0; i < 60; i++) {
  elementos.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    velY: 1 + Math.random() * 2,
    texto: palabras[Math.floor(Math.random() * palabras.length)],
    color: Math.random() > 0.5 ? "white" : "red",
    size: 14 + Math.random() * 20
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Estrellas
  for (let i = 0; i < 200; i++) {
    ctx.fillStyle = "white";
    ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 1, 1);
  }

  // Lluvia de palabras
  elementos.forEach(e => {
    ctx.fillStyle = e.color;
    ctx.font = `${e.size}px Arial`;
    ctx.fillText(e.texto, e.x, e.y);
    e.y += e.velY;
    if (e.y > canvas.height) {
      e.y = -20;
      e.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(draw);
}

draw();

// Música persistente
const bgMusic = document.getElementById("bg-music");
bgMusic.volume = 0.5;

window.addEventListener("beforeunload", () => {
  localStorage.setItem("musicTime", bgMusic.currentTime);
  localStorage.setItem("musicPlaying", !bgMusic.paused);
});

window.addEventListener("load", () => {
  const savedTime = localStorage.getItem("musicTime");
  const wasPlaying = localStorage.getItem("musicPlaying") === "true";
  
  if (savedTime) bgMusic.currentTime = parseFloat(savedTime);
  
  if (wasPlaying) {
    bgMusic.play().catch(e => {
      const playOnInteraction = () => {
        bgMusic.play();
        document.body.removeEventListener("click", playOnInteraction);
        document.body.removeEventListener("touchstart", playOnInteraction);
      };
      document.body.addEventListener("click", playOnInteraction);
      document.body.addEventListener("touchstart", playOnInteraction);
    });
  }
});