// Shared by both pages: small helpers, the sky and the top bar.

const SVG = "http://www.w3.org/2000/svg";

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

/* ---------- Sky ---------- */

// Four train lines, one for each school year, run through the sky behind the clouds.
function drawSky() {
  const sky = document.querySelector(".sky");
  ["all", ...YEARS.map((y) => y.id)].forEach((id) => {
    const layer = el("i");
    layer.dataset.sky = id;
    sky.append(layer);
  });

  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("viewBox", "0 0 1800 1000");
  svg.setAttribute("preserveAspectRatio", "xMidYMax slice");
  const add = (tag, className, values) => {
    const node = document.createElementNS(SVG, tag);
    node.setAttribute("class", className);
    Object.entries(values).forEach(([k, v]) => node.setAttribute(k, v));
    svg.append(node);
    return node;
  };

  // The senior line climbs out of the clouds, and the train rides it.
  const lines = [
    { d: "M0 690H520L640 570H1800", stops: [[440, 690], [760, 570], [930, 570], [1100, 570]] },
    { d: "M0 580H380L480 680H1010L1130 800H1800", stops: [[540, 680], [640, 680]] },
    { d: "M0 740H560L680 620H1060L1180 740H1800", stops: [[480, 740], [850, 620], [1000, 620]] },
    { d: "M700 1000L1080 620H1190L1830 -20", stops: [[1260, 550], [1390, 420], [1520, 290]] },
  ];
  YEARS.forEach((year, i) => {
    if (!lines[i]) return;
    add("path", "track " + year.id, { d: lines[i].d });
    lines[i].stops.forEach(([cx, cy]) => add("circle", "sky-stop", { cx, cy, r: 8 }));
  });
  // A black and gold train, for Purdue. The first car has a gold nose and a headlight.
  [0, 1, 2].forEach((n) => {
    const car = add("g", "train", {});
    const part = (className, x, y, width, height, rx = 0) =>
      car.append(add("rect", className, { x, y, width, height, rx }));
    part("train-body", -32, -16, 64, 32, n === 0 ? 12 : 6);
    if (n === 0) part("train-gold", 17, -11, 9, 22, 4);
    part("train-gold", -27, 5, n === 0 ? 40 : 54, 5);
    for (let x = -25; x < (n === 0 ? 10 : 20); x += 13) part("train-window", x, -10, 9, 10, 2);
    if (n === 0) part("train-window", 20, -3, 5, 6, 2);
    car.style.offsetPath = `path("${lines[3].d}")`;
    car.style.animationDelay = n * 0.68 - 9 + "s";
  });
  sky.append(svg, el("b"));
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

drawSky();
watchSections();
document.getElementById("year").textContent = new Date().getFullYear();
