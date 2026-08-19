export const values = {
  id: "values",
  roman: "I",
  title: "Values",
  blurb: "The atoms. Types, numbers that lie, strings, absence, coercion, and the three equalities.",
  art: "./assets/track-values.jpg",
  lessons: [
    {
      id: "1-1",
      title: "Values, types, and typeof",
      subtitle: "Everything you touch is a value. There are not that many kinds.",
      minutes: 22,
      goals: ["List the seven typeof results you will live with", "Separate primitives from objects", "Use typeof as a flashlight, not a religion"],
      starter: `console.log(typeof 1);\nconsole.log(typeof "1");\nconsole.log(typeof true);\nconsole.log(typeof undefined);\nconsole.log(typeof null);\nconsole.log(typeof {});\nconsole.log(typeof function () {});\nconsole.log(typeof 1n);\nconsole.log(typeof Symbol("id"));\n`,
      sections: [
        {
          type: "prose",
          title: "A value is a finished thing",
          html: `<p>A <strong>value</strong> is data that exists. Not a name. Not a variable. The thing itself. <code>7</code> is a value whether or not anyone stored it. <code>"fire"</code> is a value. A function is a value. An object is a value.</p>
          <p>JavaScript is a machine for creating values, comparing them, and handing them around. If you cannot point at a line and say “this expression becomes <em>this</em> value,” you are not reading the program yet.</p>`,
        },
        {
          type: "prose",
          title: "The short list",
          html: `<p>Values come in a few kinds. <code>typeof</code> reports a string naming the kind:</p>
          <ul>
            <li><code>"undefined"</code></li>
            <li><code>"boolean"</code></li>
            <li><code>"number"</code></li>
            <li><code>"bigint"</code></li>
            <li><code>"string"</code></li>
            <li><code>"symbol"</code></li>
            <li><code>"function"</code></li>
            <li><code>"object"</code> — this bucket also swallows arrays, dates, and the infamous <code>null</code></li>
          </ul>
          <p>That is the whole flashlight. There is no <code>typeof</code> result <code>"array"</code>. There is no <code>"null"</code>.</p>`,
        },
        {
          type: "engine",
          html: `<p>Under the hood the spec talks about <em>primitive</em> values (immutable, copied by value) and <em>objects</em> (identity, properties, copied by sharing the reference). Functions are objects that the engine can call. <code>typeof</code> was designed in a hurry in 1995 and never got to tell the full truth — which is why <code>typeof null === "object"</code> is a fossil, not a philosophy.</p>`,
        },
        {
          type: "trap",
          html: `<p>“JavaScript is untyped.” No. JavaScript is <strong>dynamically</strong> typed: values have types, names do not. <code>let x = 1; x = "one";</code> is legal because <code>x</code> is a name, not a type. The number and the string each have a type the entire time they exist.</p>`,
        },
        {
          type: "code",
          title: "Names move. Values stay themselves.",
          code: `let x = 1;\nconsole.log(typeof x); // "number"\nx = "one";\nconsole.log(typeof x); // "string"`,
          caption: "x is a binding. The number 1 did not become a string. A different value took the name.",
        },
        {
          type: "predict",
          title: "The fossil",
          prompt: "What does this log?",
          code: `console.log(typeof null);\nconsole.log(typeof []);\nconsole.log(typeof function () {});`,
          options: [
            `"null" / "array" / "function"`,
            `"object" / "object" / "function"`,
            `"object" / "array" / "object"`,
            `"undefined" / "object" / "function"`,
          ],
          answer: 1,
          why: `<p><code>null</code> is a primitive, but <code>typeof null</code> is <code>"object"</code> — a bug from the first implementation, now frozen forever. Arrays are objects. Functions are objects too, but <code>typeof</code> special-cases them as <code>"function"</code> because that was useful.</p>`,
        },
        {
          type: "challenge",
          title: "Classify",
          html: `<p>Write <code>kind(value)</code> that returns <code>"null"</code> when the value is <code>null</code>, <code>"array"</code> when <code>Array.isArray(value)</code> is true, and otherwise returns <code>typeof value</code>.</p>`,
          starter: `function kind(value) {\n  // null, array, or typeof\n}\n\nconsole.log(kind(null));\nconsole.log(kind([1, 2]));\nconsole.log(kind(7));\n`,
          exports: ["kind"],
          tests: [
            { name: "null", run: `ctx.kind(null) === "null"` },
            { name: "array", run: `ctx.kind([1]) === "array"` },
            { name: "number", run: `ctx.kind(1) === "number"` },
            { name: "function", run: `ctx.kind(function () {}) === "function"` },
            { name: "plain object", run: `ctx.kind({}) === "object"` },
          ],
        },
      ],
    },
    {
      id: "1-2",
      title: "Numbers: the surprising truth",
      subtitle: "There is basically one number type, and it is a 64-bit float.",
      minutes: 25,
      goals: ["Know IEEE-754 is why 0.1 + 0.2 !== 0.3", "Meet NaN, Infinity, and -0", "Know when to reach for BigInt"],
      starter: `console.log(0.1 + 0.2);\nconsole.log(0.1 + 0.2 === 0.3);\nconsole.log(Number.MAX_SAFE_INTEGER);\nconsole.log(9007199254740993);\nconsole.log(1 / 0);\nconsole.log(0 / 0);\n`,
      sections: [
        {
          type: "prose",
          title: "One box for almost every number",
          html: `<p>In JavaScript, <code>1</code> and <code>1.5</code> live in the same type: <strong>Number</strong>. It is an IEEE-754 64-bit floating-point value. There is no separate integer type in everyday code.</p>
          <p>That design is why you can write <code>1 / 2</code> and get <code>0.5</code> instead of <code>0</code>. It is also why money, pixels, and big IDs will betray you if you treat Number like infinite math.</p>`,
        },
        {
          type: "code",
          title: "The famous crack",
          code: `console.log(0.1 + 0.2);\n// 0.30000000000000004\nconsole.log(0.1 + 0.2 === 0.3);\n// false`,
          caption: "This is not a JavaScript joke. It is how binary fractions work in almost every language that uses floats.",
        },
        {
          type: "prose",
          title: "Special residents",
          html: `<ul>
            <li><code>Infinity</code> and <code>-Infinity</code> — overflow, or divide by zero: <code>1 / 0</code>.</li>
            <li><code>NaN</code> (“Not a Number”) — a numeric value that means “this calculation failed.” <code>0 / 0</code>, <code>Number("nope")</code>.</li>
            <li><code>-0</code> — yes, the sign of zero exists. <code>1 / -Infinity === -0</code>.</li>
          </ul>
          <p><code>NaN</code> is the only value that is not equal to itself: <code>NaN === NaN</code> is <code>false</code>. Detect it with <code>Number.isNaN(x)</code>, not the old global <code>isNaN</code> (which coerces first and lies).</p>`,
        },
        {
          type: "engine",
          html: `<p>Safe integers are <code>-(2<sup>53</sup> − 1)</code> to <code>2<sup>53</sup> − 1</code>, available as <code>Number.MAX_SAFE_INTEGER</code>. Beyond that, integers cannot all be represented. <code>9007199254740993</code> collapses to <code>9007199254740992</code>. IDs from databases often need <strong>BigInt</strong> (<code>9007199254740993n</code>) or strings.</p>`,
        },
        {
          type: "trap",
          html: `<p>“<code>typeof NaN</code> is <code>'number'</code> so NaN is a number, how stupid.” It is a number in the type system: a floating-point encoding reserved for invalid results. The name is a cry for help, not a type.</p>`,
        },
        {
          type: "predict",
          title: "A quiet landmine",
          prompt: "What is the log?",
          code: `console.log(typeof NaN);\nconsole.log(NaN === NaN);\nconsole.log(Number.isNaN(NaN));`,
          options: [
            `"number" / true / true`,
            `"NaN" / false / true`,
            `"number" / false / true`,
            `"undefined" / false / false`,
          ],
          answer: 2,
          why: `<p><code>NaN</code> is a number-typed value that refuses equality with everyone, including itself. <code>Number.isNaN</code> is the honest detector.</p>`,
        },
        {
          type: "challenge",
          title: "Safe add",
          html: `<p>Write <code>safeAdd(a, b)</code>. If either argument is not a finite number (<code>Number.isFinite</code>), return <code>null</code>. Otherwise return <code>a + b</code>.</p>`,
          starter: `function safeAdd(a, b) {\n  // finite numbers only\n}\n\nconsole.log(safeAdd(2, 3));\nconsole.log(safeAdd(2, "3"));\nconsole.log(safeAdd(2, Infinity));\n`,
          exports: ["safeAdd"],
          tests: [
            { name: "2 + 3", run: `ctx.safeAdd(2, 3) === 5` },
            { name: "rejects strings", run: `ctx.safeAdd(2, "3") === null` },
            { name: "rejects Infinity", run: `ctx.safeAdd(2, Infinity) === null` },
            { name: "rejects NaN", run: `ctx.safeAdd(NaN, 1) === null` },
          ],
        },
      ],
    },
    {
      id: "1-3",
      title: "Strings: text as data",
      subtitle: "Immutable sequences of UTF-16 code units — which is not the same as “characters.”",
      minutes: 22,
      goals: ["Treat strings as immutable values", "Use template literals with intent", "Know that length counts code units"],
      starter: `const name = "glory";\nconsole.log(name.toUpperCase());\nconsole.log(name);\nconsole.log(name[0]);\nconsole.log(\`hello, \${name}\`);\n`,
      sections: [
        {
          type: "prose",
          title: "A string cannot be edited",
          html: `<p>Strings are primitives. They are immutable. <code>name.toUpperCase()</code> does not change <code>name</code>; it produces a <em>new</em> string value. If you keep thinking “methods mutate,” arrays will make sense and strings will feel haunted.</p>
          <p>You write them with <code>'single'</code>, <code>"double"</code>, or <code>\`templates\`</code>. Templates can interpolate expressions: <code>\`hello, \${name}\`</code>. The <code>\${...}</code> is an expression hole. It is evaluated, then turned into text.</p>`,
        },
        {
          type: "code",
          title: "Interpolation is an expression",
          code: `const n = 21;\nconsole.log(\`double is \${n * 2}\`);\n// "double is 42"`,
          caption: "Whatever lives in ${} is evaluated first, then stringified.",
        },
        {
          type: "prose",
          title: "Length is not “how many letters”",
          html: `<p>JavaScript strings are sequences of <strong>UTF-16 code units</strong>. Most English characters are one unit. Many emoji are two. <code>"👍".length</code> is <code>2</code>. If you need user-perceived characters, you need segmentation (or at least <code>[...str]</code> for many emoji). For this academy, remember the rule: <code>.length</code> counts units, not always what a human calls a character.</p>`,
        },
        {
          type: "engine",
          html: `<p>Indexing <code>str[0]</code> returns a one-unit string, or <code>undefined</code> if you walk off the end. There is no character type. A “character” is just a short string.</p>`,
        },
        {
          type: "predict",
          title: "Immutability",
          prompt: "What gets logged?",
          code: `let word = "road";\nword.toUpperCase();\nword[0] = "R";\nconsole.log(word);`,
          options: [`"ROAD"`, `"Road"`, `"road"`, `It throws.`],
          answer: 2,
          why: `<p><code>toUpperCase()</code> returned a value nobody kept. Assigning to <code>word[0]</code> fails silently in non-strict sloppy corners and does not mutate the primitive either. The binding still points at <code>"road"</code>.</p>`,
        },
        {
          type: "challenge",
          title: "Initials",
          html: `<p>Write <code>initials(fullName)</code> that takes a string like <code>"Ada Lovelace"</code> and returns <code>"AL"</code>. Split on spaces, take the first character of each word, join them, and uppercase the result. Assume words are separated by a single space.</p>`,
          starter: `function initials(fullName) {\n  // "Ada Lovelace" -> "AL"\n}\n\nconsole.log(initials("Ada Lovelace"));\n`,
          exports: ["initials"],
          tests: [
            { name: "Ada Lovelace", run: `ctx.initials("Ada Lovelace") === "AL"` },
            { name: "alan turing", run: `ctx.initials("alan turing") === "AT"` },
            { name: "Grace", run: `ctx.initials("Grace") === "G"` },
          ],
        },
      ],
    },
    {
      id: "1-4",
      title: "Booleans and the idea of truth",
      subtitle: "true and false are values. Truthiness is a conversion.",
      minutes: 18,
      goals: ["Keep boolean values separate from truthiness", "Memorize the falsy list", "Prefer Boolean() or !! only when you mean it"],
      starter: `console.log(Boolean(0));\nconsole.log(Boolean(""));\nconsole.log(Boolean("0"));\nconsole.log(Boolean([]));\nconsole.log(Boolean(null));\n`,
      sections: [
        {
          type: "prose",
          title: "Two exact values",
          html: `<p><code>true</code> and <code>false</code> are the boolean values. Comparisons produce them: <code>3 > 2</code> is <code>true</code>.</p>
          <p>Then there is a second idea, <strong>truthiness</strong>: when JavaScript needs a boolean (in <code>if</code>, <code>while</code>, <code>&&</code>, <code>||</code>), it coerces the value. A small set of values are <em>falsy</em>. Everything else is <em>truthy</em>.</p>`,
        },
        {
          type: "prose",
          title: "The entire falsy list",
          html: `<p>Commit this list. It is short and it never grows:</p>
          <ul>
            <li><code>false</code></li>
            <li><code>0</code> and <code>-0</code></li>
            <li><code>0n</code> (BigInt zero)</li>
            <li><code>""</code> (empty string)</li>
            <li><code>null</code></li>
            <li><code>undefined</code></li>
            <li><code>NaN</code></li>
          </ul>
          <p>That means <code>"0"</code>, <code>"false"</code>, <code>[]</code>, and <code>{}</code> are all truthy. Beginners bleed here.</p>`,
        },
        {
          type: "trap",
          html: `<p>“Empty things are false.” Empty string is. Empty array is not. Empty object is not. Absence of text is falsy; absence of elements is still an object, and objects are truthy.</p>`,
        },
        {
          type: "predict",
          title: "Which branch?",
          prompt: "What does this log?",
          code: `if ([]) {\n  console.log("yes");\n} else {\n  console.log("no");\n}`,
          options: [`"yes"`, `"no"`, `Nothing`, `It throws.`],
          answer: 0,
          why: `<p>An array is an object. Objects are truthy, even when they contain nothing. The <code>if</code> branch runs.</p>`,
        },
        {
          type: "challenge",
          title: "isFalsy",
          html: `<p>Write <code>isFalsy(value)</code> that returns <code>true</code> only for the seven falsy values (treat <code>-0</code> as falsy; <code>0n</code> too). Hint: <code>!value</code> already implements the language’s own conversion — use it.</p>`,
          starter: `function isFalsy(value) {\n  // use the language's own conversion\n}\n\nconsole.log(isFalsy(0));\nconsole.log(isFalsy([]));\n`,
          exports: ["isFalsy"],
          tests: [
            { name: "0", run: `ctx.isFalsy(0) === true` },
            { name: "empty string", run: `ctx.isFalsy("") === true` },
            { name: "null", run: `ctx.isFalsy(null) === true` },
            { name: "[] is not falsy", run: `ctx.isFalsy([]) === false` },
            { name: '"0" is not falsy', run: `ctx.isFalsy("0") === false` },
          ],
        },
      ],
    },
    {
      id: "1-5",
      title: "null, undefined, and absence",
      subtitle: "Two empty rooms. They are not the same furniture.",
      minutes: 18,
      goals: ["Define undefined vs null like an adult", "Know who produces which", "Stop fearing either"],
      starter: `let box;\nconsole.log(box);\nconsole.log(typeof box);\n\nconst empty = null;\nconsole.log(empty);\nconsole.log(typeof empty);\n`,
      sections: [
        {
          type: "prose",
          title: "Two answers to “nothing”",
          html: `<p><code>undefined</code> means <strong>no value was assigned</strong>. A binding that was declared but never given a value. A function parameter nobody passed. A property that does not exist. The language’s default absence.</p>
          <p><code>null</code> means <strong>a human (or an API) intentionally put “empty” here</strong>. It is a value you assign. JSON uses <code>null</code> because JSON has no <code>undefined</code>.</p>`,
        },
        {
          type: "code",
          title: "Who creates which",
          code: `function f(x) {\n  // x is undefined if the caller passed nothing\n  return x;\n}\n\nlet a;\nconsole.log(a);          // undefined\nconsole.log(f());        // undefined\nconsole.log({}.nope);    // undefined\nconsole.log(f(null));    // null — someone meant this`,
        },
        {
          type: "engine",
          html: `<p><code>undefined</code> is its own primitive type. <code>null</code> is a primitive too, but <code>typeof null === "object"</code>. When you want “either empty,” write <code>value == null</code> — the loose equality matches both <code>null</code> and <code>undefined</code>, and nothing else. That one idiom is a craftsman’s tool. We will justify it in the equality lesson.</p>`,
        },
        {
          type: "trap",
          html: `<p>“Always use <code>== null</code>” or “never use null.” Both slogans are lazy. Use <code>undefined</code> for “not provided.” Use <code>null</code> for “provided, empty.” Be consistent in a codebase. That is the whole ethic.</p>`,
        },
        {
          type: "predict",
          title: "Default absence",
          prompt: "What is logged?",
          code: `const user = { name: "Ada" };\nconsole.log(user.age);\nconsole.log(user.age === null);\nconsole.log(user.age === undefined);`,
          options: [
            `undefined / true / false`,
            `undefined / false / true`,
            `null / true / false`,
            `It throws.`,
          ],
          answer: 1,
          why: `<p>Missing properties are <code>undefined</code>, not <code>null</code>. Nobody assigned empty — the property is simply not there.</p>`,
        },
        {
          type: "challenge",
          title: "isAbsent",
          html: `<p>Write <code>isAbsent(value)</code> that returns <code>true</code> for <code>null</code> and <code>undefined</code> only.</p>`,
          starter: `function isAbsent(value) {\n  // null or undefined\n}\n`,
          exports: ["isAbsent"],
          tests: [
            { name: "undefined", run: `ctx.isAbsent(undefined) === true` },
            { name: "null", run: `ctx.isAbsent(null) === true` },
            { name: "0 is present", run: `ctx.isAbsent(0) === false` },
            { name: "empty string is present", run: `ctx.isAbsent("") === false` },
          ],
        },
      ],
    },
    {
      id: "1-6",
      title: "Type coercion: the secret language",
      subtitle: "JavaScript will turn values into other values. You must know the rules, not fear them.",
      minutes: 28,
      goals: ["See ToPrimitive / ToNumber / ToString / ToBoolean", "Predict + vs - on mixed types", "Stop being surprised by [] + []"],
      starter: `console.log(1 + "2");\nconsole.log(1 - "2");\nconsole.log("3" * "2");\nconsole.log(true + 1);\nconsole.log([] + []);\nconsole.log([] + {});\n`,
      sections: [
        {
          type: "prose",
          title: "Coercion is a feature with a spec",
          html: `<p><strong>Coercion</strong> is implicit conversion. When an operator needs a number, the engine runs <em>ToNumber</em>. When it needs a string, <em>ToString</em>. When it needs a boolean, <em>ToBoolean</em> (truthiness). Objects first go through <em>ToPrimitive</em>.</p>
          <p>You do not have to memorize every table. You do have to know which operators coerce, and to what.</p>`,
        },
        {
          type: "prose",
          title: "The operator that causes the war",
          html: `<p><code>+</code> is overloaded:</p>
          <ul>
            <li>If either side is a string (after ToPrimitive), <code>+</code> concatenates strings.</li>
            <li>Otherwise it adds numbers.</li>
          </ul>
          <p><code>-</code>, <code>*</code>, <code>/</code>, <code>%</code> always want numbers. So <code>"3" - 1</code> is <code>2</code>, but <code>"3" + 1</code> is <code>"31"</code>.</p>`,
        },
        {
          type: "code",
          title: "Same digits, different operator",
          code: `console.log("3" + 1); // "31"\nconsole.log("3" - 1); // 2\nconsole.log(true + 1); // 2   (true -> 1)\nconsole.log(false + 1); // 1`,
        },
        {
          type: "engine",
          html: `<p>Empty array → ToPrimitive → <code>""</code> via <code>join</code>. That is why <code>[] + []</code> is <code>""</code>. <code>{}</code> becomes <code>"[object Object]"</code>. These are not riddles from a mean god. They are ToPrimitive plus the <code>+</code> rule. Once you see the pipeline, the party tricks die.</p>`,
        },
        {
          type: "trap",
          html: `<p>“Never coerce.” You coerce every time you write <code>if (name)</code>. The adult move is: coerce <em>on the boundary</em> (user input, JSON, DOM) with <code>Number</code>, <code>String</code>, <code>Boolean</code>, then keep types honest inside your functions.</p>`,
        },
        {
          type: "predict",
          title: "Plus versus minus",
          prompt: "What is logged?",
          code: `console.log("5" + 2);\nconsole.log("5" - 2);`,
          options: [
            `7 / 3`,
            `"52" / 3`,
            `"52" / "5-2"`,
            `NaN / NaN`,
          ],
          answer: 1,
          why: `<p><code>+</code> sees a string and concatenates: <code>"52"</code>. <code>-</code> forces numbers: <code>5 - 2 === 3</code>.</p>`,
        },
        {
          type: "challenge",
          title: "toNumberOrNull",
          html: `<p>Write <code>toNumberOrNull(value)</code>. If <code>typeof value === "string"</code> and the trimmed string is empty, return <code>null</code>. If <code>typeof value === "boolean"</code> or <code>value == null</code>, return <code>null</code>. Otherwise take <code>Number(value)</code> and return it only when <code>Number.isFinite</code> is true.</p>`,
          starter: `function toNumberOrNull(value) {\n  // Number(...) then Number.isFinite\n}\n`,
          exports: ["toNumberOrNull"],
          tests: [
            { name: "numeric string", run: `ctx.toNumberOrNull("12") === 12` },
            { name: "number", run: `ctx.toNumberOrNull(4) === 4` },
            { name: "garbage", run: `ctx.toNumberOrNull("nope") === null` },
            { name: "empty string is 0? reject or accept — we reject empty as not useful", run: `ctx.toNumberOrNull("") === null` },
            { name: "null rejects", run: `ctx.toNumberOrNull(null) === null` },
          ],
        },
      ],
    },
    {
      id: "1-7",
      title: "Equality: ==, ===, and Object.is",
      subtitle: "Three comparators. Three jobs. One of them should be your default.",
      minutes: 24,
      goals: ["Default to ===", "Know the one good use of ==", "Know Object.is vs === on NaN and -0"],
      starter: `console.log(0 == "0");\nconsole.log(0 === "0");\nconsole.log(null == undefined);\nconsole.log(null === undefined);\nconsole.log(Object.is(NaN, NaN));\nconsole.log(NaN === NaN);\n`,
      sections: [
        {
          type: "prose",
          title: "Strict equality is sameness of type and value",
          html: `<p><code>===</code> asks: are these the same type, and the same value? No coercion. <code>1 === "1"</code> is <code>false</code>. This is your everyday tool.</p>
          <p><code>==</code> asks: can I coerce these until I can compare? It will turn strings into numbers, <code>true</code> into <code>1</code>, and it treats <code>null</code> and <code>undefined</code> as equal to each other (and only each other, among the empties).</p>`,
        },
        {
          type: "code",
          title: "The one elegant ==",
          code: `function missing(x) {\n  return x == null; // true for null AND undefined\n}\nconsole.log(missing(undefined));\nconsole.log(missing(null));\nconsole.log(missing(0));`,
          caption: "This is the rare case where == is clearer than two === checks.",
        },
        {
          type: "prose",
          title: "Object.is: the philosopher",
          html: `<p><code>Object.is(a, b)</code> is like <code>===</code> except:</p>
          <ul>
            <li><code>Object.is(NaN, NaN)</code> is <code>true</code></li>
            <li><code>Object.is(0, -0)</code> is <code>false</code></li>
          </ul>
          <p>Use it when those two edge cases matter (they sometimes do in maps and math). Do not sprinkle it everywhere to look clever.</p>`,
        },
        {
          type: "trap",
          html: `<p>“Always triple equals, never think.” Almost. Then people write <code>x === null || x === undefined</code> for the rest of their lives. Learn the one <code>== null</code> idiom. Ban every other <code>==</code> until you can recite the coercion table from memory — which you should not need to.</p>`,
        },
        {
          type: "predict",
          title: "The classic trick",
          prompt: "What is the log?",
          code: `console.log(0 == "");\nconsole.log(0 === "");\nconsole.log(false == "0");`,
          options: [
            `true / false / true`,
            `false / false / false`,
            `true / true / true`,
            `false / false / true`,
          ],
          answer: 0,
          why: `<p><code>==</code> turns both <code>""</code> and <code>"0"</code> toward numbers (<code>0</code>), and <code>false</code> toward <code>0</code>. <code>===</code> refuses to play. This is why loose equality feels haunted: too many roads lead to <code>0</code>.</p>`,
        },
        {
          type: "challenge",
          title: "sameValueZero",
          html: `<p>Write <code>sameValueZero(a, b)</code> used by <code>Map</code> and <code>Set</code>: like <code>===</code>, but <code>NaN</code> equals <code>NaN</code>, and <code>0</code> equals <code>-0</code>.</p>`,
          starter: `function sameValueZero(a, b) {\n  // ===, except NaN matches NaN\n}\n`,
          exports: ["sameValueZero"],
          tests: [
            { name: "1 and 1", run: `ctx.sameValueZero(1, 1) === true` },
            { name: "1 and '1'", run: `ctx.sameValueZero(1, "1") === false` },
            { name: "NaN and NaN", run: `ctx.sameValueZero(NaN, NaN) === true` },
            { name: "0 and -0", run: `ctx.sameValueZero(0, -0) === true` },
          ],
        },
      ],
    },
  ],
};
