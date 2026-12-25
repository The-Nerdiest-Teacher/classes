/* Small conveniences. Every page can be read without this file. */
{
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};

/* The language switch opens the other version at the heading you were reading. */
const heads = [...document.querySelectorAll("article h2, .unit h2")];
const swap = document.querySelector(".lang");
swap.addEventListener("click", () => {
  const seen = heads.filter(h => h.getBoundingClientRect().top < 160).length;
  swap.href = swap.href.split("#")[0] + (seen ? "#h" + seen : "");
});
const spot = /^#h(\d+)$/.exec(location.hash);
if (spot) addEventListener("load", () => heads[spot[1] - 1]?.scrollIntoView());

/* A lesson leaves its number behind, and the schedule offers to reopen it. */
const day = document.body.dataset.day, course = document.body.dataset.course || "ics3u";
if (day) store.set(course + "-last", day);
const resume = document.querySelector("#resume");
const row = resume && document.querySelector("#day-" + Number(store.get(course + "-last")));
if (row) {
  const link = resume.querySelector("a");
  link.href = row.querySelector("a").href;
  link.append(" " + row.querySelector("b").textContent + ", " + row.querySelector("span").textContent);
  row.classList.add("here");
  resume.hidden = false;
}
}
