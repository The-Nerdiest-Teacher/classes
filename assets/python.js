/* ------------------------------------------------------------------
   The code boxes. In a lesson:
     <pre class="py">      shows Python with colour, line numbers and Copy
     <pre class="py run">  becomes an editor with a Run button
     <pre class="py ide">  is a program to run in PyCharm
     <pre class="file" data-name="notes.txt">  is a file the programs can open
   Write &lt; for < inside a <pre>.
   ------------------------------------------------------------------ */
{
const EN = document.documentElement.lang === "en";
const T = EN ? {
  copy: "Copy", copied: "Copied", select: "Select and press Ctrl+C", run: "Run", reset: "Reset", stop: "Stop", stopped: "Stopped.",
  code: "Python code", answer: "Type your answer and press Enter", enter: "Enter", ide: "Run this one in PyCharm",
  flood: "Stopped: the program printed too much. Is there a loop that never ends?",
  silent: "The program finished without printing anything.",
  preview: "Python cannot run inside this preview window. It runs on the real website. For now, copy the code into PyCharm.",
  failed: "Python could not be loaded. Check the internet connection, or copy the code into PyCharm.",
  starting: "Starting Python. The first run takes a few seconds.",
  slow: "Python is still downloading (about 6 MB). On a slow network this can take a minute, but only the first time.",
  elsewhere: " does not work on this page. Copy the program into PyCharm to run it.",
  output: "What the program prints",
  keys: "In this box, Tab adds spaces. To leave it with the keyboard, press Esc, then Tab.",
  save: "Save as a file", fileName: "File name", file: "File"
} : {
  copy: "Copier", copied: "Copié", select: "Sélectionne, puis Ctrl+C", run: "Exécuter", reset: "Réinitialiser", stop: "Arrêter", stopped: "Arrêté.",
  code: "Code Python", answer: "Tape ta réponse et appuie sur Entrée", enter: "Entrée", ide: "À exécuter dans PyCharm",
  flood: "Arrêté : le programme a affiché trop de texte. Y a-t-il une boucle qui ne finit jamais?",
  silent: "Le programme s'est terminé sans rien afficher.",
  preview: "Python ne peut pas s'exécuter dans cette fenêtre d'aperçu. Il fonctionne sur le vrai site Web. Pour l'instant, copie le code dans PyCharm.",
  failed: "Python n'a pas pu être chargé. Vérifie la connexion Internet, ou copie le code dans PyCharm.",
  starting: "Démarrage de Python. La première exécution prend quelques secondes.",
  slow: "Python est encore en train de se télécharger (environ 6 Mo). Sur un réseau lent, cela peut prendre une minute, mais seulement la première fois.",
  elsewhere: " ne fonctionne pas dans cette page. Copie le programme dans PyCharm pour l'exécuter.",
  output: "Ce que le programme affiche",
  keys: "Dans cette boîte, Tab ajoute des espaces. Pour en sortir avec le clavier, appuie sur Échap, puis sur Tab.",
  save: "Enregistrer le fichier", fileName: "Nom du fichier", file: "Fichier"
};
// Python for the browser. The site's own copy (assets/pyodide) is tried first, then this address.
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const base = document.body.dataset.base;                // path to the folder that holds "assets"
const here = location.pathname.split("/").pop() || "index.html";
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

/* ---------- colour and line numbers ---------- */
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
const count = text => text.split("\n").map((_, i) => i + 1).join("\n");
function listing(text) {                                // code with its line numbers
  const code = make("div", "code"), nums = make("pre", "nums", count(text)), body = make("div", "text"), pre = make("pre");
  nums.setAttribute("aria-hidden", "true");
  pre.innerHTML = colour(text) + "\n";
  body.append(pre); code.append(nums, body);
  return code;
}
function editor(area) {                                 // the same, with a see-through text box on top to type in
  const code = listing(""), nums = $(".nums", code), pre = $(".text pre", code);
  pre.after(area);
  return { code, paint() { pre.innerHTML = colour(area.value) + "\n"; nums.textContent = count(area.value); } };
}
function copyButton(getText) {
  const b = make("button", "", T.copy);
  b.type = "button"; b.setAttribute("aria-live", "polite");
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(getText()); b.textContent = T.copied; }
    catch { b.textContent = T.select; }
    setTimeout(() => b.textContent = T.copy, 1600);
  };
  return b;
}

