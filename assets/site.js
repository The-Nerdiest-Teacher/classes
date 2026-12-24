/* ------------------------------------------------------------------
   Shared behaviour for every page: top bar, footer, previous/next
   links, the schedule, and the code boxes students can run.

   Lesson pages are ordinary HTML. In a lesson:
     <pre class="py">      shows Python with colour and a Copy button
     <pre class="py run">  becomes an editor with a Run button
     <pre class="py ide">  is a program to run in PyCharm
   Write &lt; for < inside a <pre>.
   ------------------------------------------------------------------ */
{
const EN = document.documentElement.lang === "en";     // French is the main language; English pages are in /en/
const SITE_NAME = EN ? "Computer Studies" : "Études informatiques";   // <- put your name or department here
// Every word the script itself puts on the page, in both languages.
const T = EN ? {
  schedule: "Schedule", assignments: "Assignments", reference: "Python reference", playground: "Playground", outline: "Course outline",
  teacher: "Teacher files", teacherFoot: "Teacher copy. Do not post online.", course: ", ICS3U Introduction to Computer Science",
  other: "Français", otherTitle: "Lire cette page en français",
  day: "Day", unit: "Unit", sep: ": ", pyDay: (a, b) => `Python day ${a} of ${b}`,
  finished: "I finished this day", back: "Back: ", next: "Next: ", work: "Work period", test: "Test", carry: "Carry on: Day ",
  days: (a, b) => `Days ${a} to ${b}`, doneOf: (a, b) => `Days finished: ${a} of ${b}`,
  copy: "Copy", copied: "Copied", select: "Select and press Ctrl+C", run: "Run", reset: "Reset", stop: "Stop", stopped: "Stopped.",
  code: "Python code", answer: "Type your answer and press Enter", enter: "Enter", ide: "Run this one in PyCharm",
  flood: "Stopped: the program printed too much. Is there a loop that never ends?",
  silent: "The program finished without printing anything.",
  preview: "Python cannot run inside this preview window. It runs on the real website. For now, copy the code into PyCharm.",
  failed: "Python could not be loaded. Check the internet connection, or copy the code into PyCharm.",
  starting: "Starting Python. The first run takes a few seconds.",
  save: "Save as a file", fileName: "File name", file: "File"
} : {
  schedule: "Horaire", assignments: "Travaux", reference: "Aide-mémoire Python", playground: "Bac à sable", outline: "Plan de cours",
  teacher: "Dossier enseignant", teacherFoot: "Copie du personnel enseignant. Ne pas publier en ligne.", course: ", ICS3U Introduction au génie informatique",
  other: "English", otherTitle: "Read this page in English",
  day: "Jour", unit: "Unité", sep: " : ", pyDay: (a, b) => `Jour Python ${a} de ${b}`,
  finished: "J'ai terminé ce jour", back: "Précédent : ", next: "Suivant : ", work: "Période de travail", test: "Test", carry: "Continuer : jour ",
  days: (a, b) => `Jours ${a} à ${b}`, doneOf: (a, b) => `Jours terminés : ${a} sur ${b}`,
  copy: "Copier", copied: "Copié", select: "Sélectionne, puis Ctrl+C", run: "Exécuter", reset: "Réinitialiser", stop: "Arrêter", stopped: "Arrêté.",
  code: "Code Python", answer: "Tape ta réponse et appuie sur Entrée", enter: "Entrée", ide: "À exécuter dans PyCharm",
  flood: "Arrêté : le programme a affiché trop de texte. Y a-t-il une boucle qui ne finit jamais?",
  silent: "Le programme s'est terminé sans rien afficher.",
  preview: "Python ne peut pas s'exécuter dans cette fenêtre d'aperçu. Il fonctionne sur le vrai site Web. Pour l'instant, copie le code dans PyCharm.",
  failed: "Python n'a pas pu être chargé. Vérifie la connexion Internet, ou copie le code dans PyCharm.",
  starting: "Démarrage de Python. La première exécution prend quelques secondes.",
  save: "Enregistrer le fichier", fileName: "Nom du fichier", file: "Fichier"
};
// Python for the browser. The site's own copy (assets/pyodide) is tried first, then this address.
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.body.dataset.root || "";          // path back to the top folder of this language
const base = document.body.dataset.base ?? root;        // path back to the folder that holds "assets"
const pad = n => String(n).padStart(2, "0");
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} }
};
const make = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};

