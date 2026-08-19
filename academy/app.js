/* ═══════════════════════════════════════════════════════════
   ROAD TO GLORY — App engine
   Vanilla JS. One day you'll read all of this and understand
   every line. That's the goal. 😉
   ═══════════════════════════════════════════════════════════ */

// ── State & persistence ────────────────────────────────────
const STORE_KEY = "rtg-progress-v1";

function loadState() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
  catch { return {}; }
}
function saveState() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }

const state = Object.assign({
  xp: 0,
  doneExercises: {},   // { "l01": [0,1,2] }
  quizDone: {},        // { "l01": [0,1] }  (questions answered correctly)
  completed: {},       // { "l01": true }
  editors: {},         // saved code per exercise
  playground: ""
}, loadState());

let currentLesson = null;
let currentTab = "learn";

const $ = (sel) => document.querySelector(sel);
const contentLessons = LESSONS.filter(l => !l.locked);

// ── Unlock logic: a lesson opens when the previous one is completed ──
function isUnlocked(lesson) {
  if (lesson.locked) return false;
  const idx = contentLessons.indexOf(lesson);
  if (idx === 0) return true;
  return !!state.completed[contentLessons[idx - 1].id];
}

function lessonProgress(lesson) {
  const done = (state.doneExercises[lesson.id] || []).length;
  return { done, total: (lesson.exercises || []).length };
}

// ── Sidebar ────────────────────────────────────────────────
function renderSidebar() {
  const nav = $("#lesson-list");
  nav.innerHTML = "";
  let lastLevel = null;
  let num = 0;
  LESSONS.forEach((lesson) => {
    if (lesson.level !== lastLevel) {
      lastLevel = lesson.level;
      const h = document.createElement("div");
      h.className = "level-header";
      h.textContent = lesson.level;
      nav.appendChild(h);
    }
    if (!lesson.locked) num++;
    const unlocked = isUnlocked(lesson);
    const item = document.createElement("div");
    item.className = "lesson-item" + (unlocked ? "" : " locked") + (currentLesson === lesson ? " active" : "");
    const status = state.completed[lesson.id] ? "✅" : unlocked ? lesson.icon : "🔒";
    const p = lesson.exercises ? lessonProgress(lesson) : null;
    item.innerHTML = `<span class="status">${status}</span>
      <span class="l-title">${lesson.locked ? "" : String(num).padStart(2, "0") + " · "}${lesson.title}</span>
      ${p && p.done > 0 && !state.completed[lesson.id] ? `<span style="font-size:11px;color:var(--muted)">${p.done}/${p.total}</span>` : ""}`;
    if (unlocked) item.onclick = () => openLesson(lesson);
    else item.onclick = () => toast(lesson.locked ? "🔒 Coming soon — we build this lesson together when you get there!" : "🔒 Complete the previous lesson's exercises to unlock!");
    nav.appendChild(item);
  });

  // progress bar
  const total = contentLessons.length;
  const done = contentLessons.filter(l => state.completed[l.id]).length;
  const pct = Math.round((done / total) * 100);
  $("#progress-fill").style.width = pct + "%";
  $("#progress-pct").textContent = pct + "%";
  $("#xp-label").textContent = `⚡ ${state.xp} XP`;
}

// ── Tabs ───────────────────────────────────────────────────
document.querySelectorAll(".tab").forEach(btn => {
  btn.onclick = () => {
    currentTab = btn.dataset.tab;
    document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b === btn));
    renderContent();
  };
});

function openLesson(lesson) {
  currentLesson = lesson;
  currentTab = "learn";
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === "learn"));
  renderSidebar();
  renderContent();
}