/* ---------- running Python in the page ---------- */
/* Python runs in a background worker, so an endless loop can be stopped
   without freezing the page.

   Stopping: a busy worker cannot receive messages, so each run gets a flag, which is
   the address of a tiny blob. Python looks at it three times a second. The Stop button
   withdraws the address, and the program ends as if Ctrl+C had been pressed. Python
   stays loaded, so the next run starts at once. (Ending the worker instead is the
   second choice: Safari can leave it running, and then Python never starts again.) */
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
let kind = "out", batch = "", sent = 0, last = 0, id = 0;
const flush = () => { if (batch) self.postMessage({ type: kind, text: batch, id }); batch = ""; last = Date.now(); };
const post = type => { flush(); self.postMessage({ type, id }); };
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
let answer, flag, looked = 0, stopped = 0, nap = false;
const there = url => {
  try { const x = new XMLHttpRequest(); x.open("GET", url, false); x.send(); return true; } catch { return false; }
};
const canLook = there(URL.createObjectURL(new Blob(["go"])));
// Python reads this in the place of its interrupt buffer. 2 is the number of Ctrl+C.
const signal = {
  get 0() {
    if (nap || Date.now() - looked < 300) return 0;
    looked = Date.now(); flush();
    return flag && !there(flag) ? 2 : 0;
  },
  set 0(_) {}
};
self.halted = () => id <= stopped || !!flag && !there(flag);
self.napping = on => { nap = on; looked = Date.now(); };
const ready = load().then(py => {
  py.setStdout({ write: b => out("out", b) });
  py.setStderr({ write: b => out("err", b) });
  py.setInterruptBuffer(signal);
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
    if not isinstance(seconds, (int, float)) or seconds <= 0.1:
        return _sleep(seconds)
    end = time.monotonic() + seconds
    js.napping(True)
    try:
        while seconds > 0:                        # in short naps, so that Stop works during a long pause
            _sleep(min(seconds, 0.1))
            if js.halted():
                raise KeyboardInterrupt
            seconds = end - time.monotonic()
    finally:
        js.napping(False)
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
            text = run_sync(js.ask())
            if text is None:
                raise KeyboardInterrupt
            return text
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
    except (SystemExit, KeyboardInterrupt):
        pass
    except BaseException as e:
        sys.stdout.flush()
        tb = step = e.__traceback__.tb_next
        while step and step.tb_next:              # show only the student's own lines, not the ones in this file
            if step.tb_next.tb_frame.f_code.co_filename == _run.__code__.co_filename:
                step.tb_next = None
            step = step.tb_next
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
async function run(data) {
  const py = await ready;
  id = data.id; sent = 0; looked = Date.now();
  if (id <= stopped) return post("done");
  flag = canLook ? data.flag : null;
  if (flag && !there(flag)) return post("done");          // stopped while it was waiting its turn
  const result = await py.globals.get("_run")(data.code, data.inputs, data.seed, data.files);
  flag = null;
  post(result === "ask" ? "replay" : "done");
}
let turn = Promise.resolve();
self.onmessage = ({ data }) => {
  if (data.stop) { stopped = data.stop; flag = null; if (answer) answer(null); }     // arrives while Python waits, not while it works
  else if (data.answer !== undefined) answer(data.answer);
  else turn = turn.then(() => run(data)).catch(e => { if (e !== undefined) self.postMessage({ type: "fail", why: String(e) }); });
};`;

let worker = null, up = false, active = null;            // up: Python is loaded; active: the box that is running
let runs = 0, busy = 0, flag = null, killer;            // busy: the number of the run that Python is working on
// Every file shown on the page (a module such as shire.py, or a data file) goes to Python with the program.
const pageFiles = () => Object.fromEntries([
  ...$$("pre.file[data-name]").map(f => [f.dataset.name, f.textContent]),
  ...$$(".own-file").map(f => [$("input", f).value.trim(), $("textarea", f).value])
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
  worker.onmessage = ({ data }) => {
    if (data.type === "fail") return lost();
    if (data.type === "ready") up = true;
    if (data.type === "done" || data.type === "replay") {
      clearTimeout(killer);
      if (data.id === busy) { busy = 0; URL.revokeObjectURL(flag); }
    }
    if (active && (data.type === "ready" || data.id === runs)) active.hear(data);
  };
  worker.onerror = lost;
}
function halt() { clearTimeout(killer); if (worker) worker.terminate(); worker = null; up = false; busy = 0; }
function lost() { halt(); if (active) active.hear({ type: "fail" }); }
function send(program) {
  if (!worker) boot();
  busy = ++runs;
  flag = location.protocol === "file:" ? null : URL.createObjectURL(new Blob(["go"]));
  worker.postMessage({ ...program, files: pageFiles(), id: runs, flag });
}
function quit() {
  if (!busy) return;
  URL.revokeObjectURL(flag); worker.postMessage({ stop: runs });
  if (!up) return;                                       // still loading: the run is cancelled before it starts
  clearTimeout(killer);
  killer = setTimeout(() => { halt(); if (active) active.again(); }, 1500);
}
addEventListener("pagehide", () => URL.revokeObjectURL(flag));

/* ---------- keys for writing code ---------- */
/* Tab indents, Shift+Tab takes it back, Enter keeps the indentation. Ctrl+Z works for all of them.
   Escape and then Tab leaves the box, for people who do not use a mouse. */
let byTab = false;
addEventListener("keydown", e => { byTab = e.key === "Tab"; }, true);
addEventListener("pointerdown", () => { byTab = false; }, true);
function editKeys(area, hint, run) {
  let leaving = false;
  const put = (from, to, text) => {
    area.setSelectionRange(from, to);
    if (document.execCommand(text ? "insertText" : "delete", false, text)) return;
    area.setRangeText(text, from, to, "end"); area.dispatchEvent(new Event("input"));
  };
  area.setAttribute("aria-describedby", "edit-keys");
  hint.append(T.keys); hint.className = "small"; hint.style.margin = "4px 16px 12px"; hint.hidden = true;
  area.addEventListener("focus", () => { leaving = false; hint.hidden = !byTab; });
  area.addEventListener("blur", () => { hint.hidden = true; });
  area.addEventListener("keydown", e => {
    const { selectionStart: a, selectionEnd: b, value: v } = area, line = v.lastIndexOf("\n", a - 1) + 1;
    if (e.isComposing || ["Shift", "Control", "Alt", "Meta"].includes(e.key)) return;
    if (e.key === "Escape") { leaving = true; return; }
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { if (run) { e.preventDefault(); run(); } }
    else if (e.key === "Tab" && !leaving && !e.ctrlKey && !e.altKey && !e.metaKey) {
      const several = v.slice(a, b).includes("\n");
      if (!e.shiftKey && !several) { e.preventDefault(); put(a, b, " ".repeat(4 - (a - line) % 4)); return; }
      let end = v.indexOf("\n", b > a && v[b - 1] === "\n" ? b - 1 : b); if (end < 0) end = v.length;
      const old = v.slice(line, end), now = old.split("\n").map(l => e.shiftKey ? l.replace(/^ {1,4}/, "") : l && "    " + l).join("\n");
      if (several || now !== old) e.preventDefault();
      if (now === old) return;
      put(line, end, now);
      if (several) area.setSelectionRange(line, line + now.length);
      else { const at = Math.max(line, a - old.length + now.length); area.setSelectionRange(at, at); }
    }
    else if (e.key === "Enter" && !e.shiftKey && !e.altKey) {
      const l = v.slice(line, a); e.preventDefault();
      put(a, b, "\n" + l.match(/^ */)[0] + (/:\s*(#.*)?$/.test(l) ? "    " : ""));
    }
    else if (e.key === "Backspace" && a === b && a > line && !v.slice(line, a).trim() && (a - line) % 4 === 0 && !e.ctrlKey && !e.altKey && !e.metaKey) {
      e.preventDefault(); put(a - 4, a, "");
    }
    leaving = false;
  });
}
const help = make("p", "", T.keys); help.id = "edit-keys"; help.hidden = true; document.body.append(help);

/* What a student types is kept in the browser under the page and the code the box started with,
   so it stays with its own box even if the lesson gains or loses one. */
const used = {};
function keyFor(sort, original) {
  let h = 0;
  for (const c of original) h = (h * 31 + c.codePointAt(0)) | 0;
  const key = `${sort}:${EN ? "en:" : ""}${here}:${(h >>> 0).toString(36)}`;
  used[key] = (used[key] || 0) + 1;
  return used[key] > 1 ? key + ":" + used[key] : key;
}

function runner(pre, i) {
  const original = pre.textContent.replace(/\n$/, ""), key = keyFor("code", original);
  const box = make("div", "box runner"), head = make("div", "file-bar"), foot = make("div", "run-bar");
  const area = make("textarea"), con = make("div", "console");
  const { code: edit, paint } = editor(area);
  const go = make("button", "solid go", T.run), reset = make("button", "", T.reset);
  go.type = reset.type = "button";
  area.id = "code-" + i; area.spellcheck = false; area.autocapitalize = "off"; area.setAttribute("aria-label", T.code);
  area.setAttribute("autocomplete", "off"); area.setAttribute("autocorrect", "off");
  con.setAttribute("role", "log"); con.setAttribute("aria-live", "polite"); con.setAttribute("aria-label", T.output);
  con.tabIndex = 0; con.hidden = true;
  area.defaultValue = original;                         // handin.js looks here to see what the student added
  area.value = store.get(key) ?? original;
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
  const hint = make("p");
  editKeys(area, hint, () => go.click());

  let inputs, seed, code, field = null, asking = false, mode = "live", late;
  const say = (text, cls = "") => {
    const at = con.scrollHeight - con.scrollTop - con.clientHeight < 40;
    const last = field ? field.previousSibling : con.lastChild;
    if (last && last.className === cls && last.nodeName === "SPAN") last.append(text);
    else con.insertBefore(make("span", cls, text), field);
    if (at) con.scrollTop = con.scrollHeight;
  };
  const wipe = () => { while (con.firstChild && con.firstChild !== field) con.firstChild.remove(); };
  const quiet = () => { clearTimeout(late); $$(".sys", con).forEach(x => x.remove()); };
  const finish = () => {
    const typing = field && field.contains(document.activeElement);
    active = null; asking = false; clearTimeout(late); go.textContent = T.run;
    if (field) field.remove();
    field = null;
    if (typing) go.focus({ preventScroll: true });
  };
  const stop = why => { quit(); quiet(); if (why) say((con.textContent ? "\n" : "") + why, "sys"); finish(); };
  /* The answer box stays in place between two questions, so that a phone keeps its keyboard open. */
  const ask = () => {
    if (!field) {
      const f = make("input"), ok = make("button", "enter", T.enter);     // the button is for phones, where the Enter key is easy to miss
      f.type = "text"; f.id = `answer-${i}`; f.setAttribute("aria-label", T.answer);
      f.autocomplete = "off"; f.autocapitalize = "off"; f.setAttribute("autocorrect", "off"); f.spellcheck = false; f.enterKeyHint = "send";
      ok.type = "button";
      const answer = () => {
        if (!asking) return;
        const t = f.value; f.value = ""; f.focus({ preventScroll: true });
        asking = false; field.style.opacity = 0; inputs.push(t);
        if (mode === "live") { say(t + "\n", "typed"); worker.postMessage({ answer: t }); }
        else { wipe(); send({ code, inputs, seed }); }     // browsers without live input: run again with the answers so far
      };
      ok.onpointerdown = e => e.preventDefault();         // the box keeps the focus
      ok.onclick = answer;
      f.onkeydown = e => { if (e.key === "Enter") { e.stopPropagation(); e.preventDefault(); answer(); } };
      field = make("span"); field.append(f, ok); con.append(field);
    }
    asking = true; field.style.opacity = "";
    $("input", field).focus({ preventScroll: true }); con.scrollTop = con.scrollHeight;
  };
  const start = () => {
    send({ code, inputs, seed });
    if (up) return;
    say(T.starting, "sys");
    late = setTimeout(() => { quiet(); say(T.slow, "sys"); }, 6000);
  };
  const hear = m => {
    if (m.type === "ready") quiet();
    else if (m.type === "out" || m.type === "err") say(m.text, m.type === "err" ? "err" : "");
    else if (m.type === "flood") stop(T.flood);
    else if (m.type === "ask") { mode = "live"; ask(); }
    else if (m.type === "replay") { mode = "replay"; ask(); }
    else if (m.type === "done") {
      const no = /^ModuleNotFoundError.*'(turtle|tkinter|pygame|pandas|numpy|matplotlib|requests)/m.exec(con.textContent);
      if (no) say("\n" + no[1] + T.elsewhere, "sys");
      if (!con.textContent) say(T.silent, "sys");
      finish();
    }
    else if (m.type === "fail") { quiet(); stop(self !== top ? T.preview : T.failed); }
  };
  go.onclick = () => {
    if (active && active.hear === hear) return stop(T.stopped);
    if (active) active.stop(T.stopped);
    con.hidden = false; con.textContent = ""; inputs = []; seed = Math.floor(Math.random() * 1e9); code = area.value;
    active = { hear, stop, again: start }; go.textContent = T.stop;
    start();
  };
  reset.onclick = () => {
    if (active && active.hear === hear) stop("");
    area.value = original; save(); con.hidden = true; con.textContent = "";
  };
  head.append(make("span", "", pre.dataset.name || "Python"), copyButton(() => area.value));
  foot.append(go, reset);
  if (pre.dataset.save) {
    const keep = make("button", "", T.save); keep.type = "button";
    keep.onclick = () => download(pre.dataset.save + ".py", area.value + "\n");
    foot.append(keep);
  }
  box.append(head, edit, foot, hint, con); paint();
  pre.replaceWith(box);
}

/* A file the student writes beside the program, such as a module of their own. */
function fileBox(pre) {
  const original = pre.textContent.replace(/\n$/, ""), key = keyFor("file", original);
  const box = make("div", "box own-file"), head = make("div", "file-bar");
  const area = make("textarea"), name = make("input"), reset = make("button", "", T.reset);
  const { code: edit, paint: show } = editor(area);
  name.type = "text"; name.value = store.get(key + ":name") || pre.dataset.name; name.setAttribute("aria-label", T.fileName);
  name.spellcheck = false; name.autocapitalize = "off"; name.oninput = () => store.set(key + ":name", name.value);
  area.spellcheck = false; area.autocapitalize = "off"; area.setAttribute("autocorrect", "off"); area.setAttribute("aria-label", T.file);
  area.value = store.get(key) ?? original;
  const paint = () => { show(); store.set(key, area.value === original ? null : area.value); };
  area.oninput = paint; reset.type = "button";
  const hint = make("p"); editKeys(area, hint);
  reset.onclick = () => { area.value = original; name.value = pre.dataset.name; store.set(key + ":name", null); paint(); };
  head.append(name, reset, copyButton(() => area.value));
  box.append(head, edit, hint); paint();
  pre.replaceWith(box);
}
$$("pre.file.own").forEach(p => fileBox(p));
$$("pre.file[data-name]").forEach(pre => {
  const box = make("div", "box"), head = make("div", "file-bar");
  head.append(make("span", "", pre.dataset.name), copyButton(() => pre.textContent));
  pre.replaceWith(box);
  box.append(head, pre);
});

$$("pre.py").forEach((pre, i) => {
  if (pre.classList.contains("run")) return runner(pre, i);
  const text = pre.textContent.replace(/\n$/, "");
  const box = make("div", "box"), head = make("div", "file-bar");
  head.append(make("span", "", pre.dataset.name || (pre.classList.contains("ide") ? T.ide : "Python")), copyButton(() => text));
  pre.replaceWith(box);
  box.append(head, listing(text));
});

/* Python starts loading when the first box that can run comes into view, so that it is ready when Run is pressed.
   Not on a metered or very slow connection: there it waits for Run. */
const link = navigator.connection || {};
if (self === top && !link.saveData && !/2g/.test(link.effectiveType)) addEventListener("load", () => {
  const eye = new IntersectionObserver(seen => {
    if (seen.some(x => x.isIntersecting)) { eye.disconnect(); if (!worker) boot(); }
  });
  $$(".runner").forEach(x => eye.observe(x));
});
}
