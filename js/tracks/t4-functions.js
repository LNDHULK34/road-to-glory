export const functions = {
  id: "functions",
  roman: "IV",
  title: "Functions",
  blurb: "The heart of JavaScript. First-class values, closures, this, arrows, and the stack.",
  art: "",
  lessons: [
    {
      id: "4-1",
      title: "Functions are values",
      subtitle: "A function is data you can call. That one sentence explains half the language.",
      minutes: 20,
      goals: ["See declaration vs expression", "Pass a function as an argument", "Return a function"],
      starter: `function add(a, b) {\n  return a + b;\n}\n\nconst alsoAdd = function (a, b) {\n  return a + b;\n};\n\nconst add2 = (a, b) => a + b;\n\nconsole.log(typeof add, typeof alsoAdd, typeof add2);\n`,
      sections: [
        {
          type: "prose",
          title: "First-class, not a special citizen",
          html: `<p>In JavaScript a function is a value. You can:</p>
          <ul>
            <li>store it in a binding</li>
            <li>put it in an object or array</li>
            <li>pass it to another function</li>
            <li>return it from a function</li>
          </ul>
          <p>Languages that cannot do this treat functions as mere syntax. JavaScript treats them as data that happens to be callable. That is why callbacks, promises, array methods, and modules all feel like the same idea wearing different coats.</p>`,
        },
        {
          type: "prose",
          title: "Three spellings, one idea",
          html: `<ul>
            <li><strong>Function declaration</strong> — <code>function add(a, b) { ... }</code>. Hoisted with its body.</li>
            <li><strong>Function expression</strong> — <code>const add = function (a, b) { ... }</code>. A value you assign.</li>
            <li><strong>Arrow function</strong> — <code>const add = (a, b) =&gt; a + b</code>. A slimmer expression with different <code>this</code> rules. We give it a whole lesson.</li>
          </ul>`,
        },
        {
          type: "code",
          title: "Passing work around",
          code: `function applyTwice(fn, x) {\n  return fn(fn(x));\n}\nfunction inc(n) { return n + 1; }\nconsole.log(applyTwice(inc, 3)); // 5`,
          caption: "applyTwice does not know what fn does. It only knows: call it, then call it again.",
        },
        {
          type: "engine",
          html: `<p>A function value carries its <strong>lexical environment</strong> — the scope chain where it was born. That package (code + remembered scope) is what we will call a closure. You already have one every time you write a function inside another function.</p>`,
        },
        {
          type: "predict",
          prompt: "What is logged?",
          code: `const ops = [\n  function (n) { return n + 1; },\n  function (n) { return n * 2; },\n];\nconsole.log(ops[1](3));`,
          options: [`4`, `6`, `undefined`, `It throws.`],
          answer: 1,
          why: `<p>The array holds two function values. Index <code>1</code> is the doubler. <code>3 * 2</code> is <code>6</code>. Functions in arrays are normal — they are values.</p>`,
        },
        {
          type: "challenge",
          title: "applyTwice",
          html: `<p>Write <code>applyTwice(fn, x)</code> that returns <code>fn(fn(x))</code>.</p>`,
          starter: `function applyTwice(fn, x) {\n  // call fn twice\n}\n`,
          exports: ["applyTwice"],
          tests: [
            { name: "inc twice", run: `ctx.applyTwice((n) => n + 1, 3) === 5` },
            { name: "double twice", run: `ctx.applyTwice((n) => n * 2, 2) === 8` },
          ],
        },
      ],
    },
    {
      id: "4-2",
      title: "Parameters, rest, and defaults",
      subtitle: "The names inside the parentheses are just bindings, born when the call happens.",
      minutes: 18,
      goals: ["Default parameters", "Rest collects leftover arguments", "arguments vs rest"],
      starter: `function greet(name = "stranger", ...titles) {\n  console.log(name, titles);\n}\ngreet();\ngreet("Ada", "Countess", "of Lovelace");\n`,
      sections: [
        {
          type: "prose",
          title: "Call-time bindings",
          html: `<p>Parameters are bindings created for that one call. If the caller passes fewer values, missing parameters are <code>undefined</code> — unless you wrote a default: <code>name = "stranger"</code>. The default expression runs only when the argument is <code>undefined</code> (not when it is <code>null</code> or <code>""</code>).</p>`,
        },
        {
          type: "prose",
          title: "Rest is a real array",
          html: `<p><code>...titles</code> gathers leftover arguments into an array. Prefer it over the old <code>arguments</code> object, which is array-like, not an array, and does not exist in arrow functions.</p>`,
        },
        {
          type: "predict",
          prompt: "What is titles?",
          code: `function f(a, ...rest) {\n  return rest;\n}\nconsole.log(f(1, 2, 3).join(","));`,
          options: [`"1,2,3"`, `"2,3"`, `"1"`, `""`],
          answer: 1,
          why: `<p><code>a</code> takes <code>1</code>. The rest array is <code>[2, 3]</code>.</p>`,
        },
        {
          type: "challenge",
          title: "sumAll",
          html: `<p>Write <code>sumAll(...nums)</code> that returns the sum of all numeric arguments. No arguments → <code>0</code>.</p>`,
          starter: `function sumAll(...nums) {\n  // sum the rest\n}\n`,
          exports: ["sumAll"],
          tests: [
            { name: "none", run: `ctx.sumAll() === 0` },
            { name: "one", run: `ctx.sumAll(5) === 5` },
            { name: "many", run: `ctx.sumAll(1, 2, 3, 4) === 10` },
          ],
        },
      ],
    },
    {
      id: "4-3",
      title: "Closures: functions that remember",
      subtitle: "A function keeps the bindings that were alive when it was born. This is the jewel.",
      minutes: 30,
      goals: ["Draw a closure", "Build a counter", "See that it remembers bindings, not snapshots"],
      starter: `function makeCounter() {\n  let n = 0;\n  return function () {\n    n = n + 1;\n    return n;\n  };\n}\n\nconst c = makeCounter();\nconsole.log(c(), c(), c());\n`,
      sections: [
        {
          type: "prose",
          title: "The whole idea",
          html: `<p>When a function is created, it remembers the scope chain around it. Later, even after the outer function has returned, the inner function can still read and write those bindings.</p>
          <p>That pairing — <em>function + remembered environment</em> — is a <strong>closure</strong>.</p>
          <p>In <code>makeCounter</code>, each call to <code>makeCounter</code> creates a <em>new</em> binding <code>n</code>. The returned function closes over that particular <code>n</code>. Two counters do not share a pulse.</p>`,
        },
        {
          type: "code",
          title: "Two rooms, two n's",
          code: `const a = makeCounter();\nconst b = makeCounter();\nconsole.log(a(), a()); // 1 2\nconsole.log(b());      // 1`,
        },
        {
          type: "engine",
          html: `<p>The outer frame is gone from the <em>stack</em>, but the environment record is still alive on the heap because the inner function still points at it. Garbage collection cannot take <code>n</code> until nobody can reach it. Closures are memory: useful, and sometimes leaks if you hang onto huge closed-over data by accident.</p>`,
        },
        {
          type: "trap",
          html: `<p>“Closures copy the value.” No. They keep a live wire to the <em>binding</em>. That is why the <code>var</code> loop bug returned <code>3,3,3</code>: every function closed over the same <code>i</code>. <code>let</code> in a <code>for</code> header creates a fresh binding per iteration, so the wire leads to a different cell.</p>`,
        },
        {
          type: "predict",
          prompt: "What is logged?",
          code: `function outer() {\n  let word = "gate";\n  function inner() { return word; }\n  word = "peak";\n  return inner;\n}\nconsole.log(outer()());`,
          options: [`"gate"`, `"peak"`, `undefined`, `It throws.`],
          answer: 1,
          why: `<p>The inner function reads the binding <code>word</code> at call time, not at birth time. By then the binding holds <code>"peak"</code>.</p>`,
        },
        {
          type: "challenge",
          title: "makeAdder",
          html: `<p>Write <code>makeAdder(a)</code> that returns a function <code>add(b)</code> which returns <code>a + b</code>. <code>a</code> must be remembered by closure, not by a global.</p>`,
          starter: `function makeAdder(a) {\n  // return a function that adds b\n}\n\nconst add5 = makeAdder(5);\nconsole.log(add5(2));\n`,
          exports: ["makeAdder"],
          tests: [
            { name: "5 + 2", run: `ctx.makeAdder(5)(2) === 7` },
            { name: "independent closures", run: `ctx.makeAdder(10)(1) === 11 && ctx.makeAdder(1)(1) === 2` },
          ],
        },
      ],
    },
    {
      id: "4-4",
      title: "Higher-order functions",
      subtitle: "Functions that eat functions, or give birth to them. The everyday style of JS.",
      minutes: 20,
      goals: ["Recognize HOF in the wild", "Write map-shaped code by hand", "See callbacks as arguments, not magic"],
      starter: `function map(arr, fn) {\n  const out = [];\n  for (const item of arr) out.push(fn(item));\n  return out;\n}\nconsole.log(map([1, 2, 3], (n) => n * 2));\n`,
      sections: [
        {
          type: "prose",
          title: "A name for what you already saw",
          html: `<p>A <strong>higher-order function</strong> takes a function as an argument, or returns a function, or both. <code>applyTwice</code>, <code>makeAdder</code>, <code>array.map</code>, <code>setTimeout</code> — same pattern.</p>
          <p>Once you see it, the standard library stops being a list of methods and becomes a box of HOFs.</p>`,
        },
        {
          type: "code",
          title: "filter, by hand",
          code: `function filter(arr, pred) {\n  const out = [];\n  for (const item of arr) {\n    if (pred(item)) out.push(item);\n  }\n  return out;\n}\nfilter([1, 2, 3, 4], (n) => n % 2 === 0); // [2, 4]`,
        },
        {
          type: "scribe",
          html: `<p>Do not rush to chain twelve array methods to look fluent. First write the loop. Then notice you wrote <code>map</code> again. Then use <code>map</code>. Skill is recognizing the shape, not collecting badges.</p>`,
        },
        {
          type: "challenge",
          title: "myMap",
          html: `<p>Write <code>myMap(arr, fn)</code> that returns a new array of <code>fn(item, index)</code> for each item. Do not use <code>Array.prototype.map</code>.</p>`,
          starter: `function myMap(arr, fn) {\n  // build a new array\n}\n`,
          exports: ["myMap"],
          tests: [
            { name: "doubles", run: `JSON.stringify(ctx.myMap([1, 2, 3], (n) => n * 2)) === "[2,4,6]"` },
            { name: "gets index", run: `JSON.stringify(ctx.myMap(["a", "b"], (x, i) => i + x)) === '["0a","1b"]'` },
            { name: "does not mutate", run: `const a = [1]; ctx.myMap(a, (n) => n + 1); return a[0] === 1;` },
          ],
        },
      ],
    },
    {
      id: "4-5",
      title: "The this keyword",
      subtitle: "this is not ‘the object.’ It is a call-site binding. Draw the call.",
      minutes: 32,
      goals: ["Map the four call-site rules", "Use call, apply, bind", "Stop guessing"],
      starter: `const traveler = {\n  name: "Ada",\n  hello() {\n    return "I am " + this.name;\n  },\n};\nconsole.log(traveler.hello());\nconst detached = traveler.hello;\nconsole.log(detached());\n`,
      sections: [
        {
          type: "prose",
          title: "this is decided at the call",
          html: `<p>For ordinary functions (not arrows), <code>this</code> is set by <em>how the function is called</em>, not by where it was written.</p>
          <ol>
            <li><strong>Method call</strong> — <code>obj.fn()</code> → <code>this</code> is <code>obj</code>.</li>
            <li><strong>Bare call</strong> — <code>fn()</code> → <code>this</code> is <code>undefined</code> in strict mode (the default inside modules and modern engines’ class bodies). In sloppy script mode it becomes the global object. Do not rely on sloppy.</li>
            <li><strong>Constructed</strong> — <code>new Fn()</code> → <code>this</code> is the brand-new object.</li>
            <li><strong>Explicit</strong> — <code>fn.call(obj)</code>, <code>fn.apply(obj, args)</code>, <code>fn.bind(obj)</code> → you choose <code>this</code>.</li>
          </ol>
          <p>That is the whole map. Callbacks lose their method call, so <code>this</code> falls off. That is the bug you will see weekly for the rest of your career.</p>`,
        },
        {
          type: "code",
          title: "Losing this on purpose",
          code: `const detached = traveler.hello; // copied the function value\ndetached(); // bare call — this is not traveler`,
        },
        {
          type: "code",
          title: "Putting it back",
          code: `detached.call(traveler);\nconst bound = traveler.hello.bind(traveler);\nbound(); // this is locked to traveler`,
        },
        {
          type: "engine",
          html: `<p><code>bind</code> returns a new function whose <code>this</code> is permanently set. <code>call</code> runs immediately with a chosen <code>this</code>. <code>apply</code> is <code>call</code> with arguments as an array. After ES6 rest/spread, <code>apply</code> is rarely needed.</p>`,
        },
        {
          type: "trap",
          html: `<p>“<code>this</code> refers to the object the function lives on.” Functions do not live on objects. Objects hold references to function values. The same function can be called as a method of many objects — or of none.</p>`,
        },
        {
          type: "predict",
          prompt: "In this academy’s sandbox (strict-like Function body), what is more accurate?",
          code: `const obj = {\n  x: 1,\n  get() { return this.x; },\n};\nconst g = obj.get;\nconsole.log(obj.get());\nconsole.log(g());`,
          options: [
            `1 then 1`,
            `1 then undefined (or a thrown TypeError if this is undefined)`,
            `undefined then 1`,
            `1 then 1 because get "belongs" to obj`,
          ],
          answer: 1,
          why: `<p>The method call keeps <code>this === obj</code>. The bare call does not. Reading <code>this.x</code> when <code>this</code> is <code>undefined</code> throws; in sloppy mode you might see <code>undefined</code>. Either way: the value is not <code>1</code>.</p>`,
        },
        {
          type: "challenge",
          title: "bindName",
          html: `<p>Write <code>bindName(fn, name)</code> that returns a new function. When the new function is called, it should call <code>fn</code> with <code>this</code> equal to <code>{ name }</code> and forward all arguments. Use <code>.apply</code> or <code>.call</code>.</p>`,
          starter: `function bindName(fn, name) {\n  // return a function that calls fn with the right this\n}\n`,
          exports: ["bindName"],
          tests: [
            {
              name: "this.name is set",
              run: `(function () { function greet(punc) { return this.name + punc; } return ctx.bindName(greet, "Ada")("!") === "Ada!"; })()`,
            },
            {
              name: "forwards arguments",
              run: `(function () { function join(a, b) { return this.name + a + b; } return ctx.bindName(join, "X")("Y", "Z") === "XYZ"; })()`,
            },
          ],
        },
      ],
    },
    {
      id: "4-6",
      title: "Arrow functions",
      subtitle: "Arrows are not shorthand functions. They are functions that refuse their own this.",
      minutes: 20,
      goals: ["Know arrows have lexical this", "Know they cannot be constructors", "Choose arrow vs function with a reason"],
      starter: `const obj = {\n  name: "Ada",\n  regular() {\n    const inner = () => this.name;\n    return inner();\n  },\n};\nconsole.log(obj.regular());\n`,
      sections: [
        {
          type: "prose",
          title: "Lexical this",
          html: `<p>An arrow function does not get <code>this</code> from its call site. It <em>closes over</em> <code>this</code> from the surrounding scope, the way it would close over any other binding.</p>
          <p>That is why arrows are perfect as short callbacks inside methods: they keep the method’s <code>this</code>. It is why they are terrible as object methods: <code>this</code> will not be the object.</p>`,
        },
        {
          type: "prose",
          title: "Other refusals",
          html: `<ul>
            <li>No <code>arguments</code> object — use rest.</li>
            <li>Cannot be called with <code>new</code>.</li>
            <li>No <code>prototype</code> property.</li>
            <li>A concise body <code>(x) =&gt; x * 2</code> returns the expression. A block body <code>(x) =&gt; { ... }</code> needs an explicit <code>return</code>.</li>
          </ul>`,
        },
        {
          type: "trap",
          html: `<p>“Use arrows everywhere, they are modern.” Modern is not a reason. If you need call-site <code>this</code> (methods, constructors, event handlers that expect a dynamic this), write <code>function</code>. If you need a naked computation or a callback that should inherit <code>this</code>, write an arrow.</p>`,
        },
        {
          type: "predict",
          prompt: "What does this log?",
          code: `const obj = {\n  n: 1,\n  a: () => this && this.n,\n};\nconsole.log(obj.a());`,
          options: [
            `1`,
            `undefined (or throws) — the arrow did not bind this to obj`,
            `the object itself`,
            `NaN`,
          ],
          answer: 1,
          why: `<p>The arrow was created in the surrounding scope (the module / function that built <code>obj</code>), not as a method-binding. Calling <code>obj.a()</code> does not set arrow-<code>this</code> to <code>obj</code>.</p>`,
        },
        {
          type: "challenge",
          title: "methodWithDelayShape",
          html: `<p>Write <code>makeGreeter(name)</code> that returns an object <code>{ name, hello }</code> where <code>hello</code> is a regular method returning <code>"hi " + this.name</code>. Then write <code>helloOf(obj)</code> that returns a <em>bound</em> function so it still works when detached.</p>`,
          starter: `function makeGreeter(name) {\n  return {\n    name,\n    hello() {\n      return "hi " + this.name;\n    },\n  };\n}\n\nfunction helloOf(obj) {\n  // return a detached-safe function\n}\n`,
          exports: ["makeGreeter", "helloOf"],
          tests: [
            { name: "method works", run: `ctx.makeGreeter("Ada").hello() === "hi Ada"` },
            {
              name: "detached bound works",
              run: `(function () { const g = ctx.makeGreeter("Ada"); const h = ctx.helloOf(g); return h() === "hi Ada"; })()`,
            },
          ],
        },
      ],
    },
    {
      id: "4-7",
      title: "Recursion and the stack",
      subtitle: "A function that calls itself is just the stack growing on purpose.",
      minutes: 20,
      goals: ["Write a base case first", "See stack overflow as a real place", "Prefer loops when the shape is a loop"],
      starter: `function fact(n) {\n  if (n <= 1) return 1;\n  return n * fact(n - 1);\n}\nconsole.log(fact(5));\n`,
      sections: [
        {
          type: "prose",
          title: "Two parts, always",
          html: `<p>A recursive function needs:</p>
          <ol>
            <li>a <strong>base case</strong> that returns without calling itself</li>
            <li>a <strong>step</strong> that moves toward that base</li>
          </ol>
          <p>Miss either, and the stack grows until the engine throws <code>RangeError: Maximum call stack size exceeded</code>. That error is not mystical. You piled too many plates.</p>`,
        },
        {
          type: "scribe",
          html: `<p>Recursion is the right tool for trees, nested comments, filesystem walks, parsing. For <code>sumTo(n)</code>, a loop is clearer. Experts pick the shape that matches the data, not the one that looks clever on a whiteboard.</p>`,
        },
        {
          type: "predict",
          prompt: "What is fact(3)?",
          code: `function fact(n) {\n  if (n <= 1) return 1;\n  return n * fact(n - 1);\n}\nconsole.log(fact(3));`,
          options: [`0`, `3`, `6`, `infinite`],
          answer: 2,
          why: `<p><code>3 * fact(2) → 3 * 2 * fact(1) → 3 * 2 * 1 = 6</code>.</p>`,
        },
        {
          type: "challenge",
          title: "sumTree",
          html: `<p>A tree node is <code>{ value: number, children: node[] }</code>. Write recursive <code>sumTree(node)</code> that sums every <code>value</code> in the tree.</p>`,
          starter: `function sumTree(node) {\n  // node.value + sum of children\n}\n`,
          exports: ["sumTree"],
          tests: [
            { name: "leaf", run: `ctx.sumTree({ value: 5, children: [] }) === 5` },
            {
              name: "small tree",
              run: `ctx.sumTree({ value: 1, children: [{ value: 2, children: [] }, { value: 3, children: [] }] }) === 6`,
            },
          ],
        },
      ],
    },
  ],
};
