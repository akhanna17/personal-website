// The home page: a short row for each project from YEARS in projects.js, newest first.

const newestFirst = [...YEARS].reverse().flatMap((year) => PROJECTS.filter((p) => p.year === year));
const more = document.getElementById("more");
const topics = document.getElementById("topics");

function card(project) {
  const article = el("article", "card");
  const open = button("open", project.title, () => openProject(project));
  open.setAttribute("aria-haspopup", "dialog");
  const title = el("h3");
  title.append(open);
  article.append(el("p", "label", project.topic), title, el("p", "", project.short));
  return article;
}

function chooseTopic(topic) {
  topics.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.value === topic));
  const shown = newestFirst.filter((p) => p.size === "medium" && (topic === "All" || p.topic === topic));
  more.replaceChildren(...shown.map(card));
}

document.getElementById("featured").append(...newestFirst.filter((p) => p.size === "big").map(card));

const used = [...new Set(newestFirst.filter((p) => p.size === "medium").map((p) => p.topic))];
pills(topics, ["All", ...used].map((t) => [t, t]), chooseTopic);
chooseTopic("All");
document.getElementById("more-title").textContent =
  "Show " + newestFirst.filter((p) => p.size === "medium").length + " more projects";
document.getElementById("all-link").textContent = "See all " + PROJECTS.length + " on my timeline";