// ── Content router ─────────────────────────────────────────
function renderContent() {
  const c = $("#content");
  if (!currentLesson) {
    c.innerHTML = `<div class="inner"><div class="section" style="text-align:center;padding-top:60px">
      <div style="font-size:64px">🏆</div>
      <h2 style="margin:16px 0 8px">Welcome to your Road to Glory</h2>
      <p class="muted">Pick a lesson on the left. Read → Quiz → Code. Complete all exercises to unlock the next lesson.</p>
      </div></div>`;
    $("#crumb").textContent = "Select a lesson";
    return;
  }
  $("#crumb").textContent = `${currentLesson.level}  ›  ${currentLesson.title}`;
  if (currentTab === "learn") renderLearn(c);
  else if (currentTab === "quiz") renderQuiz(c);
  else if (currentTab === "code") renderExercises(c);
  else renderPlayground(c);
}

// ── Learn view ─────────────────────────────────────────────
function renderLearn(c) {
  const html = currentLesson.sections.map(s => `<div class="section">${s.html}</div>`).join("");
  c.innerHTML = `<div class="inner">${html}
    <button class="big-btn" onclick="gotoTab('quiz')">Take the Quiz →</button>
  </div>`;
  c.scrollTop = 0;
}

window.gotoTab = function (tab) {
  currentTab = tab;
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  renderContent();
};

// ── Quiz view ──────────────────────────────────────────────
function renderQuiz(c) {
  const lid = currentLesson.id;
  const doneQs = state.quizDone[lid] || [];
  const qs = currentLesson.quiz.map((q, i) => `
    <div class="quiz-q" data-q="${i}">
      <div class="q-text"><b>Q${i + 1}.</b> ${q.q} ${doneQs.includes(i) ? '<span class="ex-done-badge">✓ solved</span>' : ""}</div>
      ${q.code ? `<pre class="code-block">${escapeHtml(q.code)}</pre>` : ""}
      <div class="q-options">
        ${q.options.map((o, oi) => `<button class="q-opt" data-oi="${oi}">${escapeHtml(o)}</button>`).join("")}
      </div>
      <div class="q-explain">${q.explain}</div>
    </div>`).join("");
  c.innerHTML = `<div class="inner">
    <div class="section"><h2>🎯 Quiz — ${currentLesson.title}</h2>
    <p class="muted">Answer from your head — that's how it sticks. Wrong answers show the explanation (that's learning, not failing).</p></div>
    ${qs}
    <div class="quiz-score" id="quiz-score"></div>
    <button class="big-btn" onclick="gotoTab('code')">Go write real code →</button>
  </div>`;
  c.scrollTop = 0;

  c.querySelectorAll(".quiz-q").forEach(qEl => {
    const qi = +qEl.dataset.q;
    const q = currentLesson.quiz[qi];
    qEl.querySelectorAll(".q-opt").forEach(btn => {
      btn.onclick = () => {
        const oi = +btn.dataset.oi;
        qEl.querySelectorAll(".q-opt").forEach(b => (b.disabled = true));
        qEl.querySelector(".q-explain").classList.add("show");
        qEl.querySelectorAll(".q-opt")[q.answer].classList.add("correct");
        if (oi === q.answer) {
          state.quizDone[lid] = state.quizDone[lid] || [];
          if (!state.quizDone[lid].includes(qi)) {
            state.quizDone[lid].push(qi);
            state.xp += 5;
            toast("✅ Correct! +5 XP");
          }
        } else {
          btn.classList.add("wrong");
          toast("❌ Not quite — read the explanation below the question");
        }
        saveState();
        renderSidebar();
        updateQuizScore();
      };
    });
  });
  updateQuizScore();

  function updateQuizScore() {
    const done = (state.quizDone[lid] || []).length;
    $("#quiz-score").textContent = `Score: ${done} / ${currentLesson.quiz.length} answered correctly`;
  }
}

