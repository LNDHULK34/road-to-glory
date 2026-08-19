export const control = {
  id: "control",
  roman: "III",
  title: "Control",
  blurb: "Operators, short-circuit, optional chaining, branches, loops, and errors — the verbs.",
  art: "",
  lessons: [
    {
      id: "3-1",
      title: "Expressions versus statements",
      subtitle: "A value, or a job. Mixing them up is how beginners drown in ‘undefined’.",
      minutes: 14,
      goals: ["Spot expression positions", "Know that if is a statement", "Prefer expressions when a value is the point"],
      starter: `const feeling = true ? "gold" : "ash";\nconsole.log(feeling);\n`,
      sections: [
        {
          type: "prose",
          title: "Where a value is required",
          html: `<p>Some slots in the language <em>must</em> be expressions: the right-hand side of <code>=</code>, a function argument, the operand of <code>return</code>, the arms of the ternary <code>? :</code>.</p>
          <p><code>if</code> is not allowed there. <code>if</code> is a statement. When you need a choice that <em>is</em> a value, use the ternary or a function.</p>`,
        },
        {
          type: "code",
          title: "Statement vs expression choice",
          code: `// statement — does a job, produces no value you can name\nlet label;\nif (score > 10) label = "hero";\nelse label = "traveler";\n\n// expression — the choice IS the value\nconst label2 = score > 10 ? "hero" : "traveler";`,
        },
        {
          type: "trap",
          html: `<p>“Ternaries are unreadable.” Nested ternaries are. One ternary that picks a value is often clearer than a four-line <code>if</code> that exists only to assign. Use the form that matches the idea: job → statement; value → expression.</p>`,
        },
        {
          type: "predict",
          prompt: "What is the value of the whole assignment expression?",
          code: `let x;\nconsole.log((x = 3 + 4));`,
          options: [`undefined`, `7`, `"x = 3 + 4"`, `It throws.`],
          answer: 1,
          why: `<p>Assignment is an expression. Its value is the value that was assigned. That is why <code>while ((line = read()))</code> works in older styles — and why accidental <code>if (x = 1)</code> is a bug factory.</p>`,
        },
        {
          type: "challenge",
          title: "labelFor",
          html: `<p>Write <code>labelFor(score)</code> as a single return of a ternary: <code>"hero"</code> if <code>score &gt; 10</code>, otherwise <code>"traveler"</code>.</p>`,
          starter: `function labelFor(score) {\n  // one return, one ternary\n}\n`,
          exports: ["labelFor"],
          tests: [
            { name: "hero", run: `ctx.labelFor(11) === "hero"` },
            { name: "traveler", run: `ctx.labelFor(10) === "traveler"` },
            { name: "low", run: `ctx.labelFor(0) === "traveler"` },
          ],
        },
      ],
    },
    {
      id: "3-2",
      title: "Operators that think",
      subtitle: "&&, ||, ??, and ?. are control flow disguised as jewelry.",
      minutes: 24,
      goals: ["Know short-circuit returns a value, not a boolean", "Use ?? for nullish, not ||", "Read optional chaining as a guard"],
      starter: `console.log("" || "backup");\nconsole.log("" ?? "backup");\nconsole.log(0 || 5);\nconsole.log(0 ?? 5);\n`,
      sections: [
        {
          type: "prose",
          title: "Logical operators return a value",
          html: `<p><code>a && b</code> evaluates <code>a</code>. If it is falsy, the whole expression is <code>a</code> (and <code>b</code> never runs). If it is truthy, the expression is <code>b</code>.</p>
          <p><code>a || b</code> is the mirror: if <code>a</code> is truthy, you get <code>a</code>; otherwise <code>b</code>.</p>
          <p>They do not always return booleans. They return one of their operands. This is why <code>const name = input || "stranger"</code> works — and why it fails when <code>input</code> is <code>""</code> or <code>0</code>.</p>`,
        },
        {
          type: "prose",
          title: "Nullish coalescing",
          html: `<p><code>a ?? b</code> only falls through when <code>a</code> is <code>null</code> or <code>undefined</code>. Zero and empty string stay. This is the operator you wanted all those years you used <code>||</code> for defaults.</p>`,
        },
        {
          type: "prose",
          title: "Optional chaining",
          html: `<p><code>user?.address?.city</code> walks a path and bails with <code>undefined</code> if it hits <code>null</code> or <code>undefined</code>. It does not catch other errors. It is not a try/catch in jewelry form.</p>
          <p><code>fn?.()</code> calls only if <code>fn</code> is not nullish. <code>obj?.[key]</code> reads a computed key safely.</p>`,
        },
        {
          type: "trap",
          html: `<p>“<code>||</code> means default.” It means “if falsy, skip.” Defaults for numbers and strings should almost always be <code>??</code>, or you will replace a legitimate <code>0</code> with a fallback and then hunt a ghost for an hour.</p>`,
        },
        {
          type: "predict",
          prompt: "What two values are logged?",
          code: `console.log(0 || 8);\nconsole.log(0 ?? 8);`,
          options: [`8 / 8`, `0 / 0`, `8 / 0`, `0 / 8`],
          answer: 2,
          why: `<p><code>0</code> is falsy, so <code>||</code> skips it and yields <code>8</code>. <code>0</code> is not nullish, so <code>??</code> keeps it.</p>`,
        },
        {
          type: "challenge",
          title: "cityOf",
          html: `<p>Write <code>cityOf(user)</code> that returns <code>user.address.city</code> when it exists, otherwise <code>"unknown"</code>. Use <code>?.</code> and <code>??</code>. Do not throw if <code>user</code> or <code>address</code> is missing.</p>`,
          starter: `function cityOf(user) {\n  // user?.address?.city ?? "unknown"\n}\n`,
          exports: ["cityOf"],
          tests: [
            { name: "present", run: `ctx.cityOf({ address: { city: "Paris" } }) === "Paris"` },
            { name: "missing address", run: `ctx.cityOf({ name: "Ada" }) === "unknown"` },
            { name: "null user", run: `ctx.cityOf(null) === "unknown"` },
            { name: "undefined city becomes unknown", run: `ctx.cityOf({ address: {} }) === "unknown"` },
          ],
        },
      ],
    },
    {
      id: "3-3",
      title: "Conditionals",
      subtitle: "if, else, switch — choosing a road without getting cute.",
      minutes: 16,
      goals: ["Write honest branches", "Know switch uses ===", "Keep default explicit"],
      starter: `function toll(role) {\n  switch (role) {\n    case "knight":\n      return 0;\n    case "merchant":\n      return 5;\n    default:\n      return 2;\n  }\n}\nconsole.log(toll("merchant"));\n`,
      sections: [
        {
          type: "prose",
          title: "if is a question to truthiness",
          html: `<p><code>if (value)</code> coerces <code>value</code> with ToBoolean. If you meant “is this <code>null</code>?”, write that. If you meant “is this array empty?”, write <code>array.length === 0</code>. Hidden truthiness in a serious condition is how bugs dress for work.</p>`,
        },
        {
          type: "prose",
          title: "switch is a chain of ===",
          html: `<p><code>switch (x)</code> compares <code>x</code> to each <code>case</code> with <code>===</code>. No coercion. Fall-through is real: if you omit <code>break</code> or <code>return</code>, the next case runs. That is sometimes elegant (group cases) and sometimes a wound.</p>
          <p>Always write a <code>default</code> when the set of cases is not obviously closed. Future you will add a role and forget.</p>`,
        },
        {
          type: "predict",
          prompt: "What is logged?",
          code: `const n = "2";\nswitch (n) {\n  case 2:\n    console.log("number");\n    break;\n  case "2":\n    console.log("string");\n    break;\n  default:\n    console.log("other");\n}`,
          options: [`"number"`, `"string"`, `"other"`, `"number" then "string"`],
          answer: 1,
          why: `<p><code>"2" === 2</code> is false. The string case matches. Switch does not coerce.</p>`,
        },
        {
          type: "challenge",
          title: "toll",
          html: `<p>Write <code>toll(role)</code>: <code>"knight"</code> pays <code>0</code>, <code>"merchant"</code> pays <code>5</code>, everyone else pays <code>2</code>.</p>`,
          starter: `function toll(role) {\n  // switch or if — your taste, our tests\n}\n`,
          exports: ["toll"],
          tests: [
            { name: "knight", run: `ctx.toll("knight") === 0` },
            { name: "merchant", run: `ctx.toll("merchant") === 5` },
            { name: "wanderer", run: `ctx.toll("wanderer") === 2` },
          ],
        },
      ],
    },
    {
      id: "3-4",
      title: "Loops",
      subtitle: "while, for, for...of. Repeating work without losing the plot.",
      minutes: 20,
      goals: ["Write a for loop from first principles", "Prefer for...of for values", "Know why for...in is a trap on arrays"],
      starter: `const road = ["gate", "forest", "peak"];\nfor (const step of road) {\n  console.log(step);\n}\n`,
      sections: [
        {
          type: "prose",
          title: "Three honest loops",
          html: `<ul>
            <li><code>while (cond) { ... }</code> — unknown number of times, condition first.</li>
            <li><code>for (init; cond; step) { ... }</code> — the classic counting machine.</li>
            <li><code>for (const item of iterable) { ... }</code> — walk values of arrays, strings, maps, sets.</li>
          </ul>
          <p><code>for (const key in object)</code> walks <em>enumerable keys</em>, including inherited ones. On arrays it gives index strings and sometimes extra junk. Do not use <code>for...in</code> to walk arrays.</p>`,
        },
        {
          type: "code",
          title: "Count, then prefer of",
          code: `for (let i = 0; i < road.length; i++) {\n  console.log(i, road[i]);\n}\n\nfor (const step of road) {\n  console.log(step);\n}`,
        },
        {
          type: "engine",
          html: `<p><code>for...of</code> asks the object for an iterator via <code>Symbol.iterator</code>. Arrays have one. Plain objects do not. That is why <code>for (const x of {a:1})</code> throws, and why we will treat iterables as their own track later.</p>`,
        },
        {
          type: "predict",
          prompt: "What is logged?",
          code: `let n = 0;\nwhile (n < 3) {\n  n = n + 1;\n}\nconsole.log(n);`,
          options: [`0`, `2`, `3`, `infinite loop`],
          answer: 2,
          why: `<p>The body runs for n = 0, 1, 2. Each time n grows. When n becomes 3 the condition fails. The binding holds 3.</p>`,
        },
        {
          type: "challenge",
          title: "sumTo",
          html: `<p>Write <code>sumTo(n)</code> that returns <code>1 + 2 + ... + n</code> using a loop (not the closed formula, not recursion). If <code>n &lt; 1</code>, return <code>0</code>.</p>`,
          starter: `function sumTo(n) {\n  // loop\n}\n`,
          exports: ["sumTo"],
          tests: [
            { name: "sumTo 3", run: `ctx.sumTo(3) === 6` },
            { name: "sumTo 1", run: `ctx.sumTo(1) === 1` },
            { name: "sumTo 0", run: `ctx.sumTo(0) === 0` },
            { name: "sumTo 10", run: `ctx.sumTo(10) === 55` },
          ],
        },
      ],
    },
    {
      id: "3-5",
      title: "Errors and throw",
      subtitle: "Failure is a value too — if you throw it on purpose.",
      minutes: 18,
      goals: ["throw new Error with a message", "catch only what you can heal", "finally always runs"],
      starter: `function claim(age) {\n  if (age < 0) throw new Error("age below zero");\n  return age;\n}\n\ntry {\n  console.log(claim(-1));\n} catch (err) {\n  console.log("caught", err.message);\n}\n`,
      sections: [
        {
          type: "prose",
          title: "An error is an object you throw",
          html: `<p><code>throw</code> unwinds the call stack until a <code>try/catch</code> grabs it, or the host prints a red stack and stops that job.</p>
          <p>Throw <code>Error</code> (or a subclass), not strings. Errors have <code>message</code> and a stack trace. Strings do not.</p>
          <p>Catch only if you have a plan: recover, wrap, or translate. An empty <code>catch (e) {}</code> is how production systems go silent and die.</p>`,
        },
        {
          type: "code",
          title: "finally is a vow",
          code: `try {\n  work();\n} catch (err) {\n  log(err);\n  throw err; // rethrow if you did not heal it\n} finally {\n  unlock(); // runs on success AND failure\n}`,
        },
        {
          type: "trap",
          html: `<p>“Catch everything and return null.” You just invented a second, worse <code>undefined</code>. Let unknown errors surface. Handle the ones your function promised to handle.</p>`,
        },
        {
          type: "predict",
          prompt: "What is logged, in order?",
          code: `try {\n  console.log("a");\n  throw new Error("x");\n  console.log("b");\n} catch (e) {\n  console.log("c");\n} finally {\n  console.log("d");\n}`,
          options: [`a b c d`, `a c d`, `a d`, `c d`],
          answer: 1,
          why: `<p><code>a</code> runs. <code>throw</code> skips <code>b</code>. <code>catch</code> logs <code>c</code>. <code>finally</code> always logs <code>d</code>.</p>`,
        },
        {
          type: "challenge",
          title: "parseAge",
          html: `<p>Write <code>parseAge(value)</code>. Use your judgment: if <code>Number(value)</code> is a finite number <code>&gt;= 0</code>, return that number. Otherwise throw an <code>Error</code> whose message is <code>"invalid age"</code>.</p>`,
          starter: `function parseAge(value) {\n  // return a number or throw\n}\n`,
          exports: ["parseAge"],
          tests: [
            { name: "numeric string", run: `ctx.parseAge("21") === 21` },
            { name: "zero ok", run: `ctx.parseAge(0) === 0` },
            {
              name: "negative throws",
              run: `(function () { try { ctx.parseAge(-1); return false; } catch (e) { return e instanceof Error && e.message === "invalid age"; } })()`,
            },
            {
              name: "garbage throws",
              run: `(function () { try { ctx.parseAge("no"); return false; } catch (e) { return e.message === "invalid age"; } })()`,
            },
          ],
        },
      ],
    },
  ],
};
