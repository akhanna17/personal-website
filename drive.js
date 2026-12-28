// The road trip page, drawn from YEARS in projects.js.

const drive = document.getElementById("drive");
const sign = document.getElementById("exit");
const car = document.getElementById("car");

// Smaller work comes first, so each year builds up to its biggest project.
const EXITS = YEARS.flatMap((year) => PROJECTS.filter((p) => p.year === year).reverse());

/* ---------- Roadside scenes ----------
   Each is 1100 wide and 190 tall. The middle stays empty for the road and the sign. */

const tree = (x, y, r) =>
  `<rect x="${x - 3}" y="${y - r}" width="6" height="${r}" fill="#7a5b42"/><circle cx="${x}" cy="${y - r * 1.5}" r="${r}" fill="#4d9a5f"/>`;

const house = (x, wall, roof) =>
  `<rect x="${x}" y="128" width="78" height="52" fill="${wall}"/><path d="M${x - 8} 130L${x + 39} 92L${x + 86} 130Z" fill="${roof}"/>
   <rect x="${x + 32}" y="150" width="15" height="30" fill="#274060"/><rect x="${x + 9}" y="142" width="14" height="14" fill="#fff3c4"/><rect x="${x + 56}" y="142" width="14" height="14" fill="#fff3c4"/>`;

const wheel = (cx, cy, r) => {
  let out = `<path d="M${cx} ${cy}L${cx - 34} 180M${cx} ${cy}L${cx + 34} 180" stroke="#274060" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#274060" stroke-width="4"/>`;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    out += `<path d="M${cx} ${cy}L${x} ${y}" stroke="#274060" stroke-width="2"/><circle cx="${x}" cy="${y}" r="8" fill="${["#e4573d", "#ffcb52", "#2f7fd6", "#fff"][i % 4]}"/>`;
  }
  return out;
};

const pylon = (x) =>
  `<path d="M${x - 16} 180L${x} 50L${x + 16} 180M${x - 26} 78H${x + 26}M${x - 20} 100H${x + 20}M${x - 10} 130L${x + 13} 155M${x + 10} 130L${x - 13} 155" fill="none" stroke="#5d6a7c" stroke-width="4"/>`;

const bridgeTower = (x) =>
  `<path d="M${x - 18} 190V30M${x + 18} 190V30M${x - 24} 33H${x + 24}M${x - 18} 76H${x + 18}M${x - 18} 134L${x + 18} 78M${x + 18} 134L${x - 18} 78" fill="none" stroke="#5f7391" stroke-width="7"/>`;

// A brick campus hall with a black roof and gold windows.
const hall = (x, w) => {
  let out = `<rect x="${x}" y="112" width="${w}" height="68" fill="#a5553f"/><path d="M${x - 6} 112L${x + 12} 90H${x + w - 12}L${x + w + 6} 112Z" fill="#14120e"/>`;
  for (let wx = x + 12; wx < x + w - 14; wx += 24) {
    out += `<rect x="${wx}" y="122" width="11" height="17" fill="#e2c06c"/><rect x="${wx}" y="150" width="11" height="17" fill="#e2c06c"/>`;
  }
  return out;
};

// A tall brick clock tower.
const clockTower = (x) =>
  `<rect x="${x}" y="50" width="40" height="130" fill="#a5553f"/><path d="M${x + 9} 180V124Q${x + 20} 108 ${x + 31} 124V180Z" fill="#7d3c2b"/>
   <rect x="${x - 4}" y="44" width="48" height="8" fill="#ecdfc3"/><rect x="${x + 4}" y="24" width="6" height="20" fill="#a5553f"/><rect x="${x + 30}" y="24" width="6" height="20" fill="#a5553f"/><path d="M${x + 13} 42Q${x + 20} 20 ${x + 27} 42Z" fill="#e2c06c"/>
   <path d="M${x - 3} 25L${x + 20} 4L${x + 43} 25Z" fill="#14120e"/><circle cx="${x + 20}" cy="76" r="12" fill="#fff"/><path d="M${x + 20} 68V76H${x + 26}" stroke="#14120e" stroke-width="2.5" fill="none"/>`;

const banner = (x) =>
  `<path d="M${x} 180V94" stroke="#14120e" stroke-width="4"/><rect x="${x + 2}" y="98" width="18" height="34" fill="#14120e"/><rect x="${x + 2}" y="106" width="18" height="6" fill="#e2c06c"/>`;

const turbine = (x, y, turn) =>
  `<path d="M${x - 3} 180L${x} ${y}L${x + 3} 180Z" fill="#fff"/><g transform="rotate(${turn} ${x} ${y})" fill="#fff">${[0, 120, 240]
    .map((a) => `<path d="M${x - 3} ${y}L${x} ${y - 46}L${x + 3} ${y}Z" transform="rotate(${a} ${x} ${y})"/>`)
    .join("")}</g><circle cx="${x}" cy="${y}" r="4" fill="#8a99ad"/>`;

