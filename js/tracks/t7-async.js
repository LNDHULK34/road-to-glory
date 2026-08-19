export const asyncTrack = {
  id: "async",
  roman: "VII",
  title: "Async",
  blurb: "The event loop, callbacks, promises, async/await, and how JavaScript waits without freezing.",
  art: "",
  lessons: [
    {
      id: "7-1",
      title: "The event loop",
      subtitle: "One stack. A queue of jobs. Nothing runs in parallel inside your JS.",
      minutes: 24,
      goals: ["Draw stack + queue + heap", "Know why setTimeout(0) is not zero", "Meet microtasks"],
      starter: `console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");\n`,
      sections: [
        {
          type: "prose",
          title: "JavaScript is single-threaded (your code is)",
          html: `<p>Your JavaScript runs on one call stack. Two functions do not truly run at the same moment in one realm. What we call “async” is: <em>start a host job, keep going, run the leftover later</em>.</p>
          <p>The <strong>event loop</strong> is the host’s forever process:</p>
          <ol>
            <li>If the stack is empty, take the next job from a queue and run it to completion.</li>
            <li>There are two famous queues: the <strong>macrotask</strong> queue (<code>setTimeout</code>, I/O, UI events) and the <strong>microtask</strong> queue (promise reactions, <code>queueMicrotask</code>).</li>
            <li>After every macrotask, the engine drains <em>all</em> microtasks before painting or taking the next timeout.</li>
          </ol>`,
        },
        {
          type: "engine",
          html: `<p>That is why the starter logs <code>A D C B</code>: <code>A</code> and <code>D</code> are synchronous. The promise’s <code>then</code> is a microtask (C). The timeout is a macrotask (B) and waits its turn.</p>`,
        },
        {
          type: "trap",
          html: `<p>“<code>setTimeout(fn, 0)</code> runs immediately.” It runs as soon as the stack is clear <em>and</em> existing microtasks are done <em>and</em> the host has a free slice. Zero means “soonest timeout,” not “now.”</p>`,
        },
        {
          type: "predict",
          prompt: "Order of logs?",
          code: `console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");`,
          options: [`A B C D`, `A D B C`, `A D C B`, `A C D B`],
          answer: 2,
          why: `<p>Sync: A, D. Microtask: C. Macrotask: B. Remember: <strong>A D C B</strong>.</p>`,
        },
        {
          type: "quiz",
          questions: [
            {
              prompt: "When can the event loop start a new macrotask?",
              options: [
                "Anytime, even in the middle of a function",
                "Only when the call stack is empty",
                "Only after a page refresh",
                "Only inside async functions",
              ],
              answer: 1,
              why: `<p>Run-to-completion: a function is not interrupted by a timeout. That is why a tight <code>while (true) {}</code> freezes a tab — the loop never sees an empty stack.</p>`,
            },
          ],
        },
      ],
    },
    {
      id: "7-2",
      title: "Callbacks",
      subtitle: "“When you finish, call this function.” The oldest way to wait.",
      minutes: 16,
      goals: ["See inversion of control", "Feel callback hell as a structure problem", "Always handle the error argument"],
      starter: `function later(fn) {\n  setTimeout(fn, 20);\n}\nlater(() => console.log("after a blink"));\nconsole.log("now");\n`,
      sections: [
        {
          type: "prose",
          title: "You hand over the continuation",
          html: `<p>A callback is a function you pass so someone else can call it later. That is <strong>inversion of control</strong>: you no longer decide when your code runs.</p>
          <p>Node’s old style is <code>fn(err, data)</code> — error first. Forget the <code>err</code> check and you will treat a failure as data.</p>
          <p>Nesting callbacks becomes a pyramid. Promises were invented to flatten that pyramid into a chain, then <code>async/await</code> to make the chain look like straight-line code. Same event loop. Better spelling.</p>`,
        },
        {
          type: "challenge",
          title: "withDelay",
          html: `<p>Write <code>withDelay(fn, ms)</code> that returns a new function. When that function is called with arguments, it calls <code>fn(...args)</code> after <code>ms</code> using <code>setTimeout</code>. (In this sandbox, tests will use <code>ms = 0</code> and inspect the return shape — actually: write <code>callSoon(fn)</code> that calls <code>fn</code> with no args via <code>setTimeout(..., 0)</code> and returns the string <code>"scheduled"</code>.)</p>`,
          starter: `function callSoon(fn) {\n  // setTimeout 0, return "scheduled"\n}\n`,
          exports: ["callSoon"],
          tests: [
            { name: "returns scheduled", run: `ctx.callSoon(function () {}) === "scheduled"` },
            { name: "is a function", run: `typeof ctx.callSoon === "function"` },
          ],
        },
      ],
    },
    {
      id: "7-3",
      title: "Promises",
      subtitle: "A promise is an object that represents a value that may arrive later.",
      minutes: 28,
      goals: ["pending / fulfilled / rejected", "then / catch / finally", "Promise.all and race"],
      starter: `const p = Promise.resolve(21);\np.then((n) => n * 2).then((n) => console.log(n));\n`,
      sections: [
        {
          type: "prose",
          title: "Three states, one landing",
          html: `<p>A promise is <strong>pending</strong>, then it settles once: <strong>fulfilled</strong> with a value, or <strong>rejected</strong> with a reason. It never unsittles.</p>
          <p><code>then(onSuccess, onFail)</code> returns a <em>new</em> promise. Whatever you return inside becomes the fulfillment of that next promise. If you throw, or return a rejected promise, the chain rejects.</p>
          <p><code>catch</code> is <code>then(undefined, onFail)</code>. <code>finally</code> runs on either path and passes the value through.</p>`,
        },
        {
          type: "code",
          title: "Building one by hand",
          code: `function wait(ms) {\n  return new Promise((resolve) => {\n    setTimeout(resolve, ms);\n  });\n}\nwait(10).then(() => console.log("done"));`,
          caption: "The executor runs now. resolve is how you fulfill. reject is how you fail.",
        },
        {
          type: "prose",
          title: "Waiting for many",
          html: `<ul>
            <li><code>Promise.all(arr)</code> — fulfill when all fulfill; reject on the first rejection.</li>
            <li><code>Promise.allSettled(arr)</code> — wait for all, never rejects; each result is <code>{status, value|reason}</code>.</li>
            <li><code>Promise.race(arr)</code> — settle the same way the first settler does.</li>
            <li><code>Promise.any(arr)</code> — fulfill with the first fulfillment; reject only if all reject.</li>
          </ul>`,
        },
        {
          type: "trap",
          html: `<p>“Forget to return the inner promise.” Then <code>then</code> fulfills with <code>undefined</code> and your chain lies. If the next step is async, <code>return</code> it.</p>`,
        },
        {
          type: "predict",
          prompt: "What does the second then receive?",
          code: `Promise.resolve(2)\n  .then((n) => n + 1)\n  .then((n) => console.log(n));`,
          options: [`2`, `3`, `undefined`, `a Promise`],
          answer: 1,
          why: `<p>The first <code>then</code> returns <code>3</code>. That becomes the fulfillment value of the next promise. The second <code>then</code> logs <code>3</code>.</p>`,
        },
        {
          type: "challenge",
          title: "doubleLater",
          html: `<p>Write <code>doubleLater(n)</code> that returns a promise that fulfills with <code>n * 2</code>. Use <code>Promise.resolve</code> or <code>new Promise</code>.</p>`,
          starter: `function doubleLater(n) {\n  // return a promise for n * 2\n}\n`,
          exports: ["doubleLater"],
          tests: [
            {
              name: "returns a thenable",
              run: `typeof ctx.doubleLater(2).then === "function"`,
            },
            {
              name: "fulfills with double",
              run: `ctx.doubleLater(21).then((n) => n === 42)`,
            },
          ],
        },
      ],
    },
    {
      id: "7-4",
      title: "async / await",
      subtitle: "Syntactic sugar that still returns promises. The stack is still the loop.",
      minutes: 22,
      goals: ["await pauses the async function", "try/catch around await", "Know an async function always returns a promise"],
      starter: `async function load() {\n  const n = await Promise.resolve(21);\n  return n * 2;\n}\nload().then((n) => console.log(n));\n`,
      sections: [
        {
          type: "prose",
          title: "await is yield for promises",
          html: `<p>An <code>async function</code> always returns a promise. <code>return 5</code> fulfills with <code>5</code>. A thrown error rejects.</p>
          <p><code>await expr</code> waits for <code>expr</code> to settle (if it is a thenable). The function pauses. The event loop is free to run other jobs. When the promise fulfills, the function resumes with the value. If it rejects, the rejection becomes a thrown error at the <code>await</code> line — so <code>try/catch</code> works.</p>`,
        },
        {
          type: "code",
          title: "Sequential vs parallel",
          code: `// sequential — second waits for first\nconst a = await fetchA();\nconst b = await fetchB();\n\n// parallel — start both, then wait\nconst [a2, b2] = await Promise.all([fetchA(), fetchB()]);`,
        },
        {
          type: "trap",
          html: `<p>“<code>await</code> blocks the thread.” It blocks <em>that async function</em>, not the thread. Other events still run. A busy sync loop blocks the thread. Await does not.</p>`,
        },
        {
          type: "predict",
          prompt: "What does asyncFn() return immediately?",
          code: `async function asyncFn() {\n  return 1;\n}\nconsole.log(asyncFn() instanceof Promise);`,
          options: [`false — it returns 1`, `true — it returns a promise`, `It throws`, `undefined`],
          answer: 1,
          why: `<p>Even <code>return 1</code> is wrapped. Callers always get a promise.</p>`,
        },
        {
          type: "challenge",
          title: "addAsync",
          html: `<p>Write <code>async function addAsync(a, b)</code> that awaits <code>Promise.resolve(a)</code> and <code>Promise.resolve(b)</code> and returns their sum.</p>`,
          starter: `async function addAsync(a, b) {\n  // await both, return sum\n}\n`,
          exports: ["addAsync"],
          tests: [
            { name: "returns promise", run: `typeof ctx.addAsync(1, 2).then === "function"` },
            { name: "sums", run: `ctx.addAsync(1, 2).then((n) => n === 3)` },
          ],
        },
      ],
    },
    {
      id: "7-5",
      title: "Concurrency patterns",
      subtitle: "How to wait well: all, pool, cancellation thinking.",
      minutes: 16,
      goals: ["Choose all vs allSettled", "Avoid serial awaits in a loop by accident", "Think about cancellation"],
      starter: `async function sumAll(promises) {\n  const vals = await Promise.all(promises);\n  return vals.reduce((a, b) => a + b, 0);\n}\nsumAll([Promise.resolve(1), Promise.resolve(2)]).then(console.log);\n`,
      sections: [
        {
          type: "prose",
          title: "The accidental queue",
          html: `<p>This is a classic footgun:</p>
          <pre><code>for (const id of ids) {\n  await fetchOne(id); // each waits for the previous\n}</code></pre>
          <p>If the fetches are independent, you just turned a parallel problem into a line at the bakery. Map to promises, then <code>await Promise.all</code>. If you need a limit (only 4 at a time), write a pool — or use a tiny library. Do not pretend the bakery line was a design.</p>`,
        },
        {
          type: "scribe",
          html: `<p><code>AbortController</code> is how modern hosts cancel fetch. You pass <code>signal</code> in. You abort. The promise rejects with an abort error. Even if this sandbox cannot hit the network, remember the shape: cancellation is a signal object, not a dream.</p>`,
        },
        {
          type: "challenge",
          title: "firstOf",
          html: `<p>Write <code>firstOf(promises)</code> that is a thin wrapper around <code>Promise.race</code>.</p>`,
          starter: `function firstOf(promises) {\n  // race\n}\n`,
          exports: ["firstOf"],
          tests: [
            { name: "races", run: `ctx.firstOf([Promise.resolve(7), new Promise(() => {})]).then((n) => n === 7)` },
          ],
        },
      ],
    },
  ],
};
