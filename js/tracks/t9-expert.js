export const expert = {
  id: "expert",
  roman: "IX",
  title: "The expert layer",
  blurb: "Memory, proxies, symbols, patterns, functional style, and how to read foreign code.",
  art: "",
  lessons: [
    {
      id: "9-1",
      title: "Memory, references, GC",
      subtitle: "Values live on the heap. You do not free them. You drop the last name.",
      minutes: 16,
      goals: ["See reachability", "Spot a leak-shaped closure", "Know what GC is not"],
      starter: `let root = { child: { n: 1 } };\nroot = null; // the object is now unreachable — GC may take it\nconsole.log("you cannot force a collection from portable JS");\n`,
      sections: [
        {
          type: "prose",
          title: "Reachability is the only rule",
          html: `<p>The garbage collector may free an object when nothing in the running program can reach it by walking from roots (the stack, the global object, captured closures, pending callbacks).</p>
          <p>You do not call <code>free</code>. You let names go: set a binding to <code>null</code>, leave a scope, remove an event listener, clear a timer. Closures keep their environment alive. A long-lived callback that closed over a huge array will pin that array until the callback dies.</p>`,
        },
        {
          type: "trap",
          html: `<p>“I set it to null, so it is gone now.” The collector runs when it wants. Nulling is a hint of unreachability, not a broom. Also, if any other name still points at the object, nothing happened.</p>`,
        },
        {
          type: "quiz",
          questions: [
            {
              prompt: "A setInterval callback closes over a 50MB cache object. You never clear the interval. What happens?",
              options: [
                "The cache is collected after the first tick",
                "The cache stays alive as long as the interval does",
                "JavaScript automatically clones the cache each tick",
                "The engine throws after 50MB",
              ],
              answer: 1,
              why: `<p>The timer is a root. The callback is reachable from the timer. The cache is reachable from the callback. Clear the interval (or don’t capture the cache) if you want that memory back.</p>`,
            },
          ],
        },
      ],
    },
    {
      id: "9-2",
      title: "Proxies and metaprogramming",
      subtitle: "An object that intercepts other objects’ operations.",
      minutes: 20,
      goals: ["Write a get trap", "Know proxies are not free", "See a use case: validation, logging, reactive"],
      starter: `const raw = { n: 1 };\nconst proxy = new Proxy(raw, {\n  get(target, key) {\n    console.log("read", key);\n    return target[key];\n  },\n});\nconsole.log(proxy.n);\n`,
      sections: [
        {
          type: "prose",
          title: "A handler for fundamental operations",
          html: `<p><code>new Proxy(target, handler)</code> wraps <code>target</code>. The handler can trap <code>get</code>, <code>set</code>, <code>has</code>, <code>deleteProperty</code>, <code>apply</code>, and more. Vue’s reactivity, Immer, and many ORMs sit on this idea.</p>
          <p><code>Reflect</code> is the toolbox of default behaviors: inside a trap, <code>return Reflect.get(target, key, receiver)</code> is the honest “do what the engine would have done.”</p>`,
        },
        {
          type: "engine",
          html: `<p>Proxies are not transparent in every way. <code>===</code> compares identity: the proxy is not the target. Some host objects refuse to be proxied. Performance is fine for frameworks, wasteful if you proxy every integer in a hot loop.</p>`,
        },
        {
          type: "challenge",
          title: "withLog",
          html: `<p>Write <code>withLog(obj, log)</code> that returns a proxy. On each <code>get</code>, call <code>log(key)</code> then return the real value.</p>`,
          starter: `function withLog(obj, log) {\n  // return a Proxy\n}\n`,
          exports: ["withLog"],
          tests: [
            {
              name: "returns value and logs key",
              run: `(function () { const keys = []; const p = ctx.withLog({ a: 7 }, (k) => keys.push(k)); return p.a === 7 && keys[0] === "a"; })()`,
            },
          ],
        },
      ],
    },
    {
      id: "9-3",
      title: "Symbols",
      subtitle: "Unique keys that do not collide and do not show up in casual loops.",
      minutes: 16,
      goals: ["Create a symbol", "Use it as a property key", "Meet well-known symbols"],
      starter: `const secret = Symbol("secret");\nconst obj = { visible: 1, [secret]: 2 };\nconsole.log(obj[secret]);\nconsole.log(Object.keys(obj));\n`,
      sections: [
        {
          type: "prose",
          title: "A unique snowflake key",
          html: `<p><code>Symbol("desc")</code> creates a new unique value every time. Two symbols with the same description are not equal. Used as object keys, they hide from <code>Object.keys</code> and <code>for...in</code>. <code>Object.getOwnPropertySymbols</code> finds them.</p>
          <p><strong>Well-known symbols</strong> are how the language lets you hook protocols: <code>Symbol.iterator</code> (you met this), <code>Symbol.toStringTag</code>, <code>Symbol.toPrimitive</code>, <code>Symbol.hasInstance</code>. You do not invent these. You implement them.</p>`,
        },
        {
          type: "challenge",
          title: "tag",
          html: `<p>Write <code>tag(obj, value)</code> that stores <code>value</code> on <code>obj</code> under a symbol kept on <code>tag.key</code> (create it once). Write <code>readTag(obj)</code> that reads it back.</p>`,
          starter: `tag.key = Symbol("tag");\nfunction tag(obj, value) {\n  // store at tag.key\n}\nfunction readTag(obj) {\n  // read\n}\n`,
          exports: ["tag", "readTag"],
          tests: [
            {
              name: "round trip",
              run: `(function () { const o = {}; ctx.tag(o, 5); return ctx.readTag(o) === 5; })()`,
            },
            {
              name: "hidden from keys",
              run: `(function () { const o = {}; ctx.tag(o, 5); return !Object.keys(o).length; })()`,
            },
          ],
        },
      ],
    },
    {
      id: "9-4",
      title: "Patterns that actually show up",
      subtitle: "Factory, singleton-by-module, observer, adapter — without the enterprise costume.",
      minutes: 18,
      goals: ["Recognize four patterns in JS clothing", "Implement observer", "Prefer modules to singletons"],
      starter: `function createBus() {\n  const listeners = new Set();\n  return {\n    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },\n    emit(event) { for (const fn of listeners) fn(event); },\n  };\n}\nconst bus = createBus();\nconst off = bus.on((e) => console.log(e));\nbus.emit("dawn");\noff();\n`,
      sections: [
        {
          type: "prose",
          title: "Patterns are names for shapes you already know",
          html: `<ul>
            <li><strong>Factory</strong> — a function that returns a new object. You have written many.</li>
            <li><strong>Module singleton</strong> — a file evaluates once; its exports are the one instance. This is the JS way to share a bus or a config. You rarely need a <code>getInstance()</code> class.</li>
            <li><strong>Observer / event bus</strong> — subscribe, emit, unsubscribe. DOM events are this. The starter is this.</li>
            <li><strong>Adapter</strong> — wrap a foreign shape so your code can stay clean. <code>localStorage</code> behind <code>{ get, set }</code>.</li>
          </ul>
          <p>Skip the 1990s pattern catalog until a shape hurts twice. Then name it.</p>`,
        },
        {
          type: "challenge",
          title: "createBus",
          html: `<p>Write <code>createBus()</code> returning <code>{ on(fn), emit(event) }</code>. <code>on</code> returns an unsubscribe function. Multiple listeners all hear <code>emit</code>.</p>`,
          starter: `function createBus() {\n  // observer\n}\n`,
          exports: ["createBus"],
          tests: [
            {
              name: "emits to listener",
              run: `(function () { const b = ctx.createBus(); let got = null; b.on((e) => { got = e; }); b.emit("x"); return got === "x"; })()`,
            },
            {
              name: "unsubscribe",
              run: `(function () { const b = ctx.createBus(); let n = 0; const off = b.on(() => { n++; }); off(); b.emit("x"); return n === 0; })()`,
            },
          ],
        },
      ],
    },
    {
      id: "9-5",
      title: "Functional style in JS",
      subtitle: "Immutability, pure functions, and composition — without abandoning objects.",
      minutes: 18,
      goals: ["Write a pure function", "Compose small functions", "Know the limits"],
      starter: `const double = (n) => n * 2;\nconst inc = (n) => n + 1;\nconst pipe = (n, ...fns) => fns.reduce((v, fn) => fn(v), n);\nconsole.log(pipe(3, double, inc)); // 7\n`,
      sections: [
        {
          type: "prose",
          title: "Purity is a gift you give the reader",
          html: `<p>A <strong>pure</strong> function’s result depends only on its arguments and it mutates nothing outside itself. Same input, same output, no surprise emails sent.</p>
          <p>JavaScript will not enforce this. You choose it. Pure cores (money math, transforms, rules) plus a thin impure shell (DOM, network, time) is a design that scales.</p>
          <p><code>map</code>, <code>filter</code>, <code>reduce</code>, closures, and first-class functions mean JS is a decent functional language wearing an OO coat. Use both lungs.</p>`,
        },
        {
          type: "challenge",
          title: "pipe",
          html: `<p>Write <code>pipe(value, ...fns)</code> that runs the functions left to right, feeding each result to the next.</p>`,
          starter: `function pipe(value, ...fns) {\n  // left to right\n}\n`,
          exports: ["pipe"],
          tests: [
            { name: "double then inc", run: `ctx.pipe(3, (n) => n * 2, (n) => n + 1) === 7` },
            { name: "no fns", run: `ctx.pipe(5) === 5` },
          ],
        },
      ],
    },
    {
      id: "9-6",
      title: "How to read foreign code",
      subtitle: "The last skill: walking into a file you did not write and finding the model.",
      minutes: 16,
      goals: ["Ask the four questions", "Find the public surface first", "Debug with a model, not with panic"],
      starter: `// A stranger's module. What is the public surface?\n// What values move? What is hidden? What can fail?\n\nfunction createStore(init) {\n  let state = init;\n  const subs = new Set();\n  return {\n    get() { return state; },\n    set(next) {\n      state = next;\n      for (const fn of subs) fn(state);\n    },\n    subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },\n  };\n}\n`,
      sections: [
        {
          type: "prose",
          title: "Four questions, every time",
          html: `<ol>
            <li><strong>What is the public surface?</strong> Exports, returned object, class methods. Ignore private helpers until you need them.</li>
            <li><strong>What values move?</strong> Types, shapes, who owns mutation.</li>
            <li><strong>What is the model?</strong> One sentence. “This is a store with subscribe.” If you cannot say it, you cannot change it.</li>
            <li><strong>What can fail?</strong> Thrown errors, rejected promises, nulls at the edges.</li>
          </ol>
          <p>Then you predict. Then you log. Then you change one thing. The academy’s rhythm never stops being useful. Frameworks will come and go. This reading muscle is the career.</p>`,
        },
        {
          type: "scribe",
          html: `<p>You made it to the last gate. You are not done — nobody is — but you now have the map: values, bindings, control, functions, prototypes, collections, the loop, modules, and a few sharp tools. Go back to any lesson that still feels like a slogan. Teach it out loud. Then build something that scares you a little.</p>`,
        },
        {
          type: "challenge",
          title: "createStore",
          html: `<p>Implement the stranger’s store: <code>createStore(init)</code> returns <code>{ get, set, subscribe }</code>. <code>subscribe(fn)</code> calls <code>fn</code> whenever <code>set</code> happens, and returns unsubscribe.</p>`,
          starter: `function createStore(init) {\n  // get, set, subscribe\n}\n`,
          exports: ["createStore"],
          tests: [
            { name: "get init", run: `ctx.createStore(3).get() === 3` },
            {
              name: "set and notify",
              run: `(function () { const s = ctx.createStore(0); let v = null; s.subscribe((x) => { v = x; }); s.set(9); return s.get() === 9 && v === 9; })()`,
            },
            {
              name: "unsubscribe",
              run: `(function () { const s = ctx.createStore(0); let n = 0; const off = s.subscribe(() => { n++; }); off(); s.set(1); return n === 0; })()`,
            },
          ],
        },
      ],
    },
  ],
};