const corn = (from, to) => {
  let out = "";
  for (let x = from; x < to; x += 15) {
    out += `<path d="M${x} 184V146M${x} 172Q${x - 9} 166 ${x - 8} 155M${x} 168Q${x + 9} 162 ${x + 8} 151" fill="none" stroke="#4f8a3c" stroke-width="3"/><ellipse cx="${x}" cy="146" rx="3" ry="8" fill="#e6b93c"/>`;
  }
  return out;
};

const SCENES = {
  freshman: {
    place: "Leaving Jersey",
    art: tree(30, 180, 22) + house(62, "#fbf4e6", "#b5523e") + tree(178, 180, 18) + house(208, "#dbe7f5", "#40577c") + tree(326, 180, 24) +
      // A roadside diner and power lines
      `<rect x="750" y="116" width="176" height="64" rx="12" fill="#e3e8ee"/><rect x="750" y="128" width="176" height="8" fill="#d5533b"/><rect x="764" y="142" width="104" height="20" fill="#fff3c4"/><rect x="882" y="142" width="24" height="38" fill="#274060"/>
       <rect x="790" y="76" width="96" height="32" rx="6" fill="#d5533b"/><path d="M810 108V116M866 108V116" stroke="#274060" stroke-width="4"/><text x="838" y="99" text-anchor="middle" fill="#fff" font-size="20" font-weight="800">DINER</text>` +
      pylon(970) + pylon(1066) + `<path d="M944 78Q990 94 1040 78M996 78Q1050 94 1092 78" fill="none" stroke="#5d6a7c" stroke-width="1.5"/>`,
  },
  sophomore: {
    place: "Purdue campus",
    art: tree(24, 180, 20) + hall(52, 130) + clockTower(212) + banner(276) + tree(322, 180, 24) +
      hall(752, 190) + tree(972, 180, 22) + hall(1006, 86),
  },
  junior: {
    place: "Indiana corn country",
    art: turbine(70, 66, 10) + turbine(180, 40, 45) + turbine(290, 76, 80) + corn(14, 390) +
      `<rect x="838" y="104" width="96" height="76" fill="#b23a2a"/><path d="M830 106L850 74L886 56L922 74L942 106Z" fill="#14120e"/><path d="M868 180V136H904V180M868 136L904 180M904 136L868 180" fill="none" stroke="#fff" stroke-width="4"/><rect x="876" y="88" width="20" height="16" fill="#fff"/>
       <rect x="950" y="78" width="34" height="102" fill="#c9cfd8"/><path d="M950 80Q967 52 984 80Z" fill="#8a99ad"/>` +
      corn(716, 826) + corn(1000, 1096),
  },
  senior: {
    place: "Purdue to the Hudson",
    art: `<path d="M700 184Q725 172 750 184T800 184T850 184T900 184T950 184T1000 184T1050 184T1100 184V190H700Z" fill="#4a94df"/>` + wheel(120, 92, 64) +
      `<rect x="226" y="138" width="66" height="42" fill="#fff"/><path d="M220 138L259 112L298 138Z" fill="#e4573d"/><rect x="240" y="150" width="38" height="16" fill="#274060"/><path d="M0 184H390" stroke="#a9794f" stroke-width="10"/>` +
      bridgeTower(960) + `<path d="M690 176Q850 160 960 32Q1030 130 1100 146" fill="none" stroke="#5f7391" stroke-width="5"/><path d="M690 150H1100" stroke="#5f7391" stroke-width="7"/><path d="M760 164H836L822 182H776Z" fill="#f08a2c"/><rect x="780" y="152" width="38" height="12" fill="#fff"/>`,
  },
};

function scene(className, width, height, art) {
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("class", className);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = art;
  return svg;
}

/* ---------- The road ---------- */

function leg(year) {
  const mine = EXITS.filter((p) => p.year === year);
  const section = el("section", "leg");
  section.id = year.id;
  const look = SCENES[year.id];

  const gantry = el("div", "sign gantry");
  gantry.append(el("h2", "", year.title.split(",")[0]));
  gantry.append(el("p", "", look.place + (mine.length ? `, exits ${EXITS.indexOf(mine[0]) + 1} to ${EXITS.indexOf(mine.at(-1)) + 1}` : "")));

  const list = el("ol", "exits");
  mine.forEach((project) => {
    const index = EXITS.indexOf(project);
    const button = el("button", "exit " + (project.size || "small"));
    button.type = "button";
    button.append(el("span", "", String(index + 1)), project.title);
    button.addEventListener("click", () => openExit(index));
    const item = el("li");
    item.append(button);
    list.append(item);
  });
  section.append(scene("scene", 1100, 190, look.art), gantry, list);
  return section;
}

