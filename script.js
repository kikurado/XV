const EVENT_DATE = new Date("2026-08-22T19:00:00-06:00").getTime();

const audio = document.querySelector("#invitation-audio");
const musicGate = document.querySelector("#music-gate");
const openWithMusic = document.querySelector("#open-with-music");
const musicButtons = Array.from(document.querySelectorAll("[data-music-toggle]"));

function updateCountdown() {
  const distance = Math.max(0, EVENT_DATE - Date.now());
  const values = {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance / 3600000) % 24),
    minutes: Math.floor((distance / 60000) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };

  Object.entries(values).forEach(([name, value]) => {
    const element = document.querySelector(`[data-countdown="${name}"]`);
    if (element) element.textContent = String(value).padStart(2, "0");
  });
}

function updateMusicControls() {
  const isPlaying = Boolean(audio && !audio.paused);

  musicButtons.forEach((button) => {
    button.classList.toggle("is-playing", isPlaying);
    button.setAttribute("aria-pressed", String(isPlaying));
    button.setAttribute("aria-label", isPlaying ? "Pausar canción" : "Escuchar canción");

    const icon = button.querySelector(".play-disc, :scope > span[aria-hidden='true']");
    if (icon) icon.textContent = isPlaying ? "Ⅱ" : "▶";
  });

  const label = document.querySelector(".song-cta-label");
  if (label) {
    label.textContent = isPlaying
      ? "Presiona para pausar mi canción"
      : "Presiona el botón para escuchar mi canción";
  }
}

async function playMusic() {
  if (!audio) return false;
  try {
    await audio.play();
    updateMusicControls();
    return true;
  } catch {
    updateMusicControls();
    return false;
  }
}

async function toggleMusic() {
  if (!audio) return;
  if (audio.paused) await playMusic();
  else audio.pause();
}

openWithMusic?.addEventListener("click", async () => {
  if (await playMusic()) musicGate.hidden = true;
});

musicButtons.forEach((button) => button.addEventListener("click", toggleMusic));
audio?.addEventListener("play", updateMusicControls);
audio?.addEventListener("pause", updateMusicControls);

updateCountdown();
window.setInterval(updateCountdown, 1000);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.14 },
);

document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));

playMusic().then((started) => {
  musicGate.hidden = started;
});
