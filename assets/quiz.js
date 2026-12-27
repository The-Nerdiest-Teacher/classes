/* The entry ticket. The page itself holds no questions, because quizzes are for class only: once a student has typed a number,
   Results.open (results.js) brings the questions, but only while the teacher has the quiz open for that class. Results.send then
   sends the answers. The marks, the right answers, the reasons and what to reread come only when the ticket has closed for the class
   (Results.look), so that nobody can pass the answers to a student who is still writing. */
{
const form = document.querySelector(".entry");
const fr = document.documentElement.lang === "fr";
const hour = d => fr ? `${d.getHours()}\u00a0h\u00a0${String(d.getMinutes()).padStart(2, "0")}` : d.toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit" }).replace(/\.$/, "");
const T = fr ? {
  number: "Ton numéro d'élève a 5 chiffres. Vérifie-le, puis essaie de nouveau.",
  loading: "Un instant…", mine: n => `Numéro ${n}.`, change: "Changer de numéro",
  until: d => `Ce billet se ferme à ${hour(d)}.`,
  closed: "Ce billet d'entrée se fait en classe, et il est fermé en ce moment. Laisse cette page ouverte : les questions apparaîtront quand ton enseignant l'ouvrira.",
  lost: "La connexion ne fonctionne pas. Vérifie le Wi-Fi : la page essaie de nouveau toute seule.",
  stopped: "Ce billet d'entrée est encore fermé. Appuie sur Commencer quand ton enseignant l'ouvrira.",
  typed: "Ta réponse",
  choose: "Choisis…", line: "Choisis les lignes dans le bon ordre. Pour en retirer une, choisis-la encore.", mineis: "Ton ordre", bank: "Les lignes à placer",
  blank: n => (n.length > 1 ? `Les questions ${n.slice(0, -1).join(", ")} et ${n.at(-1)} ne sont pas terminées. Termine-les` : `La question ${n[0]} n'est pas terminée. Termine-la`) + ", ou appuie encore sur le bouton pour envoyer quand même.",
  sending: "Envoi en cours…", send: "Envoyer mes réponses",
  arrived: "Tes réponses sont arrivées", mineHas: n => `Elles sont enregistrées pour le numéro ${n}.`, already: n => `Le numéro ${n} a déjà remis ce billet d'entrée. Si ce n'est pas le tien, change de numéro.`,
  later: d => `Ton résultat et tes corrections apparaîtront ici à la fermeture du billet, à ${hour(d)}. Tu peux laisser cette page ouverte.`,
  soon: "Le billet est fermé. Tes corrections arrivent dans un instant.", notYet: "Tes corrections ne sont pas encore prêtes. Reviens plus tard : elles seront ici et dans « Mes notes ».",
  score: (s, t) => `Ton résultat : ${s} sur ${t}`, allGood: n => `Numéro ${n}. Tout est bon.`, fix: (n, l) => `Numéro ${n}. À revoir : ${l.length > 1 ? `les questions ${l.slice(0, -1).join(", ")} et ${l.at(-1)}` : `la question ${l[0]}`}. Tu trouveras pourquoi et quoi relire sous ${l.length > 1 ? "chacune" : "la question"}.`,
  reread: "À relire : ", fromDay: d => `jour ${d}, `,
  right: "Bonne réponse.", wrong: "Ce n'est pas la bonne réponse.", none: "Pas de réponse.", answer: "La bonne réponse : ", yours: "ta réponse", key: "bonne réponse",
  partly: p => `En partie : ${p} point.`, spelt: "On écrit : ", expected: "Le bon ordre :",
  errors: {
    number: "Ce numéro n'est pas dans la liste du cours. Vérifie les 5 chiffres, puis essaie de nouveau.",
    closed: "Ce billet d'entrée vient de fermer, et tes réponses ne sont pas parties. Parles-en à ton enseignant.",
    network: "La connexion n'a pas fonctionné. Tes réponses sont encore ici : vérifie le Wi-Fi, puis envoie de nouveau.",
    off: "Les billets d'entrée ne sont pas encore en service."
  }
} : {
  number: "Your student number has 5 digits. Check it, then try again.",
  loading: "One moment…", mine: n => `Number ${n}.`, change: "Change the number",
  until: d => `This ticket closes at ${hour(d)}.`,
  closed: "This entry ticket is done in class, and it is closed right now. Leave this page open: the questions will appear when your teacher opens it.",
  lost: "The connection is not working. Check the Wi-Fi: the page tries again by itself.",
  stopped: "This entry ticket is still closed. Press Start when your teacher opens it.",
  typed: "Your answer",
  choose: "Choose…", line: "Choose the lines in the right order. To take one out, choose it again.", mineis: "Your order", bank: "Lines to place",
  blank: n => (n.length > 1 ? `Questions ${n.slice(0, -1).join(", ")} and ${n.at(-1)} are not finished. Finish them` : `Question ${n[0]} is not finished. Finish it`) + ", or press the button again to send anyway.",
  sending: "Sending…", send: "Send my answers",
  arrived: "Your answers have arrived", mineHas: n => `They are saved for number ${n}.`, already: n => `Number ${n} has already handed in this entry ticket. If it is not yours, change the number.`,
  later: d => `Your result and your corrections will appear here when the ticket closes, at ${hour(d)}. You can leave this page open.`,
  soon: "The ticket has closed. Your corrections will be here in a moment.", notYet: "Your corrections are not ready yet. Come back later: they will be here and in \u201cMy marks\u201d.",
  score: (s, t) => `Your result: ${s} out of ${t}`, allGood: n => `Number ${n}. Everything is right.`, fix: (n, l) => `Number ${n}. To go over: ${l.length > 1 ? `questions ${l.slice(0, -1).join(", ")} and ${l.at(-1)}` : `question ${l[0]}`}. You will find why and what to reread under ${l.length > 1 ? "each one" : "it"}.`,
  reread: "Reread: ", fromDay: d => `Day ${d}, `,
  right: "Right.", wrong: "That is not the right answer.", none: "No answer.", answer: "The right answer: ", yours: "your answer", key: "right answer",
  partly: p => `Partly right: ${p} of a mark.`, spelt: "The spelling: ", expected: "The right order:",
  errors: {
    number: "This number is not on the course list. Check the 5 digits, then try again.",
    closed: "This entry ticket has just closed, and your answers were not sent. Talk to your teacher.",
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
const shuffled = n => {
  const o = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  return o;
};
const bare = t => tidy(t.replaceAll("`", "").replaceAll("⏎", " / "));      // a menu cannot show code
const num = n => n.toLocaleString(fr ? "fr-CA" : "en-CA", { maximumFractionDigits: 2 });

/* Each kind of question: its choices (shuffled, so that two neighbours do not see the same order), how it is drawn, read, filled in again, and marked.
   Lines to put in order are shown as the key gives them, because the key never gives them in the right order.
   What is sent is always the place in the answer key: 2, [0, 2] or [2, 0, null, 1]. A typed answer is sent as it is, and a blank is null. */
const KINDS = {
  choice: {
    of: q => q.options,
    draw(f, q, order, name, type = "radio") {
      const pick = make("div", "pick");
      for (const k of order) {
        const label = make("label"), box = make("input"), words = make("span");
        box.type = type; box.name = name; box.value = k;
        words.append(...rich(q.options[k]));
        label.append(box, " ", words);
        pick.append(label);
      }
      f.append(pick);
    },
    read: f => { const on = f.querySelector(":checked"); return on ? Number(on.value) : null; },
    fill(f, a) { for (const k of [a].flat()) { const box = f.querySelector(`[value="${k}"]`); if (box) box.checked = true; } },
    mark(f, q, key) {
      for (const box of f.querySelectorAll("input")) {
        const best = [key].flat().includes(Number(box.value)), label = box.closest("label");
        if (best) label.classList.add("key");
        if (best || box.checked) label.append(make("i", "", [box.checked && T.yours, best && T.key].filter(Boolean).join(", ")));
      }
    }
  },
  text: {
    draw(f, q, order, name) {
      const label = make("label", "typed", T.typed + " "), e = make("input");
      e.name = name; e.maxLength = 40; e.autocapitalize = "off"; e.autocomplete = "off"; e.spellcheck = false; e.setAttribute("autocorrect", "off");
      label.append(e);
      f.append(label);
    },
    read: f => f.querySelector("input").value.trim() || null,
    fill: (f, a) => { f.querySelector("input").value = a; },
    mark(f, q, key, given, points, note) {
      if (key == null) return;
      key = String(key);
      if (!points) note.append(tidy(T.answer), make("strong", "", key), ". ");
      else if (/\p{L}{3}/u.test(key) && !String(given).toLowerCase().includes(key.toLowerCase())) note.append(tidy(T.spelt), make("strong", "", key), ". ");
    }
  },
  match: {
    of: q => q.right,
    draw(f, q, order, name) {
      const pairs = make("div", "pairs");
      q.left.forEach((text, i) => {
        const label = make("label"), words = make("span"), menu = make("select");
        menu.name = `${name}-${i + 1}`;
        words.append(...rich(text));
        menu.append(new Option(T.choose, ""), ...order.map(k => new Option(bare(q.right[k]), k)));
        label.append(words, " ", menu);
        pairs.append(label);
      });
      f.append(pairs);
    },
    read: f => some([...f.querySelectorAll("select")].map(m => m.value === "" ? null : Number(m.value))),
    fill: (f, a) => f.querySelectorAll("select").forEach((m, i) => { m.value = a[i] ?? ""; }),
    mark(f, q, key) {
      f.querySelectorAll("select").forEach((m, i) => {
        const k = m.value === "" ? null : Number(m.value), out = make("span", "goes"), say = (cls, word, k) => { const p = make("span", cls); if (word) p.append(make("i", "", tidy(word) + (fr ? "\u00a0: " : ": "))); p.append(...rich(q.right[k])); out.append(p); };
        if (k !== null) say(k === key[i] ? "same" : "other", k === key[i] ? "" : T.yours, k);
        if (k !== key[i]) say("same", T.key, key[i]);
        m.replaceWith(out);
      });
    }
  },
  order: {
    draw(f, q, order) {
      const mine = make("ol", "mine"), bank = make("ul", "bank"), seq = f.seq = Array(q.items.length).fill(null);
      mine.setAttribute("aria-label", T.mineis); bank.setAttribute("aria-label", T.bank);
      const line = (k, act) => { const b = make("button"); b.type = "button"; b.append(...rich(q.items[k])); b.addEventListener("click", act); return b; };
      f.show = () => {
        mine.replaceChildren(...seq.map((k, i) => {
          const li = make("li");
          if (k !== null) li.append(line(k, () => { seq[i] = null; f.show(); say.textContent = ""; bank.children[order.indexOf(k)].firstChild.focus(); }));
          return li;
        }));
        bank.replaceChildren(...order.map(k => {
          const li = make("li"), b = line(k, () => {
            seq[seq.indexOf(null)] = k; f.show(); say.textContent = "";
            (bank.querySelector("button:enabled") || mine.querySelector("li:last-child button")).focus();
          });
          b.disabled = seq.includes(k);
          li.append(b);
          return li;
        }));
      };
      f.append(make("p", "small", tidy(T.line)), mine, bank);
      f.show();
    },
    read: f => some([...f.seq]),
    fill(f, a) { f.seq.forEach((_, i) => { f.seq[i] = a[i] ?? null; }); f.show(); },
    mark(f, q, key, given, points) {
      f.querySelector(".small").remove(); f.querySelector(".bank").remove();
      if (given) f.querySelectorAll(".mine button").forEach(b => { const s = make("span"); s.append(...b.childNodes); b.replaceWith(s); }); else f.querySelector(".mine").remove();
      if (points === 1) return;
      const lines = key.map(k => q.items[k]), list = make("ol", "best");
      f.append(make("p", "small", tidy(T.expected)));
      if (lines.every(t => /^`[^`]*`$/.test(t))) return f.append(program(lines.map(t => t.slice(1, -1)).join("\n")));
      list.append(...lines.map(t => { const li = make("li"); li.append(...rich(t)); return li; }));
      f.append(list);
    }
  }
};
const some = list => list.some(k => k !== null) ? list : null;
KINDS.multi = {
  ...KINDS.choice,
  draw: (f, q, order, name) => KINDS.choice.draw(f, q, order, name, "checkbox"),
  read: f => { const on = [...f.querySelectorAll(":checked")].map(e => Number(e.value)).sort((a, b) => a - b); return on.length ? on : null; }
};

let sheet = [];
function draw(questions, order) {
  sheet = questions;
  orders = questions.map((q, i) => { const n = KINDS[q.type].of?.(q).length; return q.type === "order" ? [...q.items.keys()] : !n ? null : order?.[i]?.length === n ? order[i] : shuffled(n); });
  asked = questions.map((q, i) => {
    const f = make("fieldset"), legend = make("legend"), words = make("span"), name = "q" + (i + 1);
    const [text, code] = q.question.split(/\n```\n([\s\S]*?)\n```/);
    f.id = name; f.className = q.type;
    words.append(...rich(text));
    legend.append(make("b", "", String(i + 1)), " ", words);
    f.append(legend);
    if (code !== undefined) f.append(program(code));
    KINDS[q.type].draw(f, q, orders[i], name);
    return f;
  });
  list.replaceChildren(...asked);
}
const answers = () => asked.map((f, i) => KINDS[sheet[i].type].read(f));
const fill = given => given?.forEach((a, i) => { if (a !== null && a !== undefined && asked[i]) KINDS[sheet[i].type].fill(asked[i], a); });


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
  if (r.error === "done") { inform(""); return hold(r, false); }
  if (r.error === "number") { inform(""); return tell(T.errors[r.error], student); }
  button.hidden = ++tries < 60;
  if (!button.hidden) return inform(r.error === "closed" ? T.stopped : T.lost);
  inform(r.error === "closed" ? T.closed : T.lost);
  setTimeout(() => mine === turn && open(kept), 10000);
}
student.addEventListener("input", () => { turn++; tries = 0; button.hidden = button.disabled = false; inform(""); });

/* the number in use, instead of the box where it was typed */
function named(...text) {
  const line = make("p", "", tidy(text.filter(Boolean).join(" "))), change = make("button", "", T.change);
  change.type = "button";
  change.addEventListener("click", () => location.reload());
  line.append(change);
  who.replaceChildren(line);
}
function begin(until) {
  named(T.mine(number), until && T.until(new Date(until)));
  button.hidden = false; button.textContent = T.send;
}


/* ---------- sending ---------- */
let sure = false;
async function send() {
  const sent = answers(), blank = sent.flatMap((a, i) => a === null || (sheet[i].type !== "multi" && Array.isArray(a) && a.includes(null)) ? [i + 1] : []);
  if (blank.length && !sure) { sure = true; return tell(T.blank(blank)); }
  button.disabled = true; button.textContent = T.sending; say.textContent = "";
  let r;
  try {
    r = await Promise.race([Results.send({ quiz, student: number, answers: sent, lang }), new Promise((_, no) => setTimeout(no, 60000))]);
  } catch { r = { ok: false, error: "network" }; }
  button.disabled = false; button.textContent = T.send;
  if (r.ok || r.error === "done") return hold(r, r.ok);
  tell(T.errors[r.error] || T.errors.network);
}

/* ---------- after sending ---------- */
/* The questions leave the screen, and the page waits for the ticket to close: it asks when the time is up, and every 30 seconds in case the
   teacher closes it sooner or gives more time. Then the corrections take a moment to come, or longer when the gradebook is shut. */
const top = make("div", "score");
let late = 0;
function hold(r, first) {
  if (r.right) return show(r);
  if (!over) {
    over = true; asked = []; list.replaceChildren(); say.textContent = ""; button.hidden = true;
    const h = make("h2", "", tidy(T.arrived)); h.tabIndex = -1;
    top.append(h); form.prepend(top); named(first ? T.mineHas(number) : T.already(number)); h.focus({ preventScroll: true }); scrollTo({ top: 0 });
  }
  if (r.until) late = 0; else late++;
  if (late > 30) return inform(T.notYet);
  inform(r.until ? T.later(new Date(r.until)) : r.lost ? T.lost : T.soon);
  setTimeout(async () => hold(await Results.look({ quiz, student: number, lang }), first), r.until ? Math.min(30000, Math.max(1000, r.until - Date.now() + 1000)) : 10000);
}

function show(r) {
  const sent = r.given;
  draw(r.questions); fill(sent);
  over = true;
  form.classList.add("over");
  for (const e of form.querySelectorAll("input")) e.disabled = true;
  who.remove(); button.parentNode.remove(); say.remove(); news.remove();
  asked.forEach((f, i) => {
    const note = make("div", "why"), points = Number(r.points?.[i] ?? r.right[i]), given = sent?.[i] ?? null, good = points === 1;
    note.append(make("strong", good ? "good" : points ? "part" : "bad", tidy(good ? T.right : points ? T.partly(num(points)) : given === null ? T.none : T.wrong)), " ");
    KINDS[sheet[i].type].mark(f, sheet[i], r.answers?.[i], given, points, note);
    if (r.why?.[i]) note.append(...rich(r.why[i]));
    if (!good && r.see?.[i]) {
      const { day, id, title } = r.see[i], p = make("p", "", tidy(T.reread + (day === Number(quiz.split("-")[1]) ? "" : T.fromDay(day)))), a = make("a", "", tidy(title));
      a.href = `day-${String(day).padStart(2, "0")}.html#${id}`; a.target = "_blank"; p.append(a); note.append(p);           // a tab of its own: coming back here would ask for the number again
    }
    f.append(note);
  });
  const h = make("h2", "", tidy(T.score(num(r.score), r.total))), bad = r.points.flatMap((p, i) => p === 1 ? [] : [i + 1]);
  h.tabIndex = -1;
  top.replaceChildren(h, make("p", "", tidy(bad.length ? T.fix(number, bad) : T.allGood(number))));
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
form.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("fieldset input, fieldset select")) e.preventDefault(); });


/* ---------- the language switch ---------- */
/* It keeps the number and what is already filled in. This is read once and erased at once: school computers are shared. */
const KEEP = "quiz-switch";
document.querySelector(".lang").addEventListener("click", () => {
  if (student.value) try { sessionStorage.setItem(KEEP, JSON.stringify({ quiz, student: student.value, ...(over ? {} : { answers: answers(), orders }) })); } catch {}
});
let kept = null;
try { kept = JSON.parse(sessionStorage.getItem(KEEP)); sessionStorage.removeItem(KEEP); } catch {}
/* from "Mes notes" (notes.js): the corrections of the number that is open there */
if (kept?.quiz !== quiz && location.hash === "#corrections") try { const n = sessionStorage.getItem("notes-number") || localStorage.getItem("notes-number"); if (n) kept = { quiz, student: n }; } catch {}
if (kept?.quiz === quiz) addEventListener("load", () => { student.value = kept.student; if (/^\d{5}$/.test(kept.student)) open(kept); });
}