// ── Exercises view ─────────────────────────────────────────
function renderExercises(c) {
  const lid = currentLesson.id;
  const doneEx = state.doneExercises[lid] || [];
  const exs = currentLesson.exercises.map((ex, i) => {
    const saved = (state.editors[lid + ":" + i]) ?? ex.starter;
    return `
    <div class="exercise" data-ex="${i}">
      <h3>${ex.title} ${doneEx.includes(i) ? '<span class="ex-done-badge">✓ completed</span>' : ""}</h3>
      <div class="instructions">${ex.instructions}</div>
      <textarea class="editor" spellcheck="false">${escapeHtml(saved)}</textarea>
      <div class="ex-actions">
        <button class="run-btn">▶ Run & Check</button>
        <button class="reset-btn">Reset code</button>
      </div>
      <div class="console-out"></div>
      <div class="results"></div>
    </div>`;
  }).join("");

  c.innerHTML = `<div class="inner">
    <div class="section"><h2>💻 Exercises — ${currentLesson.title}</h2>
    <p class="muted">Write real JS in the editors below. <code class="inline">console.log()</code> works — use it to inspect! Complete ALL exercises to unlock the next lesson.</p></div>
    ${exs}
  </div>`;
  c.scrollTop = 0;

  c.querySelectorAll(".exercise").forEach(exEl => {
    const i = +exEl.dataset.ex;
    const ex = currentLesson.exercises[i];
    const editor = exEl.querySelector(".editor");

    // Tab key inserts spaces
    editor.addEventListener("keydown", e => {
      if (e.key === "Tab") {
        e.preventDefault();
        const s = editor.selectionStart;
        editor.value = editor.value.slice(0, s) + "  " + editor.value.slice(editor.selectionEnd);
        editor.selectionStart = editor.selectionEnd = s + 2;
      }
    });
    editor.addEventListener("input", () => {
      state.editors[lid + ":" + i] = editor.value;
      saveState();
    });

    exEl.querySelector(".reset-btn").onclick = () => {
      editor.value = ex.starter;
      state.editors[lid + ":" + i] = ex.starter;
      saveState();
      exEl.querySelector(".results").innerHTML = "";
      exEl.querySelector(".console-out").textContent = "";
    };

    exEl.querySelector(".run-btn").onclick = () => runExercise(ex, exEl, editor.value, lid, i);
  });
}

function runExercise(ex, exEl, code, lid, i) {
  const resultsEl = exEl.querySelector(".results");
  const consoleEl = exEl.querySelector(".console-out");
  const logs = [];
  const fakeConsole = {
    log: (...a) => logs.push(a.map(fmt).join(" ")),
    warn: (...a) => logs.push("⚠ " + a.map(fmt).join(" ")),
    error: (...a) => logs.push("✖ " + a.map(fmt).join(" "))
  };

  if (ex.mustInclude && !code.includes(ex.mustInclude)) {
    resultsEl.innerHTML = `<span class="r-fail">✗ ${ex.mustIncludeMsg}</span>`;
    return;
  }

  // Build one function: user code + test expressions evaluated in its scope
  const testExprs = ex.tests.map(t =>
    `(function(){ try { return { v: (${t.expr}) }; } catch (e) { return { err: e.message }; } })()`
  ).join(",");

  let outcome;
  try {
    const fn = new Function("console", `"use strict";\n${code}\n;return [${testExprs}];`);
    outcome = { values: fn(fakeConsole) };
  } catch (e) {
    outcome = { fatal: e.message };
  }

  consoleEl.textContent = logs.length ? logs.join("\n") : "";

  if (outcome.fatal) {
    resultsEl.innerHTML = `<span class="r-err">💥 Your code has an error:\n${escapeHtml(outcome.fatal)}\n\nHint: read the message carefully — it usually names the exact problem.</span>`;
    return;
  }

  let allPass = true;
  resultsEl.innerHTML = ex.tests.map((t, ti) => {
    const r = outcome.values[ti];
    const pass = !r.err && deepEqual(r.v, t.expected);
    if (!pass) allPass = false;
    const got = r.err ? `error: ${r.err}` : `got: ${fmt(r.v)}`;
    return pass
      ? `<div class="r-pass">✓ ${escapeHtml(t.label)}</div>`
      : `<div class="r-fail">✗ ${escapeHtml(t.label)}  <span style="opacity:.7">(${escapeHtml(got)})</span></div>`;
  }).join("");

  if (allPass) {
    state.doneExercises[lid] = state.doneExercises[lid] || [];
    if (!state.doneExercises[lid].includes(i)) {
      state.doneExercises[lid].push(i);
      state.xp += 20;
      toast("🎉 Exercise complete! +20 XP");
    }
    exEl.querySelector("h3").innerHTML = `${ex.title} <span class="ex-done-badge">✓ completed</span>`;
    checkLessonComplete(lid);
    saveState();
    renderSidebar();
  }
}