/* ---------- top bar and footer ---------- */
const course = typeof COURSE === "undefined" ? null : COURSE;
const inCourse = root === "../", teacher = "teacher" in document.body.dataset;
const bar = make("nav", "top");
const links = inCourse
  ? [["index.html", T.schedule], ["assignments.html", T.assignments], ["reference.html", T.reference],
     ["playground.html", T.playground], ["outline.html", T.outline]]
  : teacher ? [] : [["ics3u/index.html", "ICS3U"]];
const here = location.pathname.split("/").pop() || "index.html";
bar.innerHTML = `<div class="wrap"><a class="home" href="${root}index.html"></a><span class="links">` +
  links.map(([h, t]) => `<a href="${h}"${h === here && inCourse ? ' aria-current="page"' : ""}>${t}</a>`).join("") +
  `</span><a class="lang" lang="${EN ? "fr" : "en"}"></a></div>`;
$(".home", bar).textContent = teacher ? T.teacher : SITE_NAME;
document.body.prepend(bar);

/* The language switch opens the same page in the other language, at the same heading. */
const heads = () => $$("article h2, #units h2");
const swap = $(".lang", bar), path = (inCourse ? "ics3u/" : "") + here;
swap.textContent = T.other; swap.title = T.otherTitle;
swap.href = EN ? base + path : root + "en/" + path;
const keepPlace = e => {
  const at = heads().filter(h => h.getBoundingClientRect().top < 140).length;
  if (at) e.currentTarget.href = swap.href.split("#")[0] + "#h" + at;
};
swap.onclick = keepPlace;
if (heads().length > 2) {            // on long pages the switch also floats in the corner, so it is always in reach
  const corner = swap.cloneNode(true);
  corner.className = "lang corner"; corner.onclick = keepPlace;
  document.body.append(corner);
}
const spot = /^#h(\d+)$/.exec(location.hash);
if (spot) addEventListener("load", () => { const h = heads()[spot[1] - 1]; if (h) h.scrollIntoView(); });
const foot = make("footer");
foot.innerHTML = `<div class="wrap"><p></p></div>`;
$("p", foot).textContent = teacher ? T.teacherFoot : SITE_NAME + (inCourse ? T.course : "");
document.body.append(foot);

/* ---------- lesson pages ---------- */
const n = Number(document.body.dataset.day);
if (course && n) {
  const day = course.days[n - 1], unit = course.units.find(u => n >= u.from && n <= u.to);
  $("#crumb").textContent = `${T.day} ${n} · ${T.unit} ${unit.n}${T.sep}${unit.title}` +
    (day.code ? " · " + T.pyDay(day.code, course.codeDays) : "");
  store.set("ics3u-last", String(n));          // lets the schedule offer "Carry on" next time
  const pager = make("nav", "pager");
  const link = (k, text) => {
    if (!course.days[k - 1]) return make("span");
    const a = make("a", "btn", text + course.days[k - 1].title);
    a.href = `day-${pad(k)}.html`;
    return a;
  };
  const done = make("label", "done"), box = make("input");
  box.type = "checkbox"; box.id = "done"; box.checked = !!store.get("ics3u-done-" + n);
  box.onchange = () => store.set("ics3u-done-" + n, box.checked ? "1" : null);
  done.append(box, T.finished);
  pager.append(done, link(n - 1, T.back), link(n + 1, T.next));
  $("article").append(pager);
}

