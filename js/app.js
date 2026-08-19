import { TRACKS, allLessons, lessonById, neighbors } from "./curriculum.js";
import {
  loadProgress,
  updateProgress,
  lessonScore,
  trackScore,
} from "./progress.js";
import { highlight, lineNumbers, escapeHtml } from "./highlight.js";
import { createSandbox } from "./sandbox.js";

const root = document.getElementById("app");
const sandbox = createSandbox();
let playState = { code: "", lessonId: null };

function pct(got, needed) {
  if (!needed) return 0;
  return Math.round((got / needed) * 100);
}

function ringSvg(percent) {
  const r = 11;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;
  return `<svg class="ring" viewBox="0 0 28 28" aria-hidden="true">
    <circle class="track" cx="14" cy="14" r="${r}"></circle>
    <circle class="fill" cx="14" cy="14" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${offset}"></circle>
  </svg>`;
}

function overall(progress) {
  const scores = TRACKS.map((t) => trackScore(t, progress));
  const needed = scores.reduce((a, s) => a + s.needed, 0);
  const got = scores.reduce((a, s) => a + s.got, 0);
  return { needed, got, percent: pct(got, needed) };
}

function firstIncomplete(progress) {
  for (const lesson of allLessons()) {
    if (!lessonScore(lesson, progress).done) return lesson;
  }
  return allLessons()[0];
}

function topbar(progress, route) {
  const o = overall(progress);
  return `
    <header class="topbar">
      <a class="brand" href="#/">
        <img src="./assets/crest.png" alt="" />
        <span class="brand-mark">
          <strong>Road to Glory</strong>
          <span>JavaScript academy</span>
        </span>
      </a>
      <nav class="top-nav">
        <a class="${route.page === "home" ? "active" : ""}" href="#/">Gate</a>
        <a class="${route.page === "map" ? "active" : ""}" href="#/map">Map</a>
        <a class="${route.page === "dojo" ? "active" : ""}" href="#/dojo">Dojo</a>
        <a class="show-mobile" href="#/lesson/${(progress.lastLesson || firstIncomplete(progress).id)}">Continue</a>
      </nav>
      <div class="progress-pill" title="${o.got} of ${o.needed} checkpoints">
        ${ringSvg(o.percent)}
        <span>${o.percent}% mastered</span>
      </div>
    </header>
  `;
}

function sidebar(currentId, progress) {
  return `
    <aside class="sidebar">
      <h2>The road</h2>
      ${TRACKS.map((track) => {
        const score = trackScore(track, progress);
        return `
          <section class="track-group">
            <div class="track-head">
              <span class="name">${escapeHtml(track.title)}</span>
              <span class="meta">${score.doneLessons}/${score.totalLessons}</span>
            </div>
            ${track.lessons
              .map((lesson) => {
                const s = lessonScore(lesson, progress);
                const cls = s.done ? "done" : s.got ? "partial" : "";
                return `<a class="lesson-link ${lesson.id === currentId ? "active" : ""}" href="#/lesson/${lesson.id}">
                  <span class="dot ${cls}"></span>
                  <span>${escapeHtml(lesson.title)}</span>
                </a>`;
              })
              .join("")}
          </section>
        `;
      }).join("")}
    </aside>
  `;
}

function renderCode(code, title = "JavaScript") {
  return `
    <figure class="code-wrap">
      <header>
        <span>${escapeHtml(title)}</span>
        <button class="copy-btn" data-copy="${escapeHtml(code)}">Copy</button>
      </header>
      <pre><span class="gutter">${lineNumbers(code)}</span><code>${highlight(code)}</code></pre>
    </figure>
  `;
}

