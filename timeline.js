// The timeline page, drawn from YEARS in projects.js.
// The dial has one big button for each school year. The summer jobs sit between the years.

const JOBS = [
  { id: "verizon", title: "Verizon", role: "Security Engineering Intern", when: "June to August 2025", at: 180,
    short: "Built a dashboard that launches practice networks for security teams." },
  { id: "comcast", title: "Comcast", role: "Network Automation Intern", when: "June to August 2026", at: 270,
    short: "Built a shared library where teams save, search and reuse their AI prompts." },
];
const SCHOOL = { freshman: "2023 to 2024", sophomore: "2024 to 2025", junior: "2025 to 2026", senior: "2026 to 2027" };

const clock = document.getElementById("clock");
const picked = document.getElementById("picked");
const hand = el("div", "hand");
let turned = 0;

// A list of project names. Each one opens its details.
function names(year) {
  const list = el("ul", "names");
  PROJECTS.filter((p) => p.year === year).forEach((project) => {
    const open = button("", project.title, () => openProject(project));
    open.setAttribute("aria-haspopup", "dialog");
    const item = el("li");
    item.append(open);
    list.append(item);
  });
  return list;
}

function pick(id, degrees, ...content) {
  // The hand turns the short way around.
  turned += ((degrees - turned + 540) % 360) - 180;
  hand.style.transform = "rotate(" + turned + "deg)";
  clock.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.id === id));
  picked.replaceChildren(...content);
}

function pickYear(year) {
  const at = YEARS.indexOf(year) * 90 + 45;
  pick(year.id, at, el("h2", "", year.title), el("p", "", SCHOOL[year.id]), names(year));
}

function pickJob(job) {
  const more = el("a", "button main", "See the whole job");
  more.href = "index.html#experience";
  pick(job.id, job.at, el("h2", "", job.title), el("p", "", job.role + ", " + job.when), el("p", "short", job.short), more);
}

function drawClock() {
  const svg = shape(clock, "svg", "", { viewBox: "-500 -500 1000 1000", "aria-hidden": "true" });
  shape(svg, "path", "dial-line", { d: marks(1.5, 498, 484, 20) });
  shape(svg, "path", "dial-hour", { d: marks(30, 498, 478) });

  YEARS.forEach((year) => {
    const quarter = button("quarter " + year.id, year.name, () => pickYear(year));
    quarter.dataset.id = year.id;
    quarter.append(el("small", "", SCHOOL[year.id]));
    clock.append(quarter);
  });
  clock.append(hand);
  JOBS.forEach((job) => {
    const summer = button("summer " + job.id, job.title, () => pickJob(job));
    summer.dataset.id = job.id;
    clock.append(summer);
  });
}

function drawList() {
  document.getElementById("all-title").textContent = "Show all " + PROJECTS.length + " projects";
  [...YEARS].reverse().forEach((year) => {
    const group = el("div", "year-group");
    group.append(el("h2", "", year.name), names(year));
    document.getElementById("all").append(group);
  });
}

// Links such as timeline.html#junior open that year. Without one, the newest year is open.
function fromAddress() {
  pickYear(YEARS.find((year) => year.id === location.hash.slice(1)) || YEARS[YEARS.length - 1]);
}

drawClock();
drawList();
window.addEventListener("hashchange", fromAddress);
fromAddress();
