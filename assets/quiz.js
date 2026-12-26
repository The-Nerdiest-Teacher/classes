/* The entry ticket. The page itself holds no questions, because quizzes are for class only: once a student has typed a number,
   Results.open (results.js) brings the questions, but only while the teacher has the quiz open for that class. Results.send then
   sends the answers and brings back the marks, the right answers and the explanations. */
{
const form = document.querySelector(".entry");
const fr = document.documentElement.lang === "fr";
const T = fr ? {
  number: "Ton numéro d'élève a 5 chiffres. Vérifie-le, puis essaie de nouveau.",
  loading: "Un instant…", mine: n => `Numéro ${n}.`, change: "Changer de numéro",
  until: d => `Ce billet se ferme à ${d.getHours()}\u00a0h\u00a0${String(d.getMinutes()).padStart(2, "0")}.`,
  closed: "Ce billet d'entrée se fait en classe, et il est fermé en ce moment. Laisse cette page ouverte : les questions apparaîtront quand ton enseignant l'ouvrira.",
  lost: "La connexion ne fonctionne pas. Vérifie le Wi-Fi : la page essaie de nouveau toute seule.",
  stopped: "Ce billet d'entrée est encore fermé. Appuie sur Commencer quand ton enseignant l'ouvrira.",
  typed: "Ta réponse",
  blank: n => (n.length > 1 ? `Les questions ${n.slice(0, -1).join(", ")} et ${n.at(-1)} n'ont pas de réponse.` : `La question ${n[0]} n'a pas de réponse.`) + " Réponds, ou appuie encore sur le bouton pour envoyer quand même.",
  sending: "Envoi en cours…", send: "Envoyer mes réponses",
  score: (s, t) => `Ton résultat : ${s} sur ${t}`, saved: n => `C'est enregistré pour le numéro ${n}. Lis les explications avant de fermer la page.`,
  again: n => `Tu as déjà fait ce billet d'entrée avec le numéro ${n}. Voici tes réponses de la première fois, la seule qui compte.`,
  arrived: "Tes réponses sont arrivées", noscore: n => `Elles sont enregistrées pour le numéro ${n}, mais la connexion a coupé avant le résultat. Pour le voir, recharge la page et tape encore ton numéro.`,
  right: "Bonne réponse.", wrong: "Ce n'est pas la bonne réponse.", none: "Pas de réponse.", answer: "La bonne réponse : ", yours: "ta réponse", key: "bonne réponse",
  errors: {
    number: "Ce numéro n'est pas dans la liste du cours. Vérifie les 5 chiffres, puis essaie de nouveau.",
    closed: "Ce billet d'entrée vient de fermer, et tes réponses ne sont pas parties. Parles-en à ton enseignant.",
    done: "Ce numéro a déjà un résultat pour ce billet d'entrée. Si ce n'est pas le tien, vérifie ton numéro. Sinon, parles-en à ton enseignant.",
    network: "La connexion n'a pas fonctionné. Tes réponses sont encore ici : vérifie le Wi-Fi, puis envoie de nouveau.",
    off: "Les billets d'entrée ne sont pas encore en service."
  }
} : {
  number: "Your student number has 5 digits. Check it, then try again.",
  loading: "One moment…", mine: n => `Number ${n}.`, change: "Change the number",
  until: d => `This ticket closes at ${d.toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit" }).replace(/\.$/, "")}.`,
  closed: "This entry ticket is done in class, and it is closed right now. Leave this page open: the questions will appear when your teacher opens it.",
  lost: "The connection is not working. Check the Wi-Fi: the page tries again by itself.",
  stopped: "This entry ticket is still closed. Press Start when your teacher opens it.",
  typed: "Your answer",
  blank: n => (n.length > 1 ? `Questions ${n.slice(0, -1).join(", ")} and ${n.at(-1)} have no answer.` : `Question ${n[0]} has no answer.`) + " Answer, or press the button again to send anyway.",
  sending: "Sending…", send: "Send my answers",
  score: (s, t) => `Your result: ${s} out of ${t}`, saved: n => `It is saved for number ${n}. Read the explanations before you close the page.`,
  again: n => `You have already done this entry ticket with number ${n}. Here are your answers from the first time, the only one that counts.`,
  arrived: "Your answers have arrived", noscore: n => `They are saved for number ${n}, but the connection dropped before the result came back. To see it, reload the page and type your number again.`,
  right: "Right.", wrong: "That is not the right answer.", none: "No answer.", answer: "The right answer: ", yours: "your answer", key: "right answer",
  errors: {
    number: "This number is not on the course list. Check the 5 digits, then try again.",
    closed: "This entry ticket has just closed, and your answers were not sent. Talk to your teacher.",
    done: "This number already has a result for this entry ticket. If it is not yours, check your number. Otherwise, talk to your teacher.",
    network: "The connection did not work. Your answers are still here: check the Wi-Fi, then send again.",
    off: "Entry tickets are not ready yet."
  }
};
const quiz = form.dataset.quiz, lang = fr ? "fr" : "en";
const student = form.querySelector("#student"), who = form.querySelector(".who"), list = form.querySelector(".asked");
const say = form.querySelector(".say"), news = form.querySelector(".news"), button = form.querySelector(".solid");
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const tidy = t => {
  t = t.replace(/(\p{L})'(?=\p{L}|«)/gu, "$1’");
  return fr ? t.replace(/ :(?=\s|$)/g, "\u00a0:").replace(/« /g, "«\u00a0").replace(/ »/g, "\u00a0»").replace(/(\d) %/g, "$1\u00a0%") : t;
};
const tell = (text, where) => { say.textContent = tidy(text); where?.focus(); };
const inform = text => { text = tidy(text); if (news.textContent !== text) news.textContent = text; };


/* ---------- the questions ---------- */
/* What comes from the database goes in the page as text, never as HTML. `like this` is code, and ⏎ in it is a new line. */
const rich = t => t.split(/`([^`]+)`/).map((x, i) => i % 2 ? make("code", x.includes("⏎") ? "lines" : "", x.replaceAll("⏎", "\n")) : tidy(x));
const TOKEN = /(#.*)|([rfbRFB]{0,2}(?:"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|\b(False|None|True|and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with)\b|\b(\d[\d_.]*)\b|\b([A-Za-z_]\w*)(?=\()/g;
function program(code) {                                     // the colours of python.js, without its buttons
  const pre = make("pre");
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    pre.append(code.slice(last, m.index), make("span", "csknf"[m.slice(1).findIndex(Boolean)], m[0]));
    last = m.index + m[0].length;
  }
  pre.append(code.slice(last) + "\n");
  return pre;
}

let number = "", asked = [], orders = [], over = false;
const typed = f => f.querySelector(".typed input");
const dot = (f, value) => f.querySelector(`.pick [value="${value}"]`);
const shuffled = n => {
  const o = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  return o;
};

/* Two neighbours do not see the choices in the same order. What is sent is the value, the place in the answer key. */
function draw(questions, order) {
  orders = questions.map((q, i) => q.type === "choice" ? order?.[i]?.length === q.options.length ? order[i] : shuffled(q.options.length) : null);
  asked = questions.map((q, i) => {
    const f = make("fieldset"), legend = make("legend"), words = make("span"), name = "q" + (i + 1);
    const [text, code] = q.question.split(/\n```\n([\s\S]*?)\n```/);
    f.id = name;
    words.append(...rich(text));
    legend.append(make("b", "", String(i + 1)), " ", words);
    f.append(legend);
    if (code !== undefined) f.append(program(code));
    const box = k => { const e = make("input"); e.name = name; if (k !== undefined) { e.type = "radio"; e.value = k; } return e; };
    if (orders[i]) {
      const pick = make("div", "pick");
      for (const k of orders[i]) {
        const label = make("label"), words = make("span");
        words.append(...rich(q.options[k]));
        label.append(box(k), " ", words);
        pick.append(label);
      }
      f.append(pick);
    } else {
      const label = make("label", "typed", T.typed + " "), e = box();
      e.maxLength = 40; e.autocapitalize = "off"; e.spellcheck = false; e.setAttribute("autocorrect", "off");
      label.append(e);
      f.append(label);
    }
    return f;
  });
  list.replaceChildren(...asked);
}
const answers = () => asked.map(f => {
  if (typed(f)) return typed(f).value.trim() || null;
  const on = f.querySelector(":checked");
  return on ? Number(on.value) : null;
});
const fill = given => given?.forEach((a, i) => {
  if (a === null || a === undefined || !asked[i]) return;
  if (typed(asked[i])) typed(asked[i]).value = a;
  else { const d = dot(asked[i], a); if (d) d.checked = true; }
});


/* ---------- opening ---------- */
/* While the quiz is closed, the page asks again every 10 seconds for 10 minutes, so the questions appear when the teacher opens it. */
let tries = 0, turn = 0;
async function open(kept) {
  const mine = ++turn;                                       // a new number makes the wait for the old one stop
  number = student.value.replace(/\s/g, "");
  if (!/^\d{5}$/.test(number)) return tell(T.number, student);
  if (!window.Results) return tell(T.errors.off);
  button.disabled = true;
  if (!news.textContent) inform(T.loading);
  let r;
  try { r = await Results.open({ quiz, student: number, lang }); } catch { r = { ok: false, error: "network" }; }
  if (mine !== turn) return;
  button.disabled = false;
  if (r.ok) { inform(""); draw(r.questions, kept?.orders); fill(kept?.answers); return begin(r.until); }
  if (r.error === "done" && r.questions && r.right) { inform(""); draw(r.questions); fill(r.given); return show(r, r.given, false); }
  if (r.error === "number" || r.error === "done") { inform(""); return tell(T.errors[r.error], student); }
  button.hidden = ++tries < 60;
  if (!button.hidden) return inform(r.error === "closed" ? T.stopped : T.lost);
  inform(r.error === "closed" ? T.closed : T.lost);
  setTimeout(() => mine === turn && open(kept), 10000);
}
student.addEventListener("input", () => { turn++; tries = 0; button.hidden = button.disabled = false; inform(""); });

function begin(until) {
  const line = make("p", "", tidy([T.mine(number), until ? T.until(new Date(until)) : ""].join(" "))), change = make("button", "", T.change);
  change.type = "button";
  change.addEventListener("click", () => location.reload());
  line.append(change);
  who.replaceChildren(line);
  button.hidden = false; button.textContent = T.send;
}


/* ---------- sending ---------- */
let sure = false;
async function send() {
  const sent = answers(), blank = sent.flatMap((a, i) => a === null ? [i + 1] : []);
  if (blank.length && !sure) { sure = true; return tell(T.blank(blank)); }
  button.disabled = true; button.textContent = T.sending; say.textContent = "";
  let r;
  try {
    r = await Promise.race([Results.send({ quiz, student: number, answers: sent, lang }), new Promise((_, no) => setTimeout(no, 60000))]);
  } catch { r = { ok: false, error: "network" }; }
  button.disabled = false; button.textContent = T.send;
  if (r.ok) return show(r, sent, true);
  tell(T.errors[r.error] || T.errors.network);
}

function show(r, sent, first) {
  over = true;
  form.classList.add("over");
  for (const e of form.querySelectorAll("input")) e.disabled = true;
  who.remove(); button.parentNode.remove(); say.remove(); news.remove();
  if (r.right) asked.forEach((f, i) => {
    const note = make("div", "why"), key = r.answers?.[i], good = r.right[i];
    note.append(make("strong", good ? "good" : "bad", tidy(good ? T.right : (sent?.[i] ?? null) === null ? T.none : T.wrong)), " ");
    if (typed(f)) { if (!good && key != null) note.append(tidy(T.answer), make("strong", "", String(key)), ". "); }
    else {
      const mine = f.querySelector(":checked")?.closest("label"), best = dot(f, key)?.closest("label");
      best?.classList.add("key");
      if (mine && mine !== best) mine.append(make("i", "", T.yours));
      best?.append(make("i", "", mine === best ? `${T.yours}, ${T.key}` : T.key));
    }
    if (r.why?.[i]) note.append(...rich(r.why[i]));
    f.append(note);
  });
  const top = make("div", "score"), h = make("h2", "", tidy(r.right ? T.score(r.score, r.total) : T.arrived));
  h.tabIndex = -1;
  top.append(h, make("p", "", tidy(!r.right ? T.noscore(number) : first ? T.saved(number) : T.again(number))));
  form.prepend(top);
  h.focus({ preventScroll: true });
  scrollTo({ top: 0 });
}

form.addEventListener("submit", e => {
  e.preventDefault();
  if (button.disabled || button.hidden) return;
  if (asked.length) send(); else { tries = 0; open(); }
});
form.addEventListener("input", () => { say.textContent = ""; });

/* Enter starts the quiz from the number, but in an answer it would send everything by accident. */
form.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("fieldset input")) e.preventDefault(); });


/* ---------- the language switch ---------- */
/* It keeps the number and what is already filled in. This is read once and erased at once: school computers are shared. */
const KEEP = "quiz-switch";
document.querySelector(".lang").addEventListener("click", () => {
  if (!over && student.value) try { sessionStorage.setItem(KEEP, JSON.stringify({ quiz, student: student.value, answers: answers(), orders })); } catch {}
});
let kept = null;
try { kept = JSON.parse(sessionStorage.getItem(KEEP)); sessionStorage.removeItem(KEEP); } catch {}
if (kept?.quiz === quiz) addEventListener("load", () => { student.value = kept.student; if (/^\d{5}$/.test(kept.student)) open(kept); });
}
