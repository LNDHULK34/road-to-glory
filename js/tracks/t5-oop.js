export const oop = {
  id: "oop",
  roman: "V",
  title: "Objects & OOP",
  blurb: "Identity, prototypes, new, classes, inheritance, privacy, and composition. The real JavaScript object model.",
  art: "./assets/track-oop.jpg",
  lessons: [
    {
      id: "5-1",
      title: "Objects and identity",
      subtitle: "An object is a mutable bag of properties with a unique identity.",
      minutes: 20,
      goals: ["See objects as references", "Compare identity vs contents", "Create objects with literals"],
      starter: `const a = { city: "Paris" };\nconst b = { city: "Paris" };\nconst c = a;\nconsole.log(a === b);\nconsole.log(a === c);\nc.city = "Lyon";\nconsole.log(a.city);\n`,
      sections: [
        {
          type: "prose",
          title: "Two facts about every object",
          html: `<p>An object has <strong>identity</strong> (it is a particular thing in memory) and <strong>properties</strong> (named values hanging off it).</p>
          <p>When you assign an object, you copy the <em>reference</em>, not the contents. <code>const c = a</code> means two names for one object. Mutating through either name mutates the same thing.</p>
          <p><code>{} === {}</code> is always false. Two literals, two identities, even if they look alike.</p>`,
        },
        {
          type: "code",
          title: "Shorthand and nesting",
          code: `const city = "Paris";\nconst user = {\n  city,\n  address: { street: "Rue" },\n  hello() { return "hi"; },\n};`,
        },
        {
          type: "engine",
          html: `<p>Primitives are compared by their bits. Objects are compared by their identity. This is why you cannot use <code>===</code> to ask “same fields?” You write a helper, or you compare an <code>id</code>.</p>`,
        },
        {
          type: "predict",
          prompt: "What is logged?",
          code: `const a = { n: 1 };\nconst b = a;\nb.n = 2;\nconsole.log(a.n);`,
          options: [`1`, `2`, `undefined`, `It throws.`],
          answer: 1,
          why: `<p><code>a</code> and <code>b</code> are names for one object. Changing <code>n</code> through <code>b</code> is visible through <code>a</code>.</p>`,
        },
        {
          type: "challenge",
          title: "sameIdentity",
          html: `<p>Write <code>sameIdentity(a, b)</code> that returns whether <code>a</code> and <code>b</code> are the same object (or the same primitive). Then write <code>shallowClone(obj)</code> that returns a new object with the same own enumerable keys (use spread <code>{...obj}</code>).</p>`,
          starter: `function sameIdentity(a, b) {\n  // ===\n}\nfunction shallowClone(obj) {\n  // new object, same fields\n}\n`,
          exports: ["sameIdentity", "shallowClone"],
          tests: [
            { name: "same ref", run: `const o = {}; return ctx.sameIdentity(o, o) === true;` },
            { name: "different objects", run: `ctx.sameIdentity({ n: 1 }, { n: 1 }) === false` },
            {
              name: "clone is different identity",
              run: `(function () { const o = { n: 1 }; const c = ctx.shallowClone(o); return c !== o && c.n === 1; })()`,
            },
          ],
        },
      ],
    },
    {
      id: "5-2",
      title: "Properties, getters, descriptors",
      subtitle: "A property is more than a field. It has a little rulebook.",
      minutes: 22,
      goals: ["Use dot and bracket access", "Meet get/set", "Read a property descriptor"],
      starter: `const user = {\n  first: "Ada",\n  last: "Lovelace",\n  get full() {\n    return this.first + " " + this.last;\n  },\n};\nconsole.log(user.full);\nconsole.log(Object.getOwnPropertyDescriptor(user, "first"));\n`,
      sections: [
        {
          type: "prose",
          title: "Two ways to open a door",
          html: `<p><code>obj.key</code> is for known identifiers. <code>obj[expression]</code> is for computed keys, keys with spaces, or keys stored in a variable.</p>
          <p>Missing properties are <code>undefined</code>. They do not throw. (Optional chaining is for when the <em>object</em> itself might be missing.)</p>`,
        },
        {
          type: "prose",
          title: "Every property has a descriptor",
          html: `<p><code>Object.getOwnPropertyDescriptor(obj, "first")</code> returns something like:</p>
          <ul>
            <li><code>value</code> — the stored value (data properties)</li>
            <li><code>writable</code> — can we assign?</li>
            <li><code>enumerable</code> — does it show up in <code>for...in</code> / <code>Object.keys</code>?</li>
            <li><code>configurable</code> — can we delete or change the descriptor?</li>
          </ul>
          <p>Getters/setters are <em>accessor</em> properties: they have <code>get</code>/<code>set</code> functions instead of <code>value</code>. Reading <code>user.full</code> <em>calls</em> the getter. It looks like a field and behaves like a method.</p>`,
        },
        {
          type: "engine",
          html: `<p><code>Object.freeze(obj)</code> makes own properties non-writable and the object non-extensible. It is shallow. Nested objects can still mutate unless you freeze them too.</p>`,
        },
        {
          type: "predict",
          prompt: "What is logged?",
          code: `const box = {\n  _n: 1,\n  get n() { return this._n; },\n};\nconsole.log(typeof box.n);\nconsole.log(typeof box._n);`,
          options: [`"function" / "number"`, `"number" / "number"`, `"undefined" / "number"`, `"object" / "number"`],
          answer: 1,
          why: `<p>Reading <code>box.n</code> runs the getter and yields <code>1</code>, a number. The getter function is not what <code>typeof box.n</code> sees — the <em>result</em> is.</p>`,
        },
        {
          type: "challenge",
          title: "pluck",
          html: `<p>Write <code>pluck(obj, keys)</code> that returns a new object containing only the listed keys that actually exist as own properties. Use <code>Object.prototype.hasOwnProperty.call</code>.</p>`,
          starter: `function pluck(obj, keys) {\n  // new object with selected own keys\n}\n`,
          exports: ["pluck"],
          tests: [
            {
              name: "selects listed keys",
              run: `JSON.stringify(ctx.pluck({ a: 1, b: 2, c: 3 }, ["a", "c"])) === '{"a":1,"c":3}'`,
            },
            {
              name: "skips missing",
              run: `JSON.stringify(ctx.pluck({ a: 1 }, ["a", "z"])) === '{"a":1}'`,
            },
          ],
        },
      ],
    },
    {
      id: "5-3",
      title: "Prototypes: the real inheritance",
      subtitle: "If an object lacks a property, it asks the object behind it. That chain is JavaScript OOP.",
      minutes: 30,
      goals: ["Draw a prototype chain", "Use Object.create", "Know __proto__ vs prototype"],
      starter: `const animal = {\n  speak() { return this.sound; },\n};\nconst dog = Object.create(animal);\ndog.sound = "woof";\nconsole.log(dog.speak());\nconsole.log(Object.getPrototypeOf(dog) === animal);\n`,
      sections: [
        {
          type: "prose",
          title: "Delegation, not copying",
          html: `<p>Every object has an internal link to another object: its <strong>prototype</strong>. When you read <code>dog.speak</code> and <code>dog</code> has no own property <code>speak</code>, the engine walks to the prototype and tries again. Then that object’s prototype. Until <code>null</code>.</p>
          <p>This is <em>delegation</em>. The method is not copied onto <code>dog</code>. There is one <code>speak</code> function, shared, and <code>this</code> is the object you started from (<code>dog</code>), so <code>this.sound</code> is <code>"woof"</code>.</p>`,
        },
        {
          type: "prose",
          title: "The two words everyone mixes up",
          html: `<ul>
            <li><code>Object.getPrototypeOf(obj)</code> (or the sloppy <code>obj.__proto__</code>) — the object this object delegates to.</li>
            <li><code>Fn.prototype</code> — an object that will become the prototype of instances created with <code>new Fn()</code>.</li>
          </ul>
          <p>They are different knobs. <code>.prototype</code> lives on functions. The prototype link lives on every object.</p>`,
        },
        {
          type: "code",
          title: "The chain ends at Object.prototype",
          code: `const o = {};\nconsole.log(Object.getPrototypeOf(o) === Object.prototype);\nconsole.log(o.toString === Object.prototype.toString);\nconsole.log(Object.getPrototypeOf(Object.prototype) === null);`,
          caption: "That is why every plain object can toString. It delegated.",
        },
        {
          type: "engine",
          html: `<p>Writes do not walk the chain the same way. <code>dog.sound = "woof"</code> creates an <em>own</em> property on <code>dog</code>, even if a prototype also has <code>sound</code>. Reading walks. Writing (usually) plants a flag on the object itself. This is called the prototype shadowing rule, and it is why setting a property can hide the prototype’s version.</p>`,
        },
        {
          type: "trap",
          html: `<p>“JavaScript fakes inheritance with prototypes.” Prototypes <em>are</em> the inheritance. Classes are the fake — a costume over this chain. Learn the chain and classes become three extra words of syntax.</p>`,
        },
        {
          type: "predict",
          prompt: "What is logged?",
          code: `const proto = { kind: "proto" };\nconst obj = Object.create(proto);\nconsole.log(obj.kind);\nconsole.log(obj.hasOwnProperty("kind"));`,
          options: [`"proto" / true`, `"proto" / false`, `undefined / false`, `It throws.`],
          answer: 1,
          why: `<p>The read finds <code>kind</code> on the prototype. It is not an own property of <code>obj</code>.</p>`,
        },
        {
          type: "challenge",
          title: "chainLookup",
          html: `<p>Write <code>chainLookup(obj, key)</code> that walks <code>Object.getPrototypeOf</code> yourself and returns the first own property value named <code>key</code>, or <code>undefined</code>. Do not use <code>obj[key]</code> for the walk — use <code>Object.prototype.hasOwnProperty.call</code> and then read the value.</p>`,
          starter: `function chainLookup(obj, key) {\n  // walk prototypes by hand\n}\n`,
          exports: ["chainLookup"],
          tests: [
            {
              name: "own property",
              run: `ctx.chainLookup({ a: 1 }, "a") === 1`,
            },
            {
              name: "finds on proto",
              run: `(function () { const p = { a: 2 }; const o = Object.create(p); return ctx.chainLookup(o, "a") === 2; })()`,
            },
            {
              name: "missing",
              run: `ctx.chainLookup(Object.create(null), "nope") === undefined`,
            },
          ],
        },
      ],
    },
    {
      id: "5-4",
      title: "Constructors and new",
      subtitle: "new is a small ritual: create an object, link a prototype, bind this, return the object.",
      minutes: 24,
      goals: ["List the four steps of new", "Put shared methods on Fn.prototype", "Avoid methods inside the constructor"],
      starter: `function Traveler(name) {\n  this.name = name;\n}\nTraveler.prototype.hello = function () {\n  return "I am " + this.name;\n};\nconst t = new Traveler("Ada");\nconsole.log(t.hello());\nconsole.log(t instanceof Traveler);\n`,
      sections: [
        {
          type: "prose",
          title: "What new actually does",
          html: `<p>When you write <code>new Traveler("Ada")</code> the engine:</p>
          <ol>
            <li>Creates a new empty object.</li>
            <li>Sets that object’s prototype to <code>Traveler.prototype</code>.</li>
            <li>Calls <code>Traveler</code> with <code>this</code> bound to the new object, passing the arguments.</li>
            <li>If the constructor returns an object, that object is the result. Otherwise the new object is the result.</li>
          </ol>
          <p>That is the entire magic of <code>new</code>. You can fake it with <code>Object.create</code> plus a function call. Classes later will do exactly this ritual for you.</p>`,
        },
        {
          type: "code",
          title: "Shared behavior lives on the prototype",
          code: `// Good: one hello function shared by all travelers\nTraveler.prototype.hello = function () { return "I am " + this.name; };\n\n// Wasteful: a new hello function per instance\nfunction Wasteful(name) {\n  this.name = name;\n  this.hello = function () { return "I am " + this.name; };\n}`,
        },
        {
          type: "engine",
          html: `<p><code>t instanceof Traveler</code> walks <code>t</code>’s prototype chain looking for <code>Traveler.prototype</code>. It is a chain test, not a DNA test. You can lie to it by setting prototypes by hand.</p>`,
        },
        {
          type: "predict",
          prompt: "Without new, what happens in a strict function?",
          code: `function Traveler(name) { this.name = name; }\n// Traveler("Ada")  — no new`,
          options: [
            `Creates a global traveler.`,
            `this is undefined, so assigning this.name throws TypeError.`,
            `Returns a Traveler anyway.`,
            `Silently does nothing useful and returns undefined, always.`,
          ],
          answer: 1,
          why: `<p>A bare call does not invent an object. In strict mode <code>this</code> is <code>undefined</code> and <code>this.name = ...</code> explodes. (In sloppy mode it would pollute the global object. Another reason sloppy mode is a haunted house.)</p>`,
        },
        {
          type: "challenge",
          title: "Point",
          html: `<p>Write a constructor <code>Point(x, y)</code> that stores <code>x</code> and <code>y</code> on the instance. Put <code>dist()</code> on <code>Point.prototype</code> returning the distance from the origin (<code>Math.sqrt(x*x + y*y)</code>).</p>`,
          starter: `function Point(x, y) {\n  // own data\n}\nPoint.prototype.dist = function () {\n  // shared method\n};\n`,
          exports: ["Point"],
          tests: [
            { name: "stores x y", run: `const p = new ctx.Point(3, 4); return p.x === 3 && p.y === 4;` },
            { name: "dist 3-4-5", run: `new ctx.Point(3, 4).dist() === 5` },
            {
              name: "method is shared",
              run: `new ctx.Point(1, 0).dist === new ctx.Point(0, 1).dist`,
            },
          ],
        },
      ],
    },
    {
      id: "5-5",
      title: "Classes: syntax over prototypes",
      subtitle: "class is a prettier constructor. The chain is still there.",
      minutes: 24,
      goals: ["Write a class with constructor and methods", "See the prototype underneath", "Use fields and static"],
      starter: `class Point {\n  constructor(x, y) {\n    this.x = x;\n    this.y = y;\n  }\n  dist() {\n    return Math.sqrt(this.x * this.x + this.y * this.y);\n  }\n  static origin() {\n    return new Point(0, 0);\n  }\n}\nconsole.log(new Point(3, 4).dist());\nconsole.log(Point.origin().dist());\n`,
      sections: [
        {
          type: "prose",
          title: "What a class desugars to",
          html: `<p><code>class Point { constructor(...) {} dist() {} }</code> is almost:</p>
          <ul>
            <li>a function named <code>Point</code> (the constructor)</li>
            <li>methods installed on <code>Point.prototype</code></li>
            <li><code>static</code> methods installed on <code>Point</code> itself</li>
          </ul>
          <p>Differences that matter: class bodies are strict. The constructor cannot be called without <code>new</code>. Methods are non-enumerable. There is no hoisting the way <code>function Point(){}</code> hoists — classes live in the TDZ.</p>`,
        },
        {
          type: "code",
          title: "Proof it is still prototypes",
          code: `const p = new Point(3, 4);\nconsole.log(typeof Point); // "function"\nconsole.log(Object.getPrototypeOf(p) === Point.prototype);\nconsole.log(p.dist === Point.prototype.dist);`,
        },
        {
          type: "prose",
          title: "Public fields",
          html: `<p><code>class Counter { count = 0; inc() { this.count++; } }</code> — the field is installed on <em>each instance</em> (own property), not on the prototype. Use fields for per-object data. Use methods for shared behavior.</p>`,
        },
        {
          type: "trap",
          html: `<p>“Now that we have classes, forget prototypes.” Then <code>this</code>, <code>extends</code>, libraries that mix objects, and every stack overflow answer from 2014 will look like witchcraft. Keep both pictures. The class is the sentence. The prototype chain is the grammar.</p>`,
        },
        {
          type: "predict",
          prompt: "What is typeof a class?",
          code: `class A {}\nconsole.log(typeof A);`,
          options: [`"class"`, `"object"`, `"function"`, `"undefined"`],
          answer: 2,
          why: `<p>A class is a function. <code>typeof</code> never learned the word class.</p>`,
        },
        {
          type: "challenge",
          title: "Counter class",
          html: `<p>Write <code>class Counter</code> with a constructor that starts at <code>start = 0</code>, methods <code>inc()</code> and <code>value()</code>, and a static <code>from(n)</code> that returns <code>new Counter(n)</code>. <code>inc</code> should return the instance so you can chain.</p>`,
          starter: `class Counter {\n  // constructor, inc, value, static from\n}\n`,
          exports: ["Counter"],
          tests: [
            { name: "starts at 0", run: `new ctx.Counter().value() === 0` },
            { name: "inc chain", run: `new ctx.Counter().inc().inc().value() === 2` },
            { name: "from", run: `ctx.Counter.from(4).inc().value() === 5` },
          ],
        },
      ],
    },
    {
      id: "5-6",
      title: "Inheritance and super",
      subtitle: "extends wires two prototype chains: one for instances, one for the classes themselves.",
      minutes: 24,
      goals: ["extends + super", "See the two chains", "Know when inheritance is the wrong tool"],
      starter: `class Traveler {\n  constructor(name) { this.name = name; }\n  hello() { return "I am " + this.name; }\n}\nclass Knight extends Traveler {\n  constructor(name, title) {\n    super(name);\n    this.title = title;\n  }\n  hello() { return super.hello() + ", " + this.title; }\n}\nconsole.log(new Knight("Ada", "Countess").hello());\n`,
      sections: [
        {
          type: "prose",
          title: "Two links",
          html: `<p><code>class Knight extends Traveler</code> does two things:</p>
          <ol>
            <li><code>Knight.prototype</code>’s prototype becomes <code>Traveler.prototype</code> — so instances inherit methods.</li>
            <li><code>Knight</code>’s prototype becomes <code>Traveler</code> — so static methods inherit too.</li>
          </ol>
          <p><code>super.hello()</code> calls the method on the prototype you extended, with the same <code>this</code> (the knight instance). <code>super(name)</code> in the constructor calls the parent constructor to set up the instance. You <em>must</em> call <code>super</code> before using <code>this</code> in a subclass constructor.</p>`,
        },
        {
          type: "engine",
          html: `<p>Method lookup: <code>knight.hello</code> is own? no. <code>Knight.prototype.hello</code>? yes. If it were missing, the engine would walk to <code>Traveler.prototype</code>. That walk is the same prototype walk you already know.</p>`,
        },
        {
          type: "trap",
          html: `<p>“Model the world as a deep class tree.” Real programs rot under deep inheritance. Prefer a short chain (maybe one <code>extends</code>) and then <strong>composition</strong>: a knight <em>has</em> an inventory, a knight <em>has</em> a mount. We practice that in two lessons.</p>`,
        },
        {
          type: "predict",
          prompt: "instanceof walks the chain. What is true?",
          code: `class A {}\nclass B extends A {}\nconst b = new B();`,
          options: [
            `b instanceof B is true, b instanceof A is false`,
            `b instanceof B and b instanceof A are both true`,
            `only b instanceof Object is true`,
            `instanceof does not work with classes`,
          ],
          answer: 1,
          why: `<p><code>b</code> → <code>B.prototype</code> → <code>A.prototype</code> → <code>Object.prototype</code>. Both checks succeed.</p>`,
        },
        {
          type: "challenge",
          title: "Rectangle and Square",
          html: `<p>Write <code>class Rectangle</code> with <code>constructor(w, h)</code> and <code>area()</code>. Write <code>class Square extends Rectangle</code> whose constructor takes <code>side</code> and calls <code>super(side, side)</code>.</p>`,
          starter: `class Rectangle {\n  // w, h, area()\n}\nclass Square extends Rectangle {\n  // side\n}\n`,
          exports: ["Rectangle", "Square"],
          tests: [
            { name: "rect area", run: `new ctx.Rectangle(3, 4).area() === 12` },
            { name: "square area", run: `new ctx.Square(5).area() === 25` },
            { name: "instanceof", run: `new ctx.Square(2) instanceof ctx.Rectangle` },
          ],
        },
      ],
    },
    {
      id: "5-7",
      title: "Encapsulation and privacy",
      subtitle: "Hide the guts. Public surface small. Private fields are real now.",
      minutes: 18,
      goals: ["Use #private fields", "Know the old closure pattern", "Design a small public API"],
      starter: `class Vault {\n  #secret;\n  constructor(secret) { this.#secret = secret; }\n  hint() { return this.#secret[0]; }\n}\nconst v = new Vault("gold");\nconsole.log(v.hint());\n// console.log(v.#secret); // SyntaxError\n`,
      sections: [
        {
          type: "prose",
          title: "Three historical layers",
          html: `<ol>
            <li><strong>Convention</strong> — <code>_secret</code>. A polite underscore. Anyone can still read it.</li>
            <li><strong>Closure privacy</strong> — a binding inside the constructor that methods close over. Truly hidden, but each instance gets its own method copies.</li>
            <li><strong>Private fields</strong> — <code>#secret</code>. Enforced by the language. Only code inside the class body can mention the name. It is a syntax error from the outside, not a runtime “undefined.”</li>
          </ol>`,
        },
        {
          type: "scribe",
          html: `<p>Encapsulation is not secrecy for its own sake. It is the right to change the guts later. If callers poke <code>obj._items.push(...)</code>, you can never change the representation. If they only have <code>add(item)</code>, you are free.</p>`,
        },
        {
          type: "challenge",
          title: "BankAccount",
          html: `<p>Write <code>class BankAccount</code> with a private <code>#balance</code> starting at <code>0</code>, <code>deposit(n)</code>, <code>withdraw(n)</code> (throw <code>Error("insufficient")</code> if too poor), and <code>balance()</code> getter-method. Reject negative amounts with <code>Error("bad amount")</code>.</p>`,
          starter: `class BankAccount {\n  // #balance, deposit, withdraw, balance()\n}\n`,
          exports: ["BankAccount"],
          tests: [
            { name: "deposit then read", run: `(function () { const a = new ctx.BankAccount(); a.deposit(10); return a.balance() === 10; })()` },
            {
              name: "withdraw",
              run: `(function () { const a = new ctx.BankAccount(); a.deposit(10); a.withdraw(3); return a.balance() === 7; })()`,
            },
            {
              name: "insufficient",
              run: `(function () { const a = new ctx.BankAccount(); try { a.withdraw(1); return false; } catch (e) { return e.message === "insufficient"; } })()`,
            },
            {
              name: "no public balance field required",
              run: `(function () { const a = new ctx.BankAccount(); a.deposit(1); return typeof a.balance === "function"; })()`,
            },
          ],
        },
      ],
    },
    {
      id: "5-8",
      title: "Composition over inheritance",
      subtitle: "Has-a usually beats is-a. Build objects out of smaller objects.",
      minutes: 20,
      goals: ["Replace a clumsy extends with a part", "Write a factory that composes", "Feel when inheritance still wins"],
      starter: `function createKnight(name, sword) {\n  return {\n    name,\n    sword,\n    attack() { return this.name + " swings " + this.sword.name; },\n  };\n}\nconst k = createKnight("Ada", { name: "Excalibur", dmg: 10 });\nconsole.log(k.attack());\n`,
      sections: [
        {
          type: "prose",
          title: "The question that saves designs",
          html: `<p>Ask: is a Knight <em>a kind of</em> Traveler, or does a Knight <em>have</em> traveling behavior plus a weapon?</p>
          <p>Inheritance is right when you truly need substitution: any code that accepts a <code>Traveler</code> should accept a <code>Knight</code> without knowing. That is the Liskov idea.</p>
          <p>Composition is right when you are stacking capabilities: walking, inventory, combat. Those capabilities are objects (or functions) you plug in. You can reuse combat on a dragon without making Dragon extend Knight.</p>`,
        },
        {
          type: "code",
          title: "A tiny compose helper",
          code: `const canAttack = (state) => ({\n  attack() { return state.name + " hits for " + state.dmg; },\n});\nconst canGreet = (state) => ({\n  hello() { return "I am " + state.name; },\n});\nfunction createHero(name) {\n  const state = { name, dmg: 4 };\n  return { ...canAttack(state), ...canGreet(state) };\n}`,
          caption: "This style is called mixins or stamp composition. Do not fall in love with it — just know the door exists.",
        },
        {
          type: "challenge",
          title: "createHero",
          html: `<p>Write <code>createHero(name, weapon)</code> that returns an object with <code>name</code>, <code>weapon</code>, <code>hello()</code> → <code>"I am " + name</code>, and <code>attack()</code> → <code>name + " uses " + weapon</code>.</p>`,
          starter: `function createHero(name, weapon) {\n  // composed object\n}\n`,
          exports: ["createHero"],
          tests: [
            { name: "hello", run: `ctx.createHero("Ada", "pen").hello() === "I am Ada"` },
            { name: "attack", run: `ctx.createHero("Ada", "pen").attack() === "Ada uses pen"` },
          ],
        },
      ],
    },
    {
      id: "5-9",
      title: "OOP design in JavaScript",
      subtitle: "When to reach for a class, a factory, or a handful of functions.",
      minutes: 18,
      goals: ["Choose a shape on purpose", "Keep objects small", "Prefer clear data over deep hierarchies"],
      starter: `// Three honest shapes for the same idea:\n\n// 1. functions + data\nfunction area(rect) { return rect.w * rect.h; }\n\n// 2. factory\nfunction createRect(w, h) {\n  return { w, h, area() { return this.w * this.h; } };\n}\n\n// 3. class\nclass Rect {\n  constructor(w, h) { this.w = w; this.h = h; }\n  area() { return this.w * this.h; }\n}\n`,
      sections: [
        {
          type: "prose",
          title: "A working ethic",
          html: `<ul>
            <li>If the data is dumb and the operations are few, use <strong>plain objects + functions</strong>. This is the most underrated style in JS.</li>
            <li>If you need many instances with shared methods and a clear type name, use a <strong>class</strong>.</li>
            <li>If you need privacy via closure, or you are composing capabilities, use a <strong>factory</strong>.</li>
            <li>If you are about to write <code>BaseManagerControllerService</code>, stop. Split the data.</li>
          </ul>
          <p>OOP is a tool for organizing behavior around identity. It is not a moral requirement. Functional style (the next tracks) is the other lung. Experts breathe with both.</p>`,
        },
        {
          type: "quiz",
          title: "Choose the shape",
          questions: [
            {
              prompt: "You need 10,000 bullets in a game, each with x, y, vx, vy, and a shared step() method. Best default?",
              options: [
                "A deep inheritance tree: Entity → Moving → Bullet → FastBullet",
                "A class or prototype with shared step, instances hold only data",
                "A new function copy of step on every bullet object",
                "Store bullets as strings",
              ],
              answer: 1,
              why: `<p>Shared method + per-instance data is exactly what prototypes/classes are for. Deep trees add ceremony. Copying functions 10,000 times wastes memory.</p>`,
            },
            {
              prompt: "You have a user record from JSON and you need to format a display name once. Best default?",
              options: [
                "class User extends BaseModel",
                "A function displayName(user)",
                "A Proxy around every field",
                "Put displayName on Object.prototype",
              ],
              answer: 1,
              why: `<p>One operation on dumb data is a function. A class here is a costume.</p>`,
            },
          ],
        },
      ],
    },
  ],
};