function renderSection(lesson, section, index, progress) {
  if (section.type === "prose") {
    return `<section class="prose">${section.title ? `<h2>${escapeHtml(section.title)}</h2>` : ""}${section.html}</section>`;
  }

  if (section.type === "code") {
    return `${renderCode(section.code, section.title || "JavaScript")}${
      section.caption ? `<p class="caption">${escapeHtml(section.caption)}</p>` : ""
    }`;
  }

  if (section.type === "engine" || section.type === "trap" || section.type === "scribe") {
    const label =
      section.type === "engine" ? "Engine truth" : section.type === "trap" ? "Common lie" : "Teacher";
    return `<aside class="callout ${section.type}"><div class="label">${label}</div>${section.html}</aside>`;
  }

  if (section.type === "predict") {
    const key = `${lesson.id}:${index}`;
    const answered = progress.predicts[key];
    const solved = answered === section.answer;
    const choices = section.options
      .map((opt, i) => {
        let cls = "choice";
        if (solved && i === section.answer) cls += " correct";
        if (!solved && answered !== undefined && i === answered) cls += " wrong";
        return `<button class="${cls}" data-predict="${key}" data-choice="${i}" ${
          solved ? "disabled" : ""
        }>${escapeHtml(opt)}</button>`;
      })
      .join("");
    return `
      <section class="predict">
        <h3>${escapeHtml(section.title || "Predict")}</h3>
        <p>${escapeHtml(section.prompt || "What happens when this runs?")}</p>
        ${renderCode(section.code, "Read this")}
        <div class="choices">${choices}</div>
        ${solved ? `<div class="why">${section.why}</div>` : answered !== undefined ? `<p class="why">Not that. Look again — one more try.</p>` : ""}
      </section>
    `;
  }

  if (section.type === "quiz") {
    return `
      <section class="quiz">
        <h3>${escapeHtml(section.title || "Check yourself")}</h3>
        ${section.questions
          .map((q, qn) => {
            const key = `${lesson.id}:${index}:${qn}`;
            const answered = progress.quizzes[key];
            const solved = answered === q.answer;
            const choices = q.options
              .map((opt, i) => {
                let cls = "choice";
                if (solved && i === q.answer) cls += " correct";
                if (!solved && answered !== undefined && i === answered) cls += " wrong";
                return `<button class="${cls}" data-quiz="${key}" data-choice="${i}" ${
                  solved ? "disabled" : ""
                }>${escapeHtml(opt)}</button>`;
              })
              .join("");
            return `<div class="q"><p>${escapeHtml(q.prompt)}</p><div class="choices">${choices}</div>${
              solved ? `<div class="why">${q.why}</div>` : answered !== undefined ? `<p class="why">Not that. Try another door.</p>` : ""
            }</div>`;
          })
          .join("")}
      </section>
    `;
  }

  if (section.type === "challenge") {
    const passed = !!progress.challenges[lesson.id];
    return `
      <section class="challenge" data-challenge="${lesson.id}">
        <h3>${escapeHtml(section.title || "Prove it")}</h3>
        <div class="prose">${section.html}</div>
        ${passed ? `<p class="why" style="color:var(--ok)">Passed. This checkpoint is yours.</p>` : `<p class="caption">Write the solution in the playground, then press Run tests.</p>`}
        <div class="play-actions" style="margin-top:12px">
          <button class="run" data-run-challenge="${lesson.id}">Run tests</button>
          <button data-load-starter="${lesson.id}">Load starter</button>
        </div>
        <div class="challenge-out" id="challenge-out-${lesson.id}"></div>
      </section>
    `;
  }

  return "";
}

function playground(code, compact = false) {
  return `
    <aside class="play">
      <div class="play-head">
        <h2>Playground</h2>
        <div class="play-actions">
          <button data-reset-play>Reset</button>
          <button class="run" data-run-play>Run</button>
        </div>
      </div>
      <div class="editor">
        <div class="editor-face">
          <pre class="gutter" id="play-gutter">${lineNumbers(code)}</pre>
          <textarea id="play-input" spellcheck="false" aria-label="JavaScript playground">${escapeHtml(code)}</textarea>
        </div>
      </div>
      <div class="console" id="play-console"><p class="line empty-note">Press Run. console.log appears here. Ctrl/Cmd + Enter also works.</p></div>
    </aside>
  `;
}