function checkLessonComplete(lid) {
  const lesson = contentLessons.find(l => l.id === lid);
  const done = (state.doneExercises[lid] || []).length;
  if (done === lesson.exercises.length && !state.completed[lid]) {
    state.completed[lid] = true;
    state.xp += 50;
    saveState();
    const next = contentLessons[contentLessons.indexOf(lesson) + 1];
    setTimeout(() => {
      toast(next
        ? `🏆 LESSON COMPLETE! +50 XP — "${next.title}" is now UNLOCKED!`
        : "🏆 LESSON COMPLETE! +50 XP — tell your teacher to build the next lesson!");
    }, 600);
  }
}

// ── Playground ─────────────────────────────────────────────
function renderPlayground(c) {
  c.innerHTML = `<div class="inner">
    <div class="section"><h2>🧪 Playground</h2>
    <p class="muted">Free experimentation zone. Type any JS, hit Run (or Ctrl+Enter), see the output. Break things — that's the fastest way to learn.</p></div>
    <textarea class="editor" id="pg-editor" spellcheck="false">${escapeHtml(state.playground || 'console.log(typeof null);   // the famous bug\nconsole.log("5" + 3);\nconsole.log("5" - 3);\n\n// your experiments below 👇\n')}</textarea>
    <div class="ex-actions">
      <button class="run-btn" id="pg-run">▶ Run (Ctrl+Enter)</button>
      <button class="reset-btn" id="pg-clear">Clear output</button>
    </div>
    <div class="console-out" id="pg-out"></div>
  </div>`;
  c.scrollTop = 0;

  const editor = $("#pg-editor");
  editor.addEventListener("input", () => { state.playground = editor.value; saveState(); });
  editor.addEventListener("keydown", e => {
    if (e.key === "Tab") {
      e.preventDefault();
      const s = editor.selectionStart;
      editor.value = editor.value.slice(0, s) + "  " + editor.value.slice(editor.selectionEnd);
      editor.selectionStart = editor.selectionEnd = s + 2;
    }
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) runPg();
  });
  $("#pg-run").onclick = runPg;
  $("#pg-clear").onclick = () => ($("#pg-out").textContent = "");

  function runPg() {
    const logs = [];
    const fakeConsole = {
      log: (...a) => logs.push(a.map(fmt).join(" ")),
      warn: (...a) => logs.push("⚠ " + a.map(fmt).join(" ")),
      error: (...a) => logs.push("✖ " + a.map(fmt).join(" "))
    };
    try {
      new Function("console", editor.value)(fakeConsole);
      $("#pg-out").textContent = logs.length ? logs.join("\n") : "(no output — did you console.log anything?)";
    } catch (e) {
      $("#pg-out").textContent = (logs.length ? logs.join("\n") + "\n" : "") + "💥 " + e.message;
    }
  }
}

// ── Helpers ────────────────────────────────────────────────
function fmt(v) {
  if (typeof v === "string") return JSON.stringify(v);
  if (typeof v === "function") return "[function]";
  if (v && typeof v === "object") { try { return JSON.stringify(v); } catch { return String(v); } }
  return String(v);
}
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  return JSON.stringify(a) === JSON.stringify(b);
}
function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}

// ── Boot ───────────────────────────────────────────────────
renderSidebar();
// Auto-open the first incomplete unlocked lesson
const firstOpen = contentLessons.find(l => isUnlocked(l) && !state.completed[l.id]) || contentLessons[0];
openLesson(firstOpen);