function arrival() {
  const end = el("section", "arrival");
  const svg = scene("scene", 1100, 400, "");
  [
    [40, 60, 150], [180, 54, 200], [300, 60, 235], [420, 56, 180], [600, 60, 210], [720, 56, 250], [860, 60, 190], [990, 60, 160],
  ].forEach(([x, w, h]) => tower(svg, { x, w, h, far: true }, 370));
  [
    { x: 0, w: 58, h: 90 }, { x: 74, w: 64, h: 130 }, { x: 150, w: 50, h: 105 },
    { x: 214, w: 66, h: 205, top: "crown" }, { x: 296, w: 54, h: 140 }, { x: 362, w: 60, h: 115 }, { x: 434, w: 56, h: 95 },
    { x: 610, w: 56, h: 100 }, { x: 678, w: 58, h: 130 }, { x: 748, w: 74, h: 230, top: "spire" }, { x: 836, w: 54, h: 125 },
    { x: 902, w: 78, h: 255, top: "taper" }, { x: 992, w: 50, h: 120 }, { x: 1052, w: 60, h: 85 },
  ].forEach((t) => tower(svg, t, 370));
  draw(svg, "rect", "tower", { x: 0, y: 368, width: 1100, height: 32 });

  const next = el("a", "sign gantry", "New York City");
  next.href = "index.html#contact";
  next.append(el("br"), "Next exit: an internship");
  end.append(svg, next);
  return end;
}

/* ---------- The sign for one exit ---------- */

let current = 0;

function openExit(index) {
  current = index;
  const project = EXITS[index];
  document.getElementById("exit-number").textContent = "Exit " + (index + 1);
  document.getElementById("exit-when").textContent = project.year.name + " year" + (project.team ? ", team project" : "");

  const title = el("h2", "", project.title);
  title.id = "exit-title";
  const parts = [title, el("p", "", project.summary)];
  if (project.stat) {
    const stat = el("p", "stat");
    stat.append(el("strong", "", project.stat[0]), " " + project.stat[1]);
    parts.push(stat);
  }
  if (project.result) parts.push(el("p", "result", project.result));
  if (project.tech) parts.push(chips(project.tech));
  if (project.link) parts.push(projectLink(project));
  document.getElementById("exit-body").replaceChildren(...parts);

  document.getElementById("exit-back").disabled = index === 0;
  document.getElementById("exit-next").disabled = index === EXITS.length - 1;
  if (!sign.open) sign.showModal();
  sign.scrollTop = 0;
}

document.getElementById("exit-back").addEventListener("click", () => openExit(current - 1));
document.getElementById("exit-next").addEventListener("click", () => openExit(current + 1));
document.getElementById("exit-close").addEventListener("click", () => sign.close());
// A click outside the sign closes it.
sign.addEventListener("click", (event) => {
  if (event.target === sign) sign.close();
});

/* ---------- Set up ---------- */

YEARS.forEach((year) => {
  drive.append(leg(year));
  const link = el("a", "", year.name);
  link.href = "#" + year.id;
  document.getElementById("jump").append(link);
});
drive.append(arrival());

// A yellow cab, seen from above, facing down the road.
car.append(scene("", 46, 88, `
  <rect x="2" y="2" width="42" height="84" rx="13" fill="#ffcb52"/>
  <path d="M8 58H38L35 70H11Z" fill="#1d2c48"/><path d="M10 18H36L34 26H12Z" fill="#1d2c48"/>
  <rect x="9" y="28" width="28" height="29" rx="4" fill="#ffd978"/><rect x="15" y="38" width="16" height="8" rx="2" fill="#fff"/>
  <rect x="6" y="81" width="9" height="4" rx="2" fill="#fff"/><rect x="31" y="81" width="9" height="4" rx="2" fill="#fff"/>
  <rect x="6" y="3" width="9" height="4" rx="2" fill="#d5533b"/><rect x="31" y="3" width="9" height="4" rx="2" fill="#d5533b"/>`));

let lastY = scrollY;
addEventListener("scroll", () => {
  if (Math.abs(scrollY - lastY) < 4) return;
  car.classList.toggle("back", scrollY < lastY);
  lastY = scrollY;
}, { passive: true });

// The sky goes from morning to sunset along the way.
const skyWatcher = new IntersectionObserver(
  (entries) => entries.filter((e) => e.isIntersecting).forEach((e) => (document.documentElement.dataset.year = e.target.id)),
  { rootMargin: "-50% 0px -50% 0px" }
);
document.querySelectorAll(".leg").forEach((section) => skyWatcher.observe(section));

// The years are drawn after the page loads, so go to the one in the address now.
if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
