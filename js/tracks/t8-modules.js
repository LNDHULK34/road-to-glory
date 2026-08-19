export const modules = {
  id: "modules",
  roman: "VIII",
  title: "Modules",
  blurb: "Why files become boundaries. CommonJS, ES modules, import/export, and cycles.",
  art: "./assets/track-modules.jpg",
  lessons: [
    {
      id: "8-1",
      title: "Why modules exist",
      subtitle: "A module is a file with a locked door. Only exports leave.",
      minutes: 16,
      goals: ["See the global namespace problem", "Name the public surface", "Treat a file as a unit of meaning"],
      starter: `// Imagine two files. This playground is one room,\n// so we model the idea with a factory — the same shape as a module.\n\nfunction mathModule() {\n  function add(a, b) { return a + b; }\n  function secret() { return 42; }\n  return { add }; // public surface. secret stays inside.\n}\n\nconst math = mathModule();\nconsole.log(math.add(2, 3));\nconsole.log(typeof math.secret);\n`,
      sections: [
        {
          type: "prose",
          title: "The old wound",
          html: `<p>Early JavaScript had one giant shared scope: the page. Two scripts both declaring <code>function init()</code> would overwrite each other. Libraries invented the module pattern (an IIFE that returns a public object) to hide names.</p>
          <p>Real modules make that pattern a language feature:</p>
          <ul>
            <li>Each file has its own scope. A top-level <code>const</code> is not global.</li>
            <li>You mark what leaves with <code>export</code>.</li>
            <li>You name what enters with <code>import</code>.</li>
            <li>The file runs at most once. Importers share the same live bindings.</li>
          </ul>`,
        },
        {
          type: "scribe",
          html: `<p>A module is not “a folder of code.” It is a <em>boundary</em>. Design the exports the way you design a class’s public methods: small, honest, stable. Hide the rest.</p>`,
        },
        {
          type: "quiz",
          questions: [
            {
              prompt: "Two files import { count } from the same module and one of them increments it (if it is a live binding). What is true?",
              options: [
                "Each file gets a frozen copy.",
                "They share one live binding; both see the new value.",
                "The second import throws.",
                "Only the first importer can read it.",
              ],
              answer: 1,
              why: `<p>ES modules export live bindings, not snapshots. That is different from CommonJS, which hands you the <code>exports</code> object (also shared, but copied as values when you destructure). We compare them next.</p>`,
            },
          ],
        },
        {
          type: "challenge",
          title: "createModule",
          html: `<p>Write <code>createModule()</code> that hides a private <code>n</code> starting at <code>0</code> and returns <code>{ inc, value }</code>. This is the module pattern: the ancestor of real modules.</p>`,
          starter: `function createModule() {\n  // private n, public inc + value\n}\n`,
          exports: ["createModule"],
          tests: [
            {
              name: "inc and value",
              run: `(function () { const m = ctx.createModule(); m.inc(); m.inc(); return m.value() === 2; })()`,
            },
            {
              name: "instances are isolated",
              run: `(function () { const a = ctx.createModule(); const b = ctx.createModule(); a.inc(); return a.value() === 1 && b.value() === 0; })()`,
            },
          ],
        },
      ],
    },
    {
      id: "8-2",
      title: "CommonJS",
      subtitle: "require and module.exports — the Node classic, still everywhere.",
      minutes: 16,
      goals: ["Read a CJS file", "Know module.exports vs exports", "See it is synchronous and cached"],
      starter: `// Modeled CommonJS — the real keywords only work in Node files.\nconst cache = {};\nfunction requireFake(name, factory) {\n  if (!cache[name]) cache[name] = factory();\n  return cache[name];\n}\nconst math = requireFake("math", () => {\n  function add(a, b) { return a + b; }\n  return { add };\n});\nconsole.log(math.add(2, 3));\n`,
      sections: [
        {
          type: "prose",
          title: "The Node dialect",
          html: `<p>In CommonJS (classic Node):</p>
          <pre><code>// math.js\nfunction add(a, b) { return a + b; }\nmodule.exports = { add };\n\n// app.js\nconst { add } = require("./math");</code></pre>
          <p><code>require</code> is a function. It loads, wraps, and evaluates the file synchronously, then caches <code>module.exports</code>. The next <code>require</code> of the same path gets the same object.</p>
          <p><code>exports</code> is a shorthand alias for <code>module.exports</code> at the start of the file. If you write <code>exports.add = add</code>, you are adding a property to that object. If you write <code>exports = { add }</code>, you only rebound a local name — the real export is still the original object. Assign the whole API with <code>module.exports = ...</code>.</p>`,
        },
        {
          type: "trap",
          html: `<p>“Destructuring <code>const { add } = require('./math')</code> stays live.” It copies the current value of <code>add</code> off the exports object. If the module later changes <code>exports.add</code>, your binding does not update. ES <code>import { add }</code> <em>does</em> stay live. This difference bites people who mix systems.</p>`,
        },
        {
          type: "challenge",
          title: "defineCjs",
          html: `<p>Write <code>defineCjs(factory)</code> that calls <code>factory(exports, module)</code> with <code>module = { exports: {} }</code> and <code>exports === module.exports</code> at the start, then returns <code>module.exports</code> (so reassigning <code>module.exports</code> inside the factory wins).</p>`,
          starter: `function defineCjs(factory) {\n  // module.exports ritual\n}\n`,
          exports: ["defineCjs"],
          tests: [
            {
              name: "property on exports",
              run: `ctx.defineCjs((exports) => { exports.x = 1; }).x === 1`,
            },
            {
              name: "reassign module.exports",
              run: `ctx.defineCjs((exports, module) => { module.exports = { y: 2 }; }).y === 2`,
            },
          ],
        },
      ],
    },
    {
      id: "8-3",
      title: "ES modules",
      subtitle: "import and export are static. The graph is known before anything runs.",
      minutes: 22,
      goals: ["Named vs default exports", "Read static import syntax", "Know type=module / .mjs"],
      starter: `// ES module syntax cannot run inside this Function sandbox.\n// Learn the shapes here, then use them in real files.\n\n// export function add(a, b) { return a + b; }\n// export default function main() {}\n// import add, { add as plus } from "./math.js";\n\nconsole.log("modules are files with locked doors");\n`,
      sections: [
        {
          type: "prose",
          title: "The syntax you will write daily",
          html: `<pre><code>// math.js\nexport function add(a, b) { return a + b; }\nexport const PI = 3.14;\nexport default function mathName() { return "math"; }\n\n// app.js\nimport mathName, { add, PI } from "./math.js";\nimport * as math from "./math.js";</code></pre>
          <p><strong>Named exports</strong> are the honest default: many doors, each with a name. <strong>Default export</strong> is one extra anonymous-ish door. A file may have many named and at most one default.</p>
          <p>Imports are static: they must be at the top level (not inside <code>if</code>). That lets bundlers shake unused exports out of the graph (<em>tree shaking</em>).</p>`,
        },
        {
          type: "prose",
          title: "How the host finds a module",
          html: `<ul>
            <li>Browsers: <code>&lt;script type="module" src="./app.js"&gt;</code>. Paths are URLs. You usually include the <code>.js</code>.</li>
            <li>Node: <code>"type": "module"</code> in <code>package.json</code>, or <code>.mjs</code> files. CommonJS remains <code>.cjs</code> / default in older packages.</li>
          </ul>
          <p>This academy itself is an ES module graph: <code>index.html</code> loads <code>app.js</code> with <code>type="module"</code>, which imports the tracks. You are standing inside the thing you are learning.</p>`,
        },
        {
          type: "engine",
          html: `<p>Loading phases: construct the graph → instantiate (create live bindings, no user code yet) → evaluate (run the bodies, depth-first, dependencies first). Cycles are allowed because bindings exist before evaluation. That is why a cycle can see an export as <code>undefined</code> if it reads too early — the other file has not finished running.</p>`,
        },
        {
          type: "quiz",
          questions: [
            {
              prompt: "Which is legal ES module code?",
              options: [
                "if (dev) import x from './x.js'",
                "import { add } from './math.js'",
                "require('./math') inside a browser module without a bundler",
                "export = function () {}",
              ],
              answer: 1,
              why: `<p>Static <code>import</code> at the top level is the ES module way. Conditional import uses <code>import()</code> (next lesson). <code>require</code> is CommonJS. <code>export =</code> is TypeScript/CJS flavor.</p>`,
            },
            {
              prompt: "Why prefer named exports for a utility file?",
              options: [
                "They are faster at runtime, always",
                "The names are explicit, rename-safe, and tree-shakeable",
                "Default exports are illegal",
                "Named exports are not live bindings",
              ],
              answer: 1,
              why: `<p>Named exports document the surface. Tools can drop unused names. Defaults are fine for “this file <em>is</em> a component,” not for a junk drawer.</p>`,
            },
          ],
        },
      ],
    },
    {
      id: "8-4",
      title: "Dynamic import and cycles",
      subtitle: "import() is a function that returns a promise. Cycles are legal and sharp.",
      minutes: 18,
      goals: ["Use import() for on-demand code", "Understand a circular dependency", "Keep cycles shallow or break them"],
      starter: `// Dynamic import shape:\n// const mod = await import("./heavy.js");\n// mod.run();\n\nconsole.log("import() is just a promise for a module namespace");\n`,
      sections: [
        {
          type: "prose",
          title: "Load later",
          html: `<p><code>import(specifier)</code> is an expression. It returns a promise that fulfills with the module namespace object (<code>{ default, named... }</code>). Use it for:</p>
          <ul>
            <li>code-splitting a heavy feature</li>
            <li>choosing a module at runtime</li>
            <li>loading only after a user action</li>
          </ul>
          <p>It is still a real module, not <code>eval</code>. The specifier is usually a string the bundler can see, or a fully computed URL in the browser.</p>`,
        },
        {
          type: "prose",
          title: "Cycles",
          html: `<p>If <code>a.js</code> imports <code>b.js</code> and <code>b.js</code> imports <code>a.js</code>, the graph has a cycle. ES modules still instantiate all bindings first, then evaluate. During evaluation, reading an export that has not been initialized yet gives <code>undefined</code> (or a TDZ error for <code>let</code>/<code>const</code>).</p>
          <p>Fix cycles by extracting the shared bit into a third module, or by importing only types/functions that run later (after both files have evaluated). Do not “just add more imports” and hope.</p>`,
        },
        {
          type: "challenge",
          title: "namespaceOf",
          html: `<p>Write <code>namespaceOf(mod)</code> that takes a fake module object and returns its keys sorted, modeling what <code>Object.keys</code> on a module namespace looks like (no default special-case needed).</p>`,
          starter: `function namespaceOf(mod) {\n  // sorted keys\n}\n`,
          exports: ["namespaceOf"],
          tests: [
            {
              name: "sorts",
              run: `JSON.stringify(ctx.namespaceOf({ add: 1, PI: 3, default: 0 })) === JSON.stringify(["PI", "add", "default"].sort())`,
            },
          ],
        },
      ],
    },
  ],
};