function home(progress) {
  const next = firstIncomplete(progress);
  return `
    ${topbar(progress, { page: "home" })}
    <main class="home">
      <section class="hero">
        <div class="hero-inner">
          <div class="kicker">A private JavaScript academy</div>
          <h1>From rock bottom to the real language.</h1>
          <p>Not trivia. Not “JS in 7 days.” We start at values — the atoms — and walk all the way through closures, prototypes, OOP, modules, and the event loop. You will predict, break, and rebuild every idea.</p>
          <div class="hero-actions">
            <a class="btn btn-gold" href="#/lesson/${next.id}">${progress.lastLesson ? "Continue the road" : "Begin at the gate"}</a>
            <a class="btn btn-ghost" href="#/map">See the whole map</a>
          </div>
        </div>
      </section>

      <section class="manifesto">
        <div>
          <h2>How we learn together</h2>
          <p>I will not hide the ugly parts. JavaScript is beautiful because it is small and strange: a handful of values, first-class functions, and a prototype chain. Everything else — classes, modules, async/await — is a costume those three ideas wear.</p>
          <p>Each lesson has a model, a trap, a prediction, and usually a challenge. If you only read, you will forget. If you predict before you run, the language will start to feel inevitable.</p>
        </div>
        <div class="rules">
          <div class="rule"><strong>01 — Speak in values</strong><span>Every expression produces a value. Name the value. Name its type. Then talk about what happened.</span></div>
          <div class="rule"><strong>02 — Predict, then run</strong><span>Guess the log before the playground. Wrong guesses are the lesson.</span></div>
          <div class="rule"><strong>03 — Prefer the engine’s story</strong><span>Memorizing slogans fails. “Hoisting”, “this”, “prototype” become easy once you can draw the machine.</span></div>
          <div class="rule"><strong>04 — Build, don’t collect</strong><span>The dojo is not homework for a grade. It is how the idea becomes a reflex.</span></div>
        </div>
      </section>

      <h2 class="section-title">Ten tracks. One road.</h2>
      <div class="track-grid">
        ${TRACKS.map((track) => {
          const score = trackScore(track, progress);
          const first = track.lessons[0];
          const art = track.art
            ? `style="background-image:url('${track.art}')"`
            : `style="background:linear-gradient(135deg,#1a140c,#2a2114)"`;
          return `
            <a class="track-card" href="#/lesson/${first.id}">
              <div class="art" ${art}></div>
              <div class="body">
                <div class="num">Track ${track.roman} · ${track.lessons.length} lessons</div>
                <h3>${escapeHtml(track.title)}</h3>
                <p>${escapeHtml(track.blurb)}</p>
                <div class="bar"><span style="width:${pct(score.got, score.needed)}%"></span></div>
              </div>
            </a>
          `;
        }).join("")}
      </div>
    </main>
  `;
}

