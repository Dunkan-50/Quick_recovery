const surprise = document.querySelector(".surprise");
const button = surprise.querySelector("button");
const note = document.getElementById("extra-note");
const artwork = document.querySelector(".art");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

surprise.hidden = false;

button.addEventListener("click", () => {
  const opening = note.hidden;
  note.hidden = !opening;
  button.setAttribute("aria-expanded", String(opening));

  if (!opening || reducedMotion.matches) return;

  for (let i = 0; i < 12; i++) {
    const sparkle = document.createElement("span");
    const angle = i * Math.PI / 6;
    const distance = 55 + Math.random() * 70;
    sparkle.className = "sparkle";
    sparkle.setAttribute("aria-hidden", "true");
    sparkle.textContent = i % 2 ? "✦" : "✧";
    sparkle.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    sparkle.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
    artwork.append(sparkle);
    window.setTimeout(() => sparkle.remove(), 850);
  }
});

const verses = Array.from(document.querySelectorAll(".verses li"));
const shuffleButton = document.querySelector(".shuffle-button");
const verseCard = shuffleButton.closest(".verse-card");
let currentVerse = null;
let remainingVerses = [];

function showNextVerse() {
  if (remainingVerses.length === 0) {
    remainingVerses = verses.map((_, index) => index);
    for (let i = remainingVerses.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [remainingVerses[i], remainingVerses[j]] = [remainingVerses[j], remainingVerses[i]];
    }
    // Avoid repeating the last verse when a new shuffle begins.
    const lastIndex = remainingVerses.length - 1;
    if (remainingVerses[lastIndex] === currentVerse) {
      [remainingVerses[0], remainingVerses[lastIndex]] = [remainingVerses[lastIndex], remainingVerses[0]];
    }
  }

  if (currentVerse !== null) verses[currentVerse].hidden = true;
  currentVerse = remainingVerses.pop();
  verses[currentVerse].hidden = false;
}

verses[0].hidden = true;
showNextVerse();
verseCard.classList.add("interactive");
shuffleButton.hidden = false;
shuffleButton.addEventListener("click", showNextVerse);