/* ---------- course home page ----------
   One round picture for each unit at the top, then one card for each unit.
   A unit's picture is the file assets/img/art-<theme>.svg, where <theme>
   is the unit's "theme" word in course.en.js and course.fr.js.          */
if (course && $("#units")) {
  const last = Number(store.get("ics3u-last")) || 0;      // the lesson this student opened most recently
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const art = (u, size) => `<img src="${base}assets/img/art-${u.theme}.svg" alt="" width="${size}" height="${size}">`;
  $("#worlds").innerHTML = course.units.map(u =>
    `<a href="#unit-${u.n}" data-world="${u.theme}" title="${T.unit} ${u.n}${T.sep}${u.title}">${art(u, 108)}<b>${T.unit} ${u.n}</b><span>${u.world}</span></a>`).join("");
  $("#units").innerHTML = course.units.map(u => {
    const all = range(u.from, u.to), done = all.filter(k => store.get("ics3u-done-" + k)).length;
    return `<section class="unit" id="unit-${u.n}" data-world="${u.theme}">
      <header class="unit-head"><div>
        <p class="kicker">${T.unit} ${u.n} · ${u.world}</p>
        <h2>${u.title}</h2>
        <p class="tag">${u.tag}</p>
        <p class="range">${T.days(u.from, u.to)}</p>
      </div>${art(u, 200)}</header>
      <div class="unit-body"><p class="about">${u.about}</p>${
        done ? `<p class="progress" style="--done:${done / all.length}">${T.doneOf(done, all.length)}</p>` : ""}<ol class="days">${
        all.map(k => {
          const d = course.days[k - 1];
          const note = { work: T.work, test: T.test }[d.type] || "";
          const state = (store.get("ics3u-done-" + k) ? " finished" : "") + (k === last ? " here" : "");
          return `<li class="${d.type}${state}"><a href="day-${pad(k)}.html"><span class="d">${k}</span><span class="t">${d.title}</span><span class="m">${note}</span></a></li>`;
        }).join("")}</ol></div></section>`;
  }).join("");
  if (last) {
    const a = make("a", "btn", `${T.carry}${last}, ${course.days[last - 1].title}`);
    a.href = `day-${pad(last)}.html`;
    $("#today").append(a);
  }
}

