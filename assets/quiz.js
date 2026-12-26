/* The entry ticket: checks what is missing, sends the answers with Results.send (results.js), then shows the marks.
   The right answers are not in this page. They come back with the marks, once the answers are saved. */
{
const form = document.querySelector(".entry");
const fr = document.documentElement.lang === "fr";
const T = fr ? {
  number: "Ton numéro d'élève a 5 chiffres. Vérifie-le, puis envoie de nouveau.",
  blank: n => (n.length > 1 ? `Les questions ${n.slice(0, -1).join(", ")} et ${n.at(-1)} n'ont pas de réponse.` : `La question ${n[0]} n'a pas de réponse.`) + " Réponds, ou appuie encore sur le bouton pour envoyer quand même.",
  sending: "Envoi en cours…", send: "Envoyer mes réponses",
  score: (s, t) => `Ton résultat : ${s} sur ${t}`, arrived: "Tes réponses sont arrivées", noscore: n => `Elles sont enregistrées pour le numéro ${n}, mais la connexion a coupé avant le résultat. Pour le voir, recharge la page et envoie de nouveau : ton premier envoi reste celui qui compte.`, saved: n => `C'est enregistré pour le numéro ${n}. Lis les explications avant de fermer la page.`,
  before: (s, t) => `Ton premier résultat : ${s} sur ${t}`, again: "Tu as déjà fait ce billet d'entrée, et c'est la première fois qui compte. Rien n'a changé.",
  right: "Bonne réponse.", wrong: "Ce n'est pas la bonne réponse.", none: "Pas de réponse.", right1: "La première fois, tu avais la bonne réponse.", wrong1: "La première fois, tu n'avais pas la bonne réponse.", answer: "La bonne réponse : ", yours: "ta réponse", key: "bonne réponse",
  errors: {
    number: "Ce numéro n'est pas dans la liste du cours. Vérifie les 5 chiffres, puis envoie de nouveau.",
    closed: "Ce billet d'entrée est fermé en ce moment. Rien n'a été envoyé : parles-en à ton enseignant.",
    done: "Ce numéro a déjà un résultat pour ce billet d'entrée. Si ce n'est pas le tien, vérifie ton numéro. Sinon, parles-en à ton enseignant.",
    network: "La connexion n'a pas fonctionné. Tes réponses sont encore ici : vérifie le Wi-Fi, puis envoie de nouveau.",
    off: "L'envoi des réponses n'est pas encore en service. Rien n'a été enregistré."
  }
} : {
  number: "Your student number has 5 digits. Check it, then send again.",
  blank: n => (n.length > 1 ? `Questions ${n.slice(0, -1).join(", ")} and ${n.at(-1)} have no answer.` : `Question ${n[0]} has no answer.`) + " Answer, or press the button again to send anyway.",
  sending: "Sending…", send: "Send my answers",
  score: (s, t) => `Your result: ${s} out of ${t}`, arrived: "Your answers have arrived", noscore: n => `They are saved for number ${n}, but the connection dropped before the result came back. To see it, reload the page and send again: your first try is still the one that counts.`, saved: n => `It is saved for number ${n}. Read the explanations before you close the page.`,
  before: (s, t) => `Your first result: ${s} out of ${t}`, again: "You have already done this entry ticket, and the first time is the one that counts. Nothing has changed.",
  right: "Right.", wrong: "That is not the right answer.", none: "No answer.", right1: "The first time, you had the right answer.", wrong1: "The first time, you did not have the right answer.", answer: "The right answer: ", yours: "your answer", key: "right answer",
  errors: {
    number: "This number is not on the course list. Check the 5 digits, then send again.",
    closed: "This entry ticket is closed right now. Nothing was sent: talk to your teacher.",
    done: "This number already has a result for this entry ticket. If it is not yours, check your number. Otherwise, talk to your teacher.",
    network: "The connection did not work. Your answers are still here: check the Wi-Fi, then send again.",
    off: "Sending answers is not ready yet. Nothing was saved."
  }
};
const student = form.querySelector("#student"), say = form.querySelector(".say"), button = form.querySelector(".solid");
const asked = [...form.querySelectorAll("fieldset")];
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const code = t => t.split("`").map((x, i) => i % 2 ? make("code", "", x) : tidy(x));       // `like this` in an explanation
const tidy = t => fr ? t.replace(/(\p{L})'(?=\p{L})/gu, "$1’").replace(/ :/g, "\u00a0:") : t.replace(/(\p{L})'(?=\p{L})/gu, "$1’");

/* Two neighbours do not see the answers in the same order. What is sent is the value, the place in the answer key. */
const place = (pick, order) => order.forEach(v => pick.append(pick.querySelector(`[value="${v}"]`).closest("label")));
const picks = asked.map(f => f.querySelector(".pick"));
const orders = picks.map(p => {
  if (!p) return null;
  const o = [...p.querySelectorAll("input")].map(i => i.value);
  for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  return o;
});

const answers = () => asked.map(f => {
  const typed = f.querySelector(".typed input");
  if (typed) return typed.value.trim() || null;
  const on = f.querySelector(":checked");
  return on ? Number(on.value) : null;
});

/* The language switch keeps what is already filled in. It is read once and erased at once: school computers are shared. */
const KEEP = "quiz-switch";
document.querySelector(".lang").addEventListener("click", () => {
  if (!form.classList.contains("over")) try { sessionStorage.setItem(KEEP, JSON.stringify({ quiz: form.dataset.quiz, student: student.value, answers: answers(), orders })); } catch {}
});
try {
  const kept = JSON.parse(sessionStorage.getItem(KEEP));
  sessionStorage.removeItem(KEEP);
  if (kept?.quiz === form.dataset.quiz) {
    student.value = kept.student;
    kept.orders.forEach((o, i) => { if (o) orders[i] = o; });
    kept.answers.forEach((a, i) => {
      if (a === null) return;
      const typed = asked[i].querySelector(".typed input");
      if (typed) typed.value = a; else asked[i].querySelector(`[value="${a}"]`).checked = true;
    });
  }
} catch {}
picks.forEach((p, i) => p && place(p, orders[i]));

const tell = (text, where) => { say.textContent = tidy(text); where?.focus(); };
let sure = false;

function show(r, sent, number) {
  const first = r.ok;
  form.classList.add("over");
  for (const e of form.querySelectorAll("input")) e.disabled = true;
  form.querySelector(".who").remove(); button.parentNode.remove(); say.remove();
  if (r.right) asked.forEach((f, i) => {
    const note = make("div", "why"), typed = f.querySelector(".typed input"), key = r.answers?.[i];
    const good = r.right[i], word = first ? (good ? T.right : sent[i] === null ? T.none : T.wrong) : good ? T.right1 : T.wrong1;
    note.append(make("strong", good ? "good" : "bad", tidy(word)), " ");
    if (typed) { if (!(first && good) && key != null) note.append(tidy(T.answer), make("strong", "", String(key)), ". "); }
    else {
      if (!first) for (const e of f.querySelectorAll(":checked")) e.checked = false;
      const mine = f.querySelector(":checked")?.closest("label"), best = f.querySelector(`[value="${key}"]`)?.closest("label");
      best?.classList.add("key");
      if (mine && mine !== best) mine.append(make("i", "", T.yours));
      best?.append(make("i", "", mine === best ? `${T.yours}, ${T.key}` : T.key));
    }
    if (r.why?.[i]) note.append(...code(r.why[i]));
    f.append(note);
  });
  const top = make("div", "score"), h = make("h2", "", tidy(r.right ? (first ? T.score : T.before)(r.score, r.total) : T.arrived));
  h.tabIndex = -1;
  top.append(h, make("p", "", tidy(!r.right ? T.noscore(number) : first ? T.saved(number) : T.again)));
  form.prepend(top);
  h.focus({ preventScroll: true });
  scrollTo({ top: 0 });
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  if (button.disabled) return;
  const number = student.value.replace(/\s/g, ""), sent = answers();
  if (!/^\d{5}$/.test(number)) return tell(T.number, student);
  const blank = sent.flatMap((a, i) => a === null ? [i + 1] : []);
  if (blank.length && !sure) { sure = true; return tell(T.blank(blank)); }
  if (!window.Results) return tell(T.errors.off);
  button.disabled = true; button.textContent = T.sending; say.textContent = "";
  let r;
  try {
    r = await Promise.race([
      Results.send({ quiz: form.dataset.quiz, student: number, answers: sent, lang: fr ? "fr" : "en" }),
      new Promise((_, no) => setTimeout(no, 25000))
    ]);
  } catch { r = { ok: false, error: "network" }; }
  button.disabled = false; button.textContent = T.send;
  if (r.ok || (r.error === "done" && r.right)) return show(r, sent, number);
  tell(T.errors[r.error] || T.errors.network, r.error === "number" ? student : null);
});
form.addEventListener("input", () => { say.textContent = ""; });

/* Enter in a box would send the ticket by accident. */
form.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("input")) e.preventDefault(); });
}
