// The home page: project cards from YEARS in projects.js, newest first.

const newestFirst = [...YEARS].reverse().flatMap((year) => PROJECTS.filter((p) => p.year === year));
const more = document.getElementById("more");
const topics = document.getElementById("topics");

function card(project) {
  const article = el("article", "card");
  article.append(el("h3", "", project.title), el("p", "", project.short || project.summary));
  if (project.stat) article.append(statLine(project));
  if (project.size === "big") article.append(chips(project.tech.slice(0, 3)));
  if (project.team) article.append(el("p", "team", "Team project"));
  const more = button("more-button", "More", () => openStop(project, null, "more"));
  more.setAttribute("aria-label", "More about " + project.title);
  article.append(more);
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
