// The city page: the map, the year buttons and the table, all from YEARS in projects.js.

const map = document.getElementById("map");
const mapName = document.getElementById("map-name");
const yearButtons = document.getElementById("years");
const rows = document.getElementById("rows");

/* ---------- Map ---------- */

const UNIT = 36; // pixels per map unit
const BLOCK = 4; // side of one block, in map units
const STEP = 4.8; // distance from one block to the next

// Turns a spot in the city (x, y, height) into a spot on the screen.
function point(x, y, z = 0) {
  return [(x - y) * UNIT + 726, (x + y) * UNIT * 0.5 - z * UNIT + 116];
}

function shape(parent, className, points) {
  const node = document.createElementNS(SVG, "polygon");
  node.setAttribute("class", className);
  node.setAttribute("points", points.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" "));
  parent.append(node);
  return node;
}

function group(parent, className) {
  const node = document.createElementNS(SVG, "g");
  node.setAttribute("class", className);
  parent.append(node);
  return node;
}

function flat(parent, className, x, y, w, d, z = 0) {
  shape(parent, className, [point(x, y, z), point(x + w, y, z), point(x + w, y + d, z), point(x, y + d, z)]);
}

// A box with a top, a left side and a right side.
function box(parent, x, y, w, d, z, h) {
  shape(parent, "side-left", [point(x, y + d, z), point(x + w, y + d, z), point(x + w, y + d, z + h), point(x, y + d, z + h)]);
  shape(parent, "side-right", [point(x + w, y, z), point(x + w, y + d, z), point(x + w, y + d, z + h), point(x + w, y, z + h)]);
  flat(parent, "top", x, y, w, d, z + h);
}

function building(parent, x, y, size, height, project) {
  const g = group(parent, "building");
  g.dataset.id = project.id;
  box(g, x, y, size, size, 0.2, height);
  box(g, x + size * 0.25, y + size * 0.25, size * 0.4, size * 0.4, 0.2 + height, 0.22);

  const cols = 3;
  const cell = size / cols;
  for (let z = 0.5; z + 0.3 < height; z += 0.48) {
    for (let c = 0; c < cols; c++) {
      const a = c * cell + cell * 0.25;
      const b = a + cell * 0.5;
      shape(g, "window", [point(x + a, y + size, z), point(x + b, y + size, z), point(x + b, y + size, z + 0.28), point(x + a, y + size, z + 0.28)]);
      shape(g, "window", [point(x + size, y + a, z), point(x + size, y + b, z), point(x + size, y + b, z + 0.28), point(x + size, y + a, z + 0.28)]);
    }
  }
}

function tree(parent, x, y) {
  const [cx, cy] = point(x, y, 0.2);
  const g = group(parent, "tree");
  shape(g, "trunk", [[cx - 1.5, cy], [cx + 1.5, cy], [cx + 1.5, cy - 8], [cx - 1.5, cy - 8]]);
  const leaves = document.createElementNS(SVG, "circle");
  leaves.setAttribute("cx", cx);
  leaves.setAttribute("cy", cy - 13);
  leaves.setAttribute("r", 8);
  g.append(leaves);
}

const HEIGHTS = {
  big: [2.4, 1.95, 2.2],
  medium: [1.3, 1.5, 1.15],
  small: [0.6, 0.8, 0.5],
};