function mapPage(progress) {
  return `
    ${topbar(progress, { page: "map" })}
    <main class="map-page">
      <div class="kicker">The map</div>
      <h1 class="page-title">Know where you stand.</h1>
      <p class="lede">${allLessons().length} lessons. Do not skip values to chase classes. The later tracks only make sense if the early ones live in your hands.</p>
      <div class="map-list">
        ${TRACKS.map((track) => {
          const score = trackScore(track, progress);
          return `
            <article class="map-track">
              <header>
                <div>
                  <div class="kicker">Track ${track.roman}</div>
                  <h2>${escapeHtml(track.title)}</h2>
                </div>
                <div class="progress-pill">${ringSvg(pct(score.got, score.needed))}<span>${score.doneLessons}/${score.totalLessons} lessons</span></div>
              </header>
              <div class="map-lessons">
                ${track.lessons
                  .map((lesson) => {
                    const s = lessonScore(lesson, progress);
                    return `<a href="#/lesson/${lesson.id}"><span class="dot ${s.done ? "done" : s.got ? "partial" : ""}"></span><span><strong>${escapeHtml(lesson.title)}</strong><br/>${escapeHtml(lesson.subtitle)}</span></a>`;
                  })
                  .join("")}
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </main>
  `;
}

function dojoPage(progress) {
  const challenges = allLessons()
    .map((lesson) => {
      const challenge = (lesson.sections || []).find((s) => s.type === "challenge");
      if (!challenge) return null;
      return { lesson, challenge, passed: !!progress.challenges[lesson.id] };
    })
    .filter(Boolean);

  const passed = challenges.filter((c) => c.passed).length;

  return `
    ${topbar(progress, { page: "dojo" })}
    <main class="dojo-page">
      <div class="kicker">The dojo</div>
      <h1 class="page-title">Prove it with code.</h1>
      <p class="lede">${passed}/${challenges.length} challenges passed. Each one asks for a named function or value. Load the starter, write the body, run the tests.</p>
      <div class="map-list">
        ${challenges
          .map(({ lesson, challenge, passed: ok }) => {
            return `
              <article class="map-track">
                <header>
                  <div>
                    <div class="kicker">${ok ? "Passed" : "Open"}</div>
                    <h2>${escapeHtml(challenge.title || lesson.title)}</h2>
                  </div>
                  <a class="btn ${ok ? "btn-ghost" : "btn-gold"}" href="#/lesson/${lesson.id}">${ok ? "Revisit" : "Enter"}</a>
                </header>
                <div style="padding:14px 18px;color:var(--cream-dim)">${challenge.html}</div>
              </article>
            `;
          })
          .join("")}
      </div>
    </main>
  `;
}

function lessonPage(lesson, progress) {
  const { prev, next } = neighbors(lesson.id);
  const score = lessonScore(lesson, progress);
  const starter =
    playState.lessonId === lesson.id && playState.code
      ? playState.code
      : lesson.starter ||
        (lesson.sections.find((s) => s.type === "challenge") || {}).starter ||
        `// ${lesson.title}\n// Predict first. Then experiment.\nconsole.log("the road begins");\n`;

  playState = { lessonId: lesson.id, code: starter };

  return `
    ${topbar(progress, { page: "lesson" })}
    <div class="layout">
      ${sidebar(lesson.id, progress)}
      <main class="main">
        <article class="lesson-page">
          <div class="lesson-kicker">${escapeHtml(lesson.trackTitle)} · ${lesson.minutes} min · ${score.got}/${score.needed} checkpoints</div>
          <h1>${escapeHtml(lesson.title)}</h1>
          <p class="lesson-sub">${escapeHtml(lesson.subtitle)}</p>
          <label class="mobile-jump">
            <span>Jump</span>
            <select data-jump>
              ${allLessons()
                .map(
                  (item) =>
                    `<option value="${item.id}" ${item.id === lesson.id ? "selected" : ""}>${escapeHtml(
                      item.trackTitle + " — " + item.title
                    )}</option>`
                )
                .join("")}
            </select>
          </label>
          <ul class="goals">${(lesson.goals || []).map((g) => `<li>${escapeHtml(g)}</li>`).join("")}</ul>
          ${lesson.sections.map((section, i) => renderSection(lesson, section, i, progress)).join("")}
          ${
            score.needed === 1 && !lesson.sections.some((s) => ["predict", "quiz", "challenge"].includes(s.type))
              ? `<button class="btn btn-gold mark-done" data-mark="${lesson.id}">I can teach this back</button>`
              : ""
          }
          <nav class="lesson-nav">
            ${
              prev
                ? `<a href="#/lesson/${prev.id}"><small>Previous</small>${escapeHtml(prev.title)}</a>`
                : `<span></span>`
            }
            ${
              next
                ? `<a href="#/lesson/${next.id}"><small>Next</small>${escapeHtml(next.title)}</a>`
                : `<a href="#/map"><small>Finished track</small>Return to the map</a>`
            }
          </nav>
        </article>
      </main>
      ${playground(starter)}
    </div>
  `;
}

