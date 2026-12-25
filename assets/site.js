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

/* The lists beside the text are open on a wide screen, and folded above it on a narrow one. */
const side = document.querySelectorAll("aside details");
const wide = matchMedia("(min-width:901px)");
const unfold = () => side.forEach(d => { d.open = wide.matches; });
unfold();
wide.addEventListener("change", unfold);

/* On a narrow screen the row of days scrolls sideways: start at today. */
const today = document.querySelector(".strip [aria-current]");
if (today) today.closest(".strip").scrollLeft = today.offsetLeft - (innerWidth - today.offsetWidth) / 2;

/* In the list of sections, mark the one on the screen. */
const links = [...document.querySelectorAll(".toc a")];
if (links.length) {
  const parts = links.map(a => document.getElementById(a.hash.slice(1)));
  let now;
  const mark = () => {
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const seen = end ? parts.length : parts.filter(h => h.getBoundingClientRect().top < innerHeight * .3).length;
    const next = links[seen - 1];
    if (next === now) return;
    now?.removeAttribute("aria-current");
    next?.setAttribute("aria-current", "true");
    now = next;
  };
  let waiting = false;
  addEventListener("scroll", () => {
    if (!waiting) requestAnimationFrame(() => { waiting = false; mark(); });
    waiting = true;
  }, { passive: true });
  mark();
}

/* A lesson leaves its number behind, and the schedule and the front page offer to reopen it. */
const day = document.body.dataset.day, course = document.body.dataset.course || "ics3u";
if (day) store.set(course + "-last", day);
const resume = document.querySelector("#resume");
const row = resume && document.querySelector("#day-" + Number(store.get(course + "-last")));
if (row) {
  const link = resume.querySelector("a");
  link.href = row.querySelector("a").href;
  link.append(" " + row.querySelector("b").textContent + (document.documentElement.lang === "fr" ? "\u00a0: " : ": ") + row.querySelector("span").textContent);
  row.classList.add("here");
  resume.hidden = false;
}
for (const c of document.querySelectorAll(".course")) {
  const last = store.get(c.dataset.course + "-last");
  if (!last) continue;
  const link = c.querySelector(".again");
  link.href = `${c.dataset.course}/day-${last.padStart(2, "0")}.html`;
  link.append(last);
  link.hidden = false;
}

/* A table or a program too wide or too long for its box can be scrolled with the keyboard too. After python.js has built its boxes. */
addEventListener("load", () => {
  for (const e of document.querySelectorAll(".scroll, main pre, .code")) if (e.scrollWidth > e.clientWidth || e.scrollHeight > e.clientHeight + 1) e.tabIndex = 0;
});
}
