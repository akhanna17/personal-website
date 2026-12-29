// Plays the tour in tour.js. "Tour with Timey" plays all of it, and the page moves along.
// A Listen button next to a section or project plays only that part.
// "Get technical" plays the longer version of a part, if tour.js has one.

const player = document.getElementById("player");
const start = document.getElementById("tour-start");
const play = document.getElementById("player-play");
const back = document.getElementById("player-back");
const next = document.getElementById("player-next");
const deeper = document.getElementById("player-deep");
const corner = document.getElementById("tour-corner");
const sound = new Audio();
let current = 0;
let wholeStory = true;
let technical = false;

const file = (n) => "assets/tour/" + String(n + 1).padStart(2, "0") + (technical ? "-technical" : "") + ".mp3";

// A project on this page, or a whole section.
function place(show) {
  const project = [...document.querySelectorAll(".card")].find((c) => c.querySelector("h3").textContent === show);
  return project || document.getElementById(show);
}

function light(target) {
  document.querySelectorAll(".now").forEach((n) => n.classList.remove("now"));
  if (target) target.classList.add("now");
}

function showProgress(done) {
  const all = wholeStory && !technical ? (current + done) / TOUR.length : done;
  document.getElementById("player-done").style.width = all * 100 + "%";
}

function begin() {
  // The browser rejects this when the sound cannot play. The words are still there to read.
  sound.play().catch((error) => {
    if (error.name === "AbortError") return;
    document.getElementById("player-title").textContent = TOUR[current].title + " (no sound, please read along)";
    player.querySelector("details").open = true;
  });
}

function goTo(n, stayPut, goDeep) {
  current = n;
  technical = Boolean(goDeep);
  player.hidden = false;
  document.body.classList.add("touring");
  // One part on its own needs no part number, Back or Next.
  player.classList.toggle("single", !wholeStory);
  document.getElementById("player-count").textContent = technical ? "The technical version" : wholeStory ? "Part " + (n + 1) + " of " + TOUR.length : "";
  document.getElementById("player-title").textContent = TOUR[n].title;
  showProgress(0);
  const words = document.getElementById("player-words");
  words.replaceChildren(...(technical ? TOUR[n].technical : TOUR[n].words).map((w) => el("p", "", w)));
  words.scrollTop = 0;
  deeper.hidden = !TOUR[n].technical;
  deeper.textContent = technical ? "Back to the simple version" : "Get technical";
  back.disabled = n === 0;
  next.disabled = n === TOUR.length - 1;

  const target = place(TOUR[n].show);
  light(target);
  if (target && !stayPut) target.scrollIntoView({ block: target.matches(".card") ? "center" : "start" });

  sound.src = file(n);
  begin();
}

// Keeps the words on every button right.
function showState() {
  play.textContent = sound.paused ? "Play" : "Pause";
  player.classList.toggle("talking", !sound.paused);
  document.querySelectorAll(".listen").forEach((b) => {
    const on = !sound.paused && !player.hidden && Number(b.dataset.part) === current;
    b.textContent = on ? "Pause" : "Listen";
    b.classList.toggle("on", on);
  });
}

function addListenButtons() {
  TOUR.forEach((item, n) => {
    const target = place(item.show);
    const listen = button("listen", "Listen", () => {
      if (!player.hidden && current === n && !sound.ended) return sound.paused ? begin() : sound.pause();
      wholeStory = false;
      goTo(n, true);
    });
    listen.dataset.part = n;
    listen.setAttribute("aria-describedby", "listen-" + n);
    const heading = target.querySelector("h2, h3");
    heading.id = "listen-" + n;
    // On a project it sits next to the topic. On a section it sits next to the title.
    const line = el("div", "listen-line");
    const beside = target.querySelector(".label") || heading;
    beside.replaceWith(line);
    line.append(beside, listen);
  });
}

function stop() {
  sound.pause();
  player.hidden = true;
  document.body.classList.remove("touring");
  light(null);
  showState();
  (wholeStory ? (corner.hidden ? start : corner) : document.querySelector('.listen[data-part="' + current + '"]')).focus({ preventScroll: true });
}

function startTour() {
  wholeStory = true;
  // Once someone has found Timey, the button can stop asking for attention.
  document.body.classList.add("met-timey");
  goTo(0);
  play.focus({ preventScroll: true });
}

start.addEventListener("click", startTour);
corner.addEventListener("click", startTour);
new IntersectionObserver(([seen]) => {
  corner.hidden = seen.isIntersecting;
}).observe(start);
play.addEventListener("click", () => {
  if (sound.ended) goTo(wholeStory ? 0 : current, !wholeStory, technical);
  else if (sound.paused) begin();
  else sound.pause();
});
deeper.addEventListener("click", () => goTo(current, true, !technical));
back.addEventListener("click", () => goTo(current - 1));
next.addEventListener("click", () => goTo(current + 1));
document.getElementById("player-close").addEventListener("click", stop);

sound.addEventListener("play", showState);
sound.addEventListener("pause", showState);
sound.addEventListener("timeupdate", () => {
  showProgress(sound.duration ? sound.currentTime / sound.duration : 0);
});
sound.addEventListener("ended", () => {
  if (wholeStory && current < TOUR.length - 1) goTo(current + 1);
  else play.textContent = "Play again";
});

addListenButtons();
