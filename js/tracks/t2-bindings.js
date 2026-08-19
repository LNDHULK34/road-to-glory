export const bindings = {
  id: "bindings",
  roman: "II",
  title: "Bindings",
  blurb: "Names for values. let, const, scope, hoisting, the TDZ, and the ghost of var.",
  art: "",
  lessons: [
    {
      id: "2-1",
      title: "let, const, and the myth of variables",
      subtitle: "You are not creating boxes of clay. You are hanging name tags on values.",
      minutes: 20,
      goals: ["Prefer const until a name must move", "See reassignment vs mutation", "Stop saying “const is immutable”"],
      starter: `const score = 10;\n// score = 11; // would throw\n\nconst user = { name: "Ada" };\nuser.name = "Grace";\nconsole.log(user);\n`,
      sections: [
        {
          type: "prose",
          title: "A binding is a name → value connection",
          html: `<p>When you write <code>const score = 10;</code> you create a <strong>binding</strong> named <code>score</code> that currently refers to the value <code>10</code>.</p>
          <p><code>let</code> bindings can be pointed at a new value later: <code>score = 11</code>. <code>const</code> bindings cannot be rebound. That is all <code>const</code> guarantees.</p>`,
        },
        {
          type: "trap",
          html: `<p>“<code>const</code> means immutable.” No. <code>const</code> means <em>the name cannot be retargeted</em>. If the value is an object, its properties can still change. Immutability is a discipline (or a library). <code>const</code> is a seatbelt for names.</p>`,
        },
        {
          type: "code",
          title: "Rebind vs mutate",
          code: `const user = { name: "Ada" };\nuser.name = "Grace"; // mutation: same object, new property value\n// user = { name: "Alan" }; // rebinding: illegal with const\n\nlet count = 0;\ncount = 1; // rebinding: legal with let`,
        },
        {
          type: "prose",
          title: "A craftsman’s default",
          html: `<p>Start with <code>const</code>. Switch to <code>let</code> when a name must walk (a loop counter, an accumulator you update). This is not fashion. It tells the next reader: “this name is a fact” versus “this name is a moving cursor.”</p>
          <p>Declare bindings as close as possible to first use. Do not hoist a pile of names to the top of a function like a C program from 1989.</p>`,
        },
        {
          type: "predict",
          title: "What survives?",
          prompt: "What gets logged?",
          code: `const bag = ["lantern"];\nbag.push("map");\nconsole.log(bag.length);`,
          options: [`1`, `2`, `It throws because bag is const.`, `undefined`],
          answer: 1,
          why: `<p><code>push</code> mutates the array object. The binding <code>bag</code> still points at the same array. <code>const</code> is happy. Length is <code>2</code>.</p>`,
        },
        {
          type: "challenge",
          title: "swapNames",
          html: `<p>Write <code>swapNames(user)</code> that mutates the given object: swap <code>first</code> and <code>last</code> using a <code>let</code> temporary, and return the same object. Do not create a new object.</p>`,
          starter: `function swapNames(user) {\n  // mutate user, return user\n}\n\nconst u = { first: "Ada", last: "Lovelace" };\nconsole.log(swapNames(u));\n`,
          exports: ["swapNames"],
          tests: [
            {
              name: "swaps fields",
              run: `const u = { first: "Ada", last: "Lovelace" }; const r = ctx.swapNames(u); return r.first === "Lovelace" && r.last === "Ada";`,
            },
            {
              name: "same object identity",
              run: `const u = { first: "A", last: "B" }; return ctx.swapNames(u) === u;`,
            },
          ],
        },
      ],
    },
    {
      id: "2-2",
      title: "Scope: where names live",
      subtitle: "A name is only real inside its enclosing braces — and that fact builds the rest of the language.",
      minutes: 22,
      goals: ["See global, function, and block scope", "Shadow a name on purpose", "Draw a scope nest"],
      starter: `const road = "outside";\n{\n  const road = "inside";\n  console.log(road);\n}\nconsole.log(road);\n`,
      sections: [
        {
          type: "prose",
          title: "Scope is the set of names you may use",
          html: `<p>Every binding lives in a <strong>scope</strong> — a region of source text where that name can be seen.</p>
          <ul>
            <li><strong>Global scope</strong> — the outermost script. Visible everywhere (and therefore dangerous).</li>
            <li><strong>Function scope</strong> — names declared inside a function.</li>
            <li><strong>Block scope</strong> — names declared with <code>let</code>/<code>const</code> inside <code>{ ... }</code>, including <code>if</code> and <code>for</code>.</li>
          </ul>
          <p>When the engine sees a name, it looks in the current scope, then the parent, then the parent, until the global. That walk is the <strong>scope chain</strong>.</p>`,
        },
        {
          type: "code",
          title: "Shadowing",
          code: `const lamp = "gold";\nfunction room() {\n  const lamp = "blue";\n  console.log(lamp); // "blue" — inner name hides the outer\n}\nroom();\nconsole.log(lamp); // "gold"`,
          caption: "The inner lamp does not overwrite the outer one. It is a different binding that happens to share a spelling.",
        },
        {
          type: "engine",
          html: `<p>Scope is decided <em>where the code is written</em>, not where the function is called. This is <strong>lexical scope</strong>. It is the foundation of closures. If scope were dynamic (depending on the caller), JavaScript would be a different, meaner language.</p>`,
        },
        {
          type: "predict",
          title: "Which lamp?",
          prompt: "What is logged?",
          code: `let x = 1;\n{\n  let x = 2;\n  {\n    console.log(x);\n  }\n}`,
          options: [`1`, `2`, `undefined`, `ReferenceError`],
          answer: 1,
          why: `<p>The log sits in the innermost block. That block has no <code>x</code> of its own, so the engine walks out one level and finds <code>2</code>.</p>`,
        },
        {
          type: "challenge",
          title: "makeCounter is later — first, lookup",
          html: `<p>Write <code>lookup(name, scopes)</code> where <code>scopes</code> is an array of objects from innermost to outermost, e.g. <code>[{x: 2}, {x: 1, y: 9}]</code>. Return the first value found for <code>name</code>, or <code>undefined</code> if none of the objects has that key. Use <code>Object.prototype.hasOwnProperty.call(scope, name)</code> so a value of <code>undefined</code> still counts as found.</p>`,
          starter: `function lookup(name, scopes) {\n  // walk inward -> outward\n}\n`,
          exports: ["lookup"],
          tests: [
            {
              name: "finds inner first",
              run: `ctx.lookup("x", [{ x: 2 }, { x: 1 }]) === 2`,
            },
            {
              name: "walks out",
              run: `ctx.lookup("y", [{ x: 2 }, { x: 1, y: 9 }]) === 9`,
            },
            {
              name: "missing is undefined",
              run: `ctx.lookup("z", [{ x: 1 }]) === undefined`,
            },
            {
              name: "stored undefined still counts",
              run: `Object.prototype.hasOwnProperty.call({ a: undefined }, "a") && ctx.lookup("a", [{ a: undefined }]) === undefined && ctx.lookup("a", [{ a: undefined }]) === undefined`,
            },
          ],
        },
      ],
    },
    {
      id: "2-3",
      title: "Hoisting and the Temporal Dead Zone",
      subtitle: "Declarations are known before the line runs. Initialization is not.",
      minutes: 22,
      goals: ["Separate declaration from initialization", "Feel the TDZ", "Read a function declaration as hoisted fully"],
      starter: `console.log("ready to meet the TDZ");\n// console.log(hidden);\n// let hidden = 1;\n`,
      sections: [
        {
          type: "prose",
          title: "The engine reads twice",
          html: `<p>Before a scope runs, the engine walks it and notes every declaration. That is why people say names are <strong>hoisted</strong> — as if they were lifted to the top.</p>
          <p>The slogan is sloppy. What is lifted is the <em>fact that the name exists</em>. Whether you may use it yet depends on the keyword:</p>
          <ul>
            <li><code>function foo() {}</code> — the whole function is available throughout the scope.</li>
            <li><code>var x = 1</code> — the name exists from the start, value <code>undefined</code> until the line runs.</li>
            <li><code>let</code> / <code>const</code> — the name exists, but touching it before the line runs throws. That forbidden stretch is the <strong>Temporal Dead Zone</strong>.</li>
          </ul>`,
        },
        {
          type: "code",
          title: "TDZ in one breath",
          code: `{\n  // TDZ for token starts here\n  // console.log(token); // ReferenceError\n  const token = "gold";\n  console.log(token); // safe\n}`,
        },
        {
          type: "engine",
          html: `<p>The TDZ exists so <code>const</code> can be actually constant and so you cannot observe a binding in a half-born state. It is a kindness that feels like a slap the first time.</p>`,
        },
        {
          type: "trap",
          html: `<p>“Let is not hoisted.” It is. If it were not, the error would be “token is not defined,” the same as a typo. Instead you get a TDZ <code>ReferenceError</code>: the engine knows the name and refuses you. That distinction matters when you debug.</p>`,
        },
        {
          type: "predict",
          title: "Function declarations",
          prompt: "Does this run?",
          code: `console.log(greet("Ada"));\nfunction greet(name) {\n  return "hi " + name;\n}`,
          options: [
            `It throws because greet is used before it is written.`,
            `It logs "hi Ada".`,
            `It logs undefined.`,
            `It logs the function source.`,
          ],
          answer: 1,
          why: `<p>Function declarations are hoisted with their body. You may call them above their line in the same scope. (Function <em>expressions</em> assigned to <code>const</code> are not so lucky.)</p>`,
        },
        {
          type: "challenge",
          title: "tdzState",
          html: `<p>Write <code>tdzState(kind, accessedBeforeInit)</code> that returns a string describing the binding if someone reads it before its initializer:</p>
          <ul>
            <li><code>kind === "var"</code> → <code>"undefined"</code></li>
            <li><code>kind === "let"</code> or <code>"const"</code> → <code>"tdz"</code></li>
            <li><code>kind === "function"</code> → <code>"live"</code></li>
            <li>If <code>accessedBeforeInit</code> is false, return <code>"live"</code> for all kinds.</li>
          </ul>`,
          starter: `function tdzState(kind, accessedBeforeInit) {\n  // model the engine\n}\n`,
          exports: ["tdzState"],
          tests: [
            { name: "var before init", run: `ctx.tdzState("var", true) === "undefined"` },
            { name: "let before init", run: `ctx.tdzState("let", true) === "tdz"` },
            { name: "const before init", run: `ctx.tdzState("const", true) === "tdz"` },
            { name: "function before init", run: `ctx.tdzState("function", true) === "live"` },
            { name: "after init", run: `ctx.tdzState("let", false) === "live"` },
          ],
        },
      ],
    },
    {
      id: "2-4",
      title: "var: the old world",
      subtitle: "You must read it. You should almost never write it.",
      minutes: 16,
      goals: ["Know var is function-scoped", "See why loops + var betrayed a generation", "Read old code without panic"],
      starter: `function demo() {\n  if (true) {\n    var lamp = "oil";\n  }\n  console.log(lamp);\n}\ndemo();\n`,
      sections: [
        {
          type: "prose",
          title: "Function scope, not block scope",
          html: `<p><code>var</code> ignores blocks. An <code>if</code>, a <code>for</code>, a pair of braces — none of them contain a <code>var</code>. Only the function (or the global) does.</p>
          <p>That is why the example logs <code>"oil"</code> even outside the <code>if</code>. The name leaked.</p>`,
        },
        {
          type: "code",
          title: "The classic loop bug",
          code: `var fns = [];\nfor (var i = 0; i < 3; i++) {\n  fns.push(function () { return i; });\n}\nconsole.log(fns[0](), fns[1](), fns[2]());\n// 3 3 3 — one shared binding named i`,
          caption: "With let, each iteration gets a fresh binding, and you would see 0 1 2. Closures close over bindings, not snapshots of values.",
        },
        {
          type: "engine",
          html: `<p>At the top level of a classic script, <code>var</code> also creates a property on the global object (<code>window.x</code> in a browser). <code>let</code> and <code>const</code> do not. Another reason the old keyword is a blunt instrument.</p>`,
        },
        {
          type: "trap",
          html: `<p>“Never learn var.” Then you cannot read the internet, or a million npm packages. Learn it as history and as a reading skill. Write <code>let</code>/<code>const</code>.</p>`,
        },
        {
          type: "predict",
          title: "Leak",
          prompt: "What does demo log?",
          code: `function demo() {\n  if (false) {\n    var hidden = 1;\n  }\n  console.log(hidden);\n}\ndemo();`,
          options: [`1`, `undefined`, `ReferenceError`, `false`],
          answer: 1,
          why: `<p>The <code>var</code> is hoisted to the function, initialized to <code>undefined</code>. The <code>if</code> never runs, so it stays <code>undefined</code>. It does <em>not</em> throw. That silence is the wound.</p>`,
        },
        {
          type: "quiz",
          questions: [
            {
              prompt: "You are writing new code in 2026. Which keyword do you reach for first?",
              options: ["var", "let", "const", "window."],
              answer: 2,
              why: `<p><code>const</code> first. <code>let</code> when the name must move. <code>var</code> only when you are performing archaeology or matching a cursed style guide.</p>`,
            },
          ],
        },
      ],
    },
  ],
};
