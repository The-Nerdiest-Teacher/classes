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
  save: "Save as a file", fileName: "File name", file: "File"
} : {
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
  worker.onmessage = e => active && active.hear(e.data);
  worker.onerror = () => active && active.hear({ type: "fail" });
}
function halt() { if (worker) worker.terminate(); worker = null; }

function runner(pre, i) {
  const original = pre.textContent.replace(/\n$/, ""), key = `code:${EN ? "en:" : ""}${here}:${i}`;
  const box = make("div", "box runner"), head = make("div", "file-bar"), foot = make("div", "run-bar");
  const area = make("textarea"), con = make("div", "console");
  const { code: edit, paint } = editor(area);
  const go = make("button", "solid go", T.run), reset = make("button", "", T.reset);
  go.type = reset.type = "button";
  area.id = "code-" + i; area.spellcheck = false; area.autocapitalize = "off"; area.setAttribute("aria-label", T.code);
  area.setAttribute("autocomplete", "off"); area.setAttribute("autocorrect", "off");
  con.setAttribute("role", "log"); con.setAttribute("aria-live", "polite"); con.hidden = true;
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
  head.append(make("span", "", pre.dataset.name || "Python"), copyButton(() => area.value));
  foot.append(go, reset);
  if (pre.dataset.save) {
    const keep = make("button", "", T.save); keep.type = "button";
    keep.onclick = () => download(pre.dataset.save + ".py", area.value + "\n");
    foot.append(keep);
  }
  box.append(head, edit, foot, con); paint();
  pre.replaceWith(box);
}

/* A file the student writes beside the program, such as a module of their own. */
function fileBox(pre, i) {
  const original = pre.textContent.replace(/\n$/, ""), key = `file:${EN ? "en:" : ""}${here}:${i}`;
  const box = make("div", "box own-file"), head = make("div", "file-bar");
  const area = make("textarea"), name = make("input"), reset = make("button", "", T.reset);
  const { code: edit, paint: show } = editor(area);
  name.type = "text"; name.value = store.get(key + ":name") || pre.dataset.name; name.setAttribute("aria-label", T.fileName);
  name.spellcheck = false; name.autocapitalize = "off"; name.oninput = () => store.set(key + ":name", name.value);
  area.spellcheck = false; area.autocapitalize = "off"; area.setAttribute("autocorrect", "off"); area.setAttribute("aria-label", T.file);
  area.value = store.get(key) ?? original;
  const paint = () => { show(); store.set(key, area.value === original ? null : area.value); };
  area.oninput = paint; reset.type = "button";
  area.onkeydown = e => { if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); area.setRangeText("    ", area.selectionStart, area.selectionEnd, "end"); paint(); } };
  reset.onclick = () => { area.value = original; name.value = pre.dataset.name; store.set(key + ":name", null); paint(); };
  head.append(name, reset, copyButton(() => area.value));
  box.append(head, edit); paint();
  pre.replaceWith(box);
}
$$("pre.file.own").forEach(fileBox);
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
}