function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const parts = raw.split("/").filter(Boolean);
  if (parts.length === 0) return { page: "home" };
  if (parts[0] === "map") return { page: "map" };
  if (parts[0] === "dojo") return { page: "dojo" };
  if (parts[0] === "lesson" && parts[1]) return { page: "lesson", id: parts[1] };
  return { page: "home" };
}

function renderConsole(target, result) {
  if (!target) return;
  if (!result.ok && result.error) {
    const logs = (result.logs || [])
      .map((l) => `<p class="line ${l.level === "error" ? "err" : l.level === "warn" ? "warn" : ""}">${escapeHtml(l.text)}</p>`)
      .join("");
    target.innerHTML = `${logs}<p class="line err">${escapeHtml(result.error)}</p>`;
    return;
  }
  const logs = (result.logs || []).map((l) => {
    const cls = l.level === "error" ? "err" : l.level === "warn" ? "warn" : "";
    return `<p class="line ${cls}">${escapeHtml(l.text)}</p>`;
  });
  if (result.result) logs.push(`<p class="line ok">→ ${escapeHtml(result.result)}</p>`);
  if (result.results) {
    result.results.forEach((t) => {
      logs.push(
        `<p class="line ${t.ok ? "ok" : "err"}">${t.ok ? "pass" : "fail"} — ${escapeHtml(t.name)}${
          t.error ? " (" + escapeHtml(t.error) + ")" : ""
        }</p>`
      );
    });
  }
  target.innerHTML = logs.join("") || `<p class="line empty-note">Ran. Nothing was logged.</p>`;
}

function bindPlay() {
  const areas = [...document.querySelectorAll("#play-input")];
  areas.forEach((area) => {
    const gutter = area.parentElement.querySelector(".gutter");
    const sync = () => {
      playState.code = area.value;
      if (gutter) gutter.textContent = lineNumbers(area.value);
    };
    area.addEventListener("input", sync);
    area.addEventListener("keydown", (event) => {
      if (event.key === "Tab") {
        event.preventDefault();
        const start = area.selectionStart;
        const end = area.selectionEnd;
        area.value = area.value.slice(0, start) + "  " + area.value.slice(end);
        area.selectionStart = area.selectionEnd = start + 2;
        sync();
      }
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
        event.preventDefault();
        document.querySelector("[data-run-play]")?.click();
      }
    });
  });
}

function challengeFor(lessonId) {
  const lesson = lessonById(lessonId);
  return lesson?.sections.find((s) => s.type === "challenge") || null;
}

async function runPlay() {
  const area = document.querySelector("#play-input");
  const consoles = document.querySelectorAll("#play-console");
  if (!area) return;
  const result = await sandbox.run(area.value);
  consoles.forEach((el) => renderConsole(el, result));
}

async function runChallenge(lessonId) {
  const spec = challengeFor(lessonId);
  const area = document.querySelector("#play-input");
  if (!spec || !area) return;
  const result = await sandbox.challenge(area.value, spec);
  const passed = result.ok && (result.results || []).every((t) => t.ok);
  const consoles = document.querySelectorAll("#play-console");
  consoles.forEach((el) => renderConsole(el, result));
  const out = document.getElementById(`challenge-out-${lessonId}`);
  if (out) {
    out.innerHTML = passed
      ? `<p class="why" style="color:var(--ok)">All tests passed. The idea is now a skill.</p>`
      : `<p class="why">Not yet. Read the failing test. Change one thing. Run again.</p>`;
  }
  if (passed) {
    updateProgress((p) => {
      p.challenges[lessonId] = true;
      maybeComplete(p, lessonId);
      return p;
    });
    draw();
  }
}

function maybeComplete(progress, lessonId) {
  const lesson = lessonById(lessonId);
  if (!lesson) return;
  if (lessonScore(lesson, progress).done) progress.completed[lessonId] = true;
}

