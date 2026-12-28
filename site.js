// Shared by both pages: small helpers, the project details, the dial and the top bar.

const SVG = "http://www.w3.org/2000/svg";

function shape(parent, tag, className, values = {}) {
  const node = document.createElementNS(SVG, tag);
  if (className) node.setAttribute("class", className);
  Object.entries(values).forEach(([k, v]) => node.setAttribute(k, v));
  parent.append(node);
  return node;
}

// A point on a dial. 0 degrees is the top, and it goes clockwise.
function onDial(degrees, r) {
  const angle = (degrees / 180) * Math.PI;
  return [(Math.sin(angle) * r).toFixed(1), (-Math.cos(angle) * r).toFixed(1)];
}

// Every project in one list. Each one knows its year and has an id for links.
const PROJECTS = YEARS.flatMap((year) =>
  year.projects.map((project, i) => ({ ...project, year, id: year.id + "-" + (i + 1) }))
);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function projectLink(project) {
  const link = el("a", "", "See " + project.title);
  link.href = project.link;
  return link;
}

function chips(tools) {
  const list = el("ul", "chips");
  (tools || []).forEach((tool) => list.append(el("li", "", tool)));
  return list;
}

// A row of buttons where one is chosen. options is a list of [value, label].
function pills(parent, options, onChoose) {
  options.forEach(([value, label]) => {
    const button = el("button", "", label);
    button.type = "button";
    button.dataset.value = value;
    button.addEventListener("click", () => onChoose(value));
    parent.append(button);
  });
}

/* ---------- The details for one project ---------- */

const details = el("dialog", "details");
details.setAttribute("aria-labelledby", "details-title");
document.body.append(details);

function button(className, text, onClick) {
  const node = el("button", className, text);
  node.type = "button";
  node.addEventListener("click", onClick);
  return node;
}

function part(title, content) {
  const box = el("div");
  box.append(el("h3", "", title), content);
  return box;
}

// One paragraph, or a list when there are several steps.
function words(text) {
  if (!Array.isArray(text)) return el("p", "", text);
  const list = el("ul", "points");
  text.forEach((step) => list.append(el("li", "", step)));
  return list;
}

function teamText(project) {
  if (!project.team) return "";
  return project.team === true ? "Team project" : "Team of " + project.team;
}

function statLine(project) {
  const stat = el("p", "stat");
  stat.append(el("strong", "", project.stat[0]), " " + project.stat[1]);
  return stat;
}

function openProject(project) {
  const band = el("div", "details-band");
  const close = button("close", "\u00d7", () => details.close());
  close.setAttribute("aria-label", "Close");
  band.append(
    el("span", "", [project.year.name + " year", project.when, teamText(project)].filter(Boolean).join(", ")),
    close
  );

  const title = el("h2", "", project.title);
  title.id = "details-title";

  const body = el("div", "details-body");
  body.append(title, el("p", "short", project.short));
  if (project.stat) body.append(statLine(project));
  if (project.problem) body.append(part("The problem", el("p", "", project.problem)));
  body.append(part(project.team ? "What we did" : "What I did", words(project.summary)));
  if (project.myPart) body.append(part("My part", el("p", "", project.myPart)));
  if (project.result) body.append(part("The result", el("p", "", project.result)));
  if (project.tech) body.append(part("Tools", chips(project.tech)));
  if (project.link) body.append(projectLink(project));

  details.replaceChildren(band, body);
  details.showModal();
  details.scrollTop = 0;
}

// A click outside closes it.
details.addEventListener("click", (event) => {
  if (event.target === details) details.close();
});

/* ---------- Dial ---------- */

// The lines of a ring of marks, one every so many degrees.
function marks(step, outer, inner, skip) {
  let d = "";
  for (let n = 0; n * step < 360; n++) {
    if (skip && n % skip === 0) continue;
    d += "M" + onDial(n * step, outer).join(" ") + "L" + onDial(n * step, inner).join(" ");
  }
  return d;
}

// A thin ring around the name, like the edge of a watch. The dot shows the real seconds.
function drawDial() {
  const dial = document.getElementById("dial");
  if (!dial) return;
  const svg = shape(dial, "svg", "", { viewBox: "-500 -500 1000 1000" });
  shape(svg, "circle", "dial-line", { r: 480 });
  shape(svg, "path", "dial-line", { d: marks(1.2, 480, 470, 5) });
  shape(svg, "path", "dial-line", { d: marks(6, 480, 460, 5) });
  shape(svg, "path", "dial-hour", { d: marks(30, 480, 440) });
  const dot = shape(svg, "circle", "dial-dot", { cx: 0, cy: -480, r: 8 });
  const now = new Date();
  dot.style.animationDelay = -(now.getSeconds() + now.getMilliseconds() / 1000) + "s";
}

/* ---------- Top bar ---------- */

// Marks the section being read.
function watchSections() {
  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  const watcher = new IntersectionObserver(
    (entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e) => {
        links.forEach((a) => a.classList.toggle("here", a.hash === "#" + e.target.id && a.hash !== "#top"));
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  links.forEach((a) => watcher.observe(document.querySelector(a.hash)));
}

drawDial();
watchSections();
document.getElementById("year").textContent = new Date().getFullYear();