function drawBlock(year, index) {
  const projects = PROJECTS.filter((p) => p.year === year);
  const y0 = (YEARS.length - 1 - index) * STEP;
  const g = group(map, "block " + year.id);
  g.dataset.year = year.id;

  const ground = group(g, "ground");
  box(ground, 0, y0, BLOCK, BLOCK, 0, 0.2);

  // Four lots, or more if the year has more than four projects.
  const perSide = Math.max(2, Math.ceil(Math.sqrt(projects.length)));
  const lot = BLOCK / perSide;
  const inset = lot * 0.18;
  for (let i = 0; i < perSide * perSide; i++) {
    const x = Math.floor(i / perSide) * lot + inset;
    const y = y0 + (i % perSide) * lot + inset;
    const size = lot - inset * 2;
    const project = projects[i];
    if (project) {
      const heights = HEIGHTS[project.size || "small"];
      building(g, x, y, size, heights[i % heights.length], project);
    } else {
      flat(g, "empty-lot", x, y, size, size, 0.2);
      if (i % 3 === 0) tree(g, x + size * 0.5, y + size * 0.5);
    }
  }

  const tallest = projects.some((p) => p.size === "big") ? 2.8 : 1.8;
  const [lx, ly] = point(0, y0 + BLOCK / 2, tallest);
  const name = document.createElementNS(SVG, "text");
  name.setAttribute("x", lx);
  name.setAttribute("y", ly);
  name.textContent = year.name;
  g.append(name);

}

function drawMap() {
  const length = YEARS.length * STEP - (STEP - BLOCK);
  const island = group(map, "island");
  box(island, -0.7, -0.7, BLOCK + 2.6, length + 1.4, -0.7, 0.7);
  flat(island, "road", BLOCK + 0.35, -0.7, 1.05, length + 1.4);
  for (let y = -0.4; y < length + 0.4; y += 0.9) {
    flat(island, "road-line", BLOCK + 0.84, y, 0.07, 0.45);
  }
  // Back to front, so nearer blocks cover farther ones.
  for (let i = YEARS.length - 1; i >= 0; i--) drawBlock(YEARS[i], i);
}

/* ---------- Table ---------- */

function cell(label, text) {
  const td = el("td", "", text);
  td.dataset.label = label;
  return td;
}

function row(project) {
  const tr = el("tr");
  tr.id = project.id;
  const main = el("td", "main");
  main.append(el("strong", "", project.title), el("p", "", project.summary));
  if (project.link) main.append(projectLink(project));
  const year = project.year.name + (project.team ? ", team" : "");
  tr.append(main, cell("Year", year), cell("Topic", project.topic), cell("Tools", (project.tech || []).join(", ")));
  return tr;
}

/* ---------- Choosing a year or a building ---------- */

function choose(id) {
  document.documentElement.dataset.year = id;
  yearButtons.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.value === id));
  map.querySelectorAll(".block").forEach((b) => b.classList.toggle("dim", id !== "all" && b.dataset.year !== id));
  // Newest first.
  const shown = [...YEARS].reverse().flatMap((y) => PROJECTS.filter((p) => p.year === y && (id === "all" || y.id === id)));
  rows.replaceChildren(...shown.map(row));
  const year = YEARS.find((y) => y.id === id);
  document.getElementById("list-title").textContent = year ? year.title + ": " + shown.length + " projects" : "All " + shown.length + " projects";
}

function openRow(id) {
  if (!document.getElementById(id)) choose("all");
  const tr = document.getElementById(id);
  rows.querySelectorAll(".picked").forEach((r) => r.classList.remove("picked"));
  tr.classList.add("picked");
  tr.scrollIntoView({ block: "center" });
}

map.addEventListener("click", (event) => {
  const picked = event.target.closest(".building");
  const block = event.target.closest(".block");
  if (picked) openRow(picked.dataset.id);
  else if (block) choose(block.dataset.year);
});

map.addEventListener("pointerover", (event) => {
  const over = event.target.closest(".building");
  mapName.textContent = over ? PROJECTS.find((p) => p.id === over.dataset.id).title : "";
});

pills(yearButtons, [["all", "All years"], ...YEARS.map((y) => [y.id, y.name])], choose);
drawMap();

// Links such as city.html#junior open that year.
function fromAddress() {
  const id = location.hash.slice(1);
  choose(YEARS.some((y) => y.id === id) ? id : "all");
}
window.addEventListener("hashchange", fromAddress);
fromAddress();
if (location.hash === "#list") document.getElementById("list").scrollIntoView();
