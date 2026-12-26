// The home page: project cards from YEARS in projects.js, newest first.

const newestFirst = [...YEARS].reverse().flatMap((year) => PROJECTS.filter((p) => p.year === year));
const more = document.getElementById("more");
const topics = document.getElementById("topics");

function card(project) {
  const article = el("article", "card");
  article.append(
    el("h3", "", project.title),
    el("p", "when", project.year.name + " year" + (project.team ? ", team project" : "")),
    el("p", "", project.summary)
  );
  if (project.stat) {
    const stat = el("p", "stat");
    stat.append(el("strong", "", project.stat[0]), " " + project.stat[1]);
    article.append(stat);
  }
  if (project.stat && project.result) article.append(el("p", "result", project.result));
  article.append(chips(project.tech));
  if (project.link) article.append(projectLink(project));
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
document.getElementById("all-link").textContent = "See all " + PROJECTS.length + " stops on my map";
