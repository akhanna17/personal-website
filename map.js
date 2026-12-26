// The subway map page, drawn from YEARS in projects.js.

const map = document.getElementById("map");
const yearButtons = document.getElementById("years");
const sign = document.getElementById("stop");

const WIDTH = 1240;
const HEIGHT = 880;

// Where each line goes, as corner points. The ride starts at the top left.
// "stops" is the height of the first and last stop on that line.
const ROUTES = [
  { points: [[60, 80], [60, 390], [95, 425], [95, 760], [145, 810], [240, 810]], stops: [170, 700] },
  { points: [[240, 810], [290, 810], [340, 760], [340, 460], [370, 430], [370, 110], [420, 60], [510, 60]], stops: [725, 160] },
  { points: [[510, 60], [600, 60], [650, 110], [650, 420], [690, 460], [690, 760], [740, 810], [840, 810]], stops: [130, 750] },
  { points: [[840, 810], [890, 810], [940, 760], [940, 460], [970, 430], [970, 150]], stops: [735, 150] },
];
const LATER = [[970, 150], [970, 60]];

// The ride order: smaller work first, so each year builds up to its biggest project.
const RIDE = YEARS.flatMap((year) => PROJECTS.filter((p) => p.year === year).reverse());

function place(node, x, y) {
  node.style.setProperty("--x", (x / WIDTH) * 100 + "%");
  node.style.setProperty("--y", (y / HEIGHT) * 100 + "%");
}

// How far across the line is at a given height.
function across(points, y) {
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i - 1];
    const [x2, y2] = points[i];
    if (y1 !== y2 && y >= Math.min(y1, y2) && y <= Math.max(y1, y2)) return x1 + ((x2 - x1) * (y - y1)) / (y2 - y1);
  }
  return points[0][0];
}

function track(svg, className, points) {
  const path = document.createElementNS(SVG, "path");
  path.setAttribute("class", "track " + className);
  path.setAttribute("d", "M" + points.map((p) => p.join(" ")).join("L"));
  svg.append(path);
  return path;
}

function drawMap() {
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("viewBox", `0 0 ${WIDTH} ${HEIGHT}`);
  svg.setAttribute("aria-hidden", "true");
  map.append(svg);
  track(svg, "later", LATER);

  YEARS.forEach((year, i) => {
    const route = ROUTES[i];
    track(svg, year.id, route.points).dataset.year = year.id;

    const line = el("div", "line " + year.id);
    line.dataset.year = year.id;
    const name = el("div", "line-name");
    name.append(el("span", "bullet", String(i + 1)), el("span", "", year.name));
    place(name, ...route.points[0]);
    line.append(name);

    const stops = RIDE.filter((p) => p.year === year);
    const [first, last] = route.stops;
    // Big stops get more room around them than small ones.
    const room = stops.map((p, n) => (n === 0 ? 0 : p.size === "big" || stops[n - 1].size === "big" ? 1.45 : 1));
    const total = room.reduce((a, b) => a + b, 0) || 1;
    let used = 0;
    stops.forEach((project, n) => {
      used += room[n];
      const y = first + ((last - first) * used) / total;
      const button = el("button", "stop " + (project.size || "small"), project.title);
      button.type = "button";
      button.addEventListener("click", () => openStop(RIDE.indexOf(project)));
      place(button, across(route.points, y), y);
      line.append(button);
    });
    map.append(line);
  });

  const next = el("a", "terminus", "Next stop: an internship");
  next.href = "index.html#contact";
  place(next, ...LATER[1]);
  map.append(next);
}

/* ---------- The sign for one stop ---------- */

let current = 0;

function openStop(index) {
  current = index;
  const project = RIDE[index];
  sign.className = "stop-sign " + project.year.id;
  document.getElementById("stop-line").textContent = YEARS.indexOf(project.year) + 1;
  document.getElementById("stop-when").textContent = project.year.name + " year" + (project.team ? ", team project" : "");

  const title = el("h2", "", project.title);
  title.id = "stop-title";
  const parts = [title, el("p", "", project.summary)];
  if (project.stat) {
    const stat = el("p", "stat");
    stat.append(el("strong", "", project.stat[0]), " " + project.stat[1]);
    parts.push(stat);
  }
  if (project.result) parts.push(el("p", "result", project.result));
  if (project.tech) parts.push(chips(project.tech));
  if (project.link) parts.push(projectLink(project));
  document.getElementById("stop-body").replaceChildren(...parts);

  document.getElementById("stop-back").disabled = index === 0;
  document.getElementById("stop-next").disabled = index === RIDE.length - 1;
  if (!sign.open) sign.showModal();
  sign.scrollTop = 0;
}

document.getElementById("stop-back").addEventListener("click", () => openStop(current - 1));
document.getElementById("stop-next").addEventListener("click", () => openStop(current + 1));
document.getElementById("stop-close").addEventListener("click", () => sign.close());
// A click outside the sign closes it.
sign.addEventListener("click", (event) => {
  if (event.target === sign) sign.close();
});

/* ---------- Choosing a year ---------- */

function choose(id) {
  document.documentElement.dataset.year = id;
  yearButtons.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.value === id));
  map.querySelectorAll("[data-year]").forEach((n) => n.classList.toggle("dim", id !== "all" && n.dataset.year !== id));
}

// Links such as map.html#junior open that year.
function fromAddress() {
  const id = location.hash.slice(1);
  choose(YEARS.some((y) => y.id === id) ? id : "all");
}

pills(yearButtons, [["all", "All years"], ...YEARS.map((y) => [y.id, y.name])], choose);
drawMap();
window.addEventListener("hashchange", fromAddress);
fromAddress();
