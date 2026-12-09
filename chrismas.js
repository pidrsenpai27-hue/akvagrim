
// Снегопад
const snow = document.createElement("div");
snow.className = "snow";
document.body.appendChild(snow);

for (let i = 0; i < 65; i++) {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.textContent = Math.random() > 0.5 ? "❄" : "•";
  flake.style.left = Math.random() * 100 + "%";
  flake.style.animationDuration = (5 + Math.random() * 10) + "s";
  flake.style.animationDelay = (-Math.random() * 15) + "s";
  flake.style.fontSize = (6 + Math.random() * 13) + "px";
  snow.appendChild(flake);
}

// Эльф
const elf = document.createElement("div");
elf.className = "elf";
elf.textContent = "🧝";
document.body.appendChild(elf);