/* ---------- Python colouring ---------- */
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const TOKEN = /(#.*)|([rfbRFB]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|\b(False|None|True|and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with)\b|\b(\d[\d_.]*)\b|\b([A-Za-z_]\w*)(?=\()/g;
function colour(code) {
  let out = "", last = 0;
  for (const m of code.matchAll(TOKEN)) {
    const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "n" : "f";
    out += esc(code.slice(last, m.index)) + `<span class="${cls}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(code.slice(last));
}
function copyButton(getText) {
  const b = make("button", "", T.copy);
  b.type = "button";
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(getText()); b.textContent = T.copied; }
    catch { b.textContent = T.select; }
    setTimeout(() => b.textContent = T.copy, 1600);
  };
  return b;
}

/* ---------- running Python in the page ---------- */
/* Python runs in a background worker, so an endless loop can be stopped
   without freezing the page. */
const LOCAL = new URL(base + "assets/pyodide/", location.href).href;
// A page opened straight from a folder cannot read its own files from a worker, so it goes online.
const SOURCES = location.protocol === "file:" ? [PYODIDE] : [LOCAL, PYODIDE];
const WORKER = `
const SOURCES = ${JSON.stringify(SOURCES)};
async function load() {
  let problem;
  for (const from of SOURCES) {
    try {
      const { loadPyodide } = await import(from + "pyodide.mjs");
      return await loadPyodide({ indexURL: from });
    } catch (e) { problem = e; }
  }
  throw problem;
}
// Printed text is sent to the page in batches, so that a busy loop cannot flood it.
let kind = "out", batch = "", sent = 0, last = 0;
const flush = () => { if (batch) self.postMessage({ type: kind, text: batch }); batch = ""; last = Date.now(); };
const post = type => { flush(); self.postMessage({ type }); };
const out = (type, bytes) => {
  if (type !== kind) { flush(); kind = type; }
  const text = dec.decode(bytes);
  sent += text.length;
  if (sent < 100000) batch += text;
  else if (sent - text.length < 100000) post("flood");
  if (Date.now() - last > 60) flush();
  return bytes.length;
};
const dec = new TextDecoder();
self.flushOutput = flush;
let answer;
const ready = load().then(py => {
  py.setStdout({ write: b => out("out", b) });
  py.setStderr({ write: b => out("err", b) });
  self.ask = () => new Promise(r => { answer = r; post("ask"); });
  py.runPython(\`
import sys, os, builtins, traceback, random, tempfile, time, js
from pyodide.ffi import run_sync, can_run_sync

class _NeedInput(BaseException):
    pass

_sleep = time.sleep
def _show_then_sleep(seconds):
    sys.stdout.flush()
    js.flushOutput()
    _sleep(seconds)
time.sleep = _show_then_sleep

async def _run(code, inputs, seed, files):
    waiting = list(inputs)
    live = can_run_sync()
    def ask(prompt=""):
        print(prompt, end="", flush=True)
        if waiting:
            text = waiting.pop(0)
            print(text)
            return text
        if live:
            return run_sync(js.ask())
        raise _NeedInput
    builtins.input = ask
    os.chdir(tempfile.mkdtemp())
    sys.path[0:0] = [os.getcwd()]
    for name, text in files.to_py().items():      # the other files on the page: modules to import, data to read
        if os.path.dirname(name):
            os.makedirs(os.path.dirname(name), exist_ok=True)
        with open(name, "w", encoding="utf-8") as f:
            f.write(text)
        sys.modules.pop(os.path.splitext(os.path.basename(name))[0], None)
    with open("main.py", "w", encoding="utf-8") as f:
        f.write(code)
    if not live:
        random.seed(seed)
    try:
        exec(compile(code, "main.py", "exec"), {"__name__": "__main__"})
    except _NeedInput:
        sys.stdout.flush()
        return "ask"
    except SystemExit:
        pass
    except BaseException as e:
        sys.stdout.flush()
        tb = e.__traceback__.tb_next
        print("".join(traceback.format_exception(type(e), e, tb)), end="", file=sys.stderr)
    finally:
        sys.path.pop(0)
    sys.stdout.flush()
    sys.stderr.flush()
    return "done"
\`);
  return py;
});
ready.then(() => post("ready"), e => { self.postMessage({ type: "fail", why: String(e) }); });
self.onmessage = async ({ data }) => {
  if (data.answer !== undefined) return answer(data.answer);
  const py = await ready;
  sent = 0;
  const result = await py.globals.get("_run")(data.code, data.inputs, data.seed, data.files);
  post(result === "ask" ? "replay" : "done");
};`;

let worker = null, active = null;
// Every file shown on the page (a module such as shire.py, or a data file) goes to Python with the program.
const pageFiles = () => Object.fromEntries([
  ...$$("pre.file[data-name]").map(f => [f.dataset.name, f.textContent]),
  ...$$(".filebox").map(f => [$("input", f).value.trim(), $("textarea", f).value])
].filter(([name]) => /^[\w./-]+$/.test(name)));
const download = (name, text) => {
  const a = make("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" })); a.download = name;
  document.body.append(a); a.click(); a.remove();
};
function boot() {
  // A page opened straight from a folder may not start a worker from a blob: address, but may from a data: one.
  const url = location.protocol === "file:" ? "data:text/javascript," + encodeURIComponent(WORKER)
    : URL.createObjectURL(new Blob([WORKER], { type: "text/javascript" }));
  worker = new Worker(url, { type: "module" });
  worker.onmessage = e => active && active.hear(e.data);
  worker.onerror = () => active && active.hear({ type: "fail" });
}
function halt() { if (worker) worker.terminate(); worker = null; }

function runner(pre, i) {
  const original = pre.textContent.replace(/\n$/, ""), key = `code:${EN ? "en:" : ""}${here}:${i}`;
  const box = make("div", "runner"), head = make("div", "codebar"), edit = make("div", "edit");
  const back = make("pre"), area = make("textarea"), con = make("div", "console");
  const go = make("button", "go", T.run), reset = make("button", "", T.reset);
  go.type = reset.type = "button";
  area.id = "code-" + i; area.spellcheck = false; area.autocapitalize = "off"; area.setAttribute("aria-label", T.code);
  area.setAttribute("autocomplete", "off"); area.setAttribute("autocorrect", "off");
  con.setAttribute("role", "log"); con.setAttribute("aria-live", "polite"); con.hidden = true;
  area.value = store.get(key) ?? original;
  const paint = () => { back.innerHTML = colour(area.value) + "\n"; };
  const save = () => { paint(); store.set(key, area.value === original ? null : area.value); };
  area.oninput = e => {
    // Phone keyboards swap straight quotes for curly ones, which Python cannot read.
    if (e.data && /[\u2018\u2019\u201C\u201D]/.test(e.data)) {
      const at = area.selectionStart;
      area.value = area.value.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
      area.setSelectionRange(at, at);
    }
    save();
  };
  area.onkeydown = e => {
    const { selectionStart: a, selectionEnd: b, value: v } = area;
    const line = v.lastIndexOf("\n", a - 1) + 1;
    const type = t => { e.preventDefault(); area.setRangeText(t, a, b, "end"); save(); };
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); go.click(); }
    else if (e.key === "Tab" && !e.shiftKey) type("    ");
    else if (e.key === "Tab" && v.slice(line).startsWith("    ")) { e.preventDefault(); area.setRangeText("", line, line + 4, "preserve"); save(); }
    else if (e.key === "Enter") { const l = v.slice(line, a); type("\n" + l.match(/^ */)[0] + (/:\s*$/.test(l) ? "    " : "")); }
    else if (e.key === "Backspace" && a === b && a > line && !v.slice(line, a).trim() && (a - line) % 4 === 0) {
      e.preventDefault(); area.setRangeText("", a - 4, a, "end"); save();
    }
  };
  reset.onclick = () => { area.value = original; save(); con.hidden = true; con.textContent = ""; };

  let inputs, seed, code;
  const say = (text, cls) => {
    const at = con.scrollHeight - con.scrollTop - con.clientHeight < 40;
    const last = con.lastChild;
    if (last && last.className === (cls || "") && last.nodeName === "SPAN") last.append(text);
    else con.append(make("span", cls || "", text));
    if (at) con.scrollTop = con.scrollHeight;
  };
  const finish = () => { active = null; go.textContent = T.run; };
  const stop = why => { halt(); say("\n" + why, "sys"); $$("input, button", con).forEach(x => x.remove()); finish(); };
  const ask = () => {
    const f = make("input"); f.type = "text"; f.id = `answer-${i}`; f.setAttribute("aria-label", T.answer);
    f.autocomplete = "off"; f.autocapitalize = "off"; f.setAttribute("autocorrect", "off"); f.enterKeyHint = "send";
    const ok = make("button", "enter", T.enter); ok.type = "button";     // for phones, where the Enter key is easy to miss
    con.append(f, ok); f.focus({ preventScroll: true }); con.scrollTop = con.scrollHeight;
    const answer = () => {
      const t = f.value; f.remove(); ok.remove(); inputs.push(t);
      if (mode === "live") { say(t + "\n", "typed"); worker.postMessage({ answer: t }); }
      else { con.textContent = ""; send(); }     // browsers without live input: run again with the answers so far
    };
    ok.onclick = answer;
    f.onkeydown = e => { if (e.key === "Enter") { e.stopPropagation(); e.preventDefault(); answer(); } };
  };
  let mode = "live";
  const send = () => worker.postMessage({ code, inputs, seed, files: pageFiles() });
  const hear = m => {
    if (m.type === "ready") { $$(".sys", con).forEach(x => x.remove()); }
    else if (m.type === "out" || m.type === "err") {
      say(m.text, m.type === "err" ? "err" : "");
    }
    else if (m.type === "flood") stop(T.flood);
    else if (m.type === "ask") { mode = "live"; ask(); }
    else if (m.type === "replay") { mode = "replay"; ask(); }
    else if (m.type === "done") { if (!con.textContent) say(T.silent, "sys"); finish(); }
    else if (m.type === "fail") stop(self !== top ? T.preview : T.failed);
  };
  go.onclick = () => {
    if (active && active.hear === hear) return stop(T.stopped);
    if (active) active.stop(T.stopped);
    con.hidden = false; con.textContent = ""; inputs = []; seed = Math.floor(Math.random() * 1e9); code = area.value;
    active = { hear, stop }; go.textContent = T.stop;
    if (!worker) { boot(); say(T.starting, "sys"); }
    send();
  };
  head.append(make("span", "", pre.dataset.name || "Python"), reset, copyButton(() => area.value));
  if (pre.dataset.save) {
    const keep = make("button", "", T.save); keep.type = "button";
    keep.onclick = () => download(pre.dataset.save + ".py", area.value + "\n");
    head.append(keep);
  }
  head.append(go);
  edit.append(back, area); box.append(head, edit, con); paint();
  pre.replaceWith(box);
}

/* A file the student writes beside the program, such as a module of their own. */
function fileBox(pre, i) {
  const original = pre.textContent.replace(/\n$/, ""), key = `file:${EN ? "en:" : ""}${here}:${i}`;
  const box = make("div", "runner filebox"), head = make("div", "codebar"), edit = make("div", "edit");
  const back = make("pre"), area = make("textarea"), name = make("input"), reset = make("button", "", T.reset);
  name.type = "text"; name.value = store.get(key + ":name") || pre.dataset.name; name.setAttribute("aria-label", T.fileName);
  name.spellcheck = false; name.autocapitalize = "off"; name.oninput = () => store.set(key + ":name", name.value);
  area.spellcheck = false; area.autocapitalize = "off"; area.setAttribute("autocorrect", "off"); area.setAttribute("aria-label", T.file);
  area.value = store.get(key) ?? original;
  const paint = () => { back.innerHTML = colour(area.value) + "\n"; store.set(key, area.value === original ? null : area.value); };
  area.oninput = paint; reset.type = "button";
  area.onkeydown = e => { if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); area.setRangeText("    ", area.selectionStart, area.selectionEnd, "end"); paint(); } };
  reset.onclick = () => { area.value = original; name.value = pre.dataset.name; store.set(key + ":name", null); paint(); };
  head.append(name, reset, copyButton(() => area.value));
  edit.append(back, area); box.append(head, edit); paint();
  pre.replaceWith(box);
}
$$("pre.file.own").forEach(fileBox);
$$("pre.file[data-name]").forEach(pre => {
  const head = make("div", "codebar");
  head.append(make("span", "", pre.dataset.name), copyButton(() => pre.textContent));
  pre.before(head);
});

$$("pre.py").forEach((pre, i) => {
  if (pre.classList.contains("run")) return runner(pre, i);
  const text = pre.textContent.replace(/\n$/, "");
  const head = make("div", "codebar");
  head.append(make("span", "", pre.dataset.name || (pre.classList.contains("ide") ? T.ide : "Python")), copyButton(() => text));
  pre.before(head);
  pre.innerHTML = colour(text);
});
}