function onClick(event) {
  const copy = event.target.closest("[data-copy]");
  if (copy) {
    navigator.clipboard?.writeText(copy.getAttribute("data-copy") || "");
    copy.textContent = "Copied";
    setTimeout(() => (copy.textContent = "Copy"), 900);
    return;
  }

  const predict = event.target.closest("[data-predict]");
  if (predict) {
    const key = predict.getAttribute("data-predict");
    const choice = Number(predict.getAttribute("data-choice"));
    const [lessonId, index] = key.split(":");
    const lesson = lessonById(lessonId);
    const section = lesson.sections[Number(index)];
    updateProgress((p) => {
      if (choice === section.answer) p.predicts[key] = choice;
      else p.predicts[key] = choice;
      if (choice === section.answer) maybeComplete(p, lessonId);
      return p;
    });
    draw();
    return;
  }

  const quiz = event.target.closest("[data-quiz]");
  if (quiz) {
    const key = quiz.getAttribute("data-quiz");
    const choice = Number(quiz.getAttribute("data-choice"));
    const [lessonId, sectionIndex, qIndex] = key.split(":");
    const lesson = lessonById(lessonId);
    const question = lesson.sections[Number(sectionIndex)].questions[Number(qIndex)];
    updateProgress((p) => {
      p.quizzes[key] = choice;
      if (choice === question.answer) maybeComplete(p, lessonId);
      return p;
    });
    draw();
    return;
  }

  if (event.target.closest("[data-run-play]")) {
    runPlay();
    return;
  }

  const reset = event.target.closest("[data-reset-play]");
  if (reset) {
    const lesson = lessonById(playState.lessonId);
    const starter =
      lesson?.starter ||
      lesson?.sections.find((s) => s.type === "challenge")?.starter ||
      `console.log("the road begins");`;
    playState.code = starter;
    document.querySelectorAll("#play-input").forEach((el) => {
      el.value = starter;
    });
    document.querySelectorAll("#play-gutter, .editor-face .gutter").forEach((el) => {
      el.textContent = lineNumbers(starter);
    });
    return;
  }

  const load = event.target.closest("[data-load-starter]");
  if (load) {
    const spec = challengeFor(load.getAttribute("data-load-starter"));
    if (!spec) return;
    playState.code = spec.starter;
    document.querySelectorAll("#play-input").forEach((el) => {
      el.value = spec.starter;
    });
    document.querySelectorAll("#play-gutter, .editor-face .gutter").forEach((el) => {
      el.textContent = lineNumbers(spec.starter);
    });
    return;
  }

  const ch = event.target.closest("[data-run-challenge]");
  if (ch) {
    runChallenge(ch.getAttribute("data-run-challenge"));
    return;
  }

  const mark = event.target.closest("[data-mark]");
  if (mark) {
    const id = mark.getAttribute("data-mark");
    updateProgress((p) => {
      p.completed[id] = true;
      return p;
    });
    draw();
  }
}

function draw() {
  const route = parseHash();
  const progress = loadProgress();
  if (route.page === "lesson") {
    const lesson = lessonById(route.id);
    if (!lesson) {
      root.innerHTML = home(progress);
    } else {
      updateProgress((p) => {
        p.lastLesson = lesson.id;
        return p;
      });
      root.innerHTML = lessonPage(lesson, loadProgress());
    }
  } else if (route.page === "map") {
    root.innerHTML = mapPage(progress);
  } else if (route.page === "dojo") {
    root.innerHTML = dojoPage(progress);
  } else {
    root.innerHTML = home(progress);
  }
  bindPlay();
  window.scrollTo(0, 0);
}

root.addEventListener("click", onClick);
root.addEventListener("change", (event) => {
  const jump = event.target.closest("[data-jump]");
  if (jump && jump.value) location.hash = `#/lesson/${jump.value}`;
});
window.addEventListener("hashchange", draw);
draw();
