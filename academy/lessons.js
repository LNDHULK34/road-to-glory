/* ═══════════════════════════════════════════════════════════
   ROAD TO GLORY — Lesson content
   Each lesson: sections (learn), quiz (MCQ), exercises (code).
   Exercise tests: after YOUR code runs, each `expr` is evaluated
   and compared to `expected`.
   ═══════════════════════════════════════════════════════════ */

const LESSONS = [
  {
    id: "l01",
    level: "Level 1 — Foundations",
    title: "Values, Types & Variables",
    icon: "🔤",
    sections: [
      {
        html: `
        <h2>1. Everything is a value</h2>
        <p>When you write JavaScript, you're just moving <b>values</b> around. Every value has a <b>type</b>. There are <b>7 primitive types</b> + objects — here are the 5 you'll use every day:</p>
        <pre class="code-block"><span class="c-num">42</span>          <span class="c-comment">// number  (JS has ONE number type — no int vs float)</span>
<span class="c-str">"hello"</span>     <span class="c-comment">// string</span>
<span class="c-kw">true</span>        <span class="c-comment">// boolean</span>
<span class="c-kw">undefined</span>   <span class="c-comment">// "no value was ever put here"</span>
<span class="c-kw">null</span>        <span class="c-comment">// "I deliberately made this empty"</span></pre>
        <p>Ask JS what type something is with <code class="inline">typeof</code>:</p>
        <pre class="code-block"><span class="c-kw">typeof</span> <span class="c-num">42</span>        <span class="c-comment">// "number"</span>
<span class="c-kw">typeof</span> <span class="c-str">"hello"</span>   <span class="c-comment">// "string"</span>
<span class="c-kw">typeof</span> <span class="c-kw">true</span>      <span class="c-comment">// "boolean"</span></pre>
        <div class="warn"><b>⚠️ Trap #1 — the famous bug:</b> <code class="inline">typeof null</code> returns <code class="inline">"object"</code>. It's a bug from 1995 that will never be fixed. Interviewers LOVE this one. Memorize it.</div>
        <div class="warn"><b>⚠️ Trap #2 — NaN:</b> <code class="inline">"abc" * 2</code> gives <code class="inline">NaN</code> ("Not a Number")… but <code class="inline">typeof NaN</code> is <code class="inline">"number"</code> 🤯. And <code class="inline">NaN === NaN</code> is <code class="inline">false</code> — NaN equals nothing, not even itself! Use <code class="inline">Number.isNaN(x)</code> to check for it.</div>
        `
      },
      {
        html: `
        <h2>2. Storing values: const & let</h2>
        <pre class="code-block"><span class="c-kw">const</span> name = <span class="c-str">"Zryan"</span>;   <span class="c-comment">// can NEVER be reassigned</span>
<span class="c-kw">let</span> score = <span class="c-num">0</span>;          <span class="c-comment">// CAN be reassigned</span>
score = <span class="c-num">10</span>;             <span class="c-comment">// ✅ fine</span>

<span class="c-kw">const</span> pi = <span class="c-num">3.14</span>;
pi = <span class="c-num">3</span>;                 <span class="c-comment">// ❌ TypeError! const blocks this</span></pre>
        <div class="tip"><b>💡 The professional habit:</b> always write <code class="inline">const</code>. Only switch to <code class="inline">let</code> when JS complains that you need to reassign. When you read code later, <code class="inline">const</code> <i>guarantees</i> that variable never changed — whole categories of bugs die instantly.</div>
        <p class="muted">You'll also see <code class="inline">var</code> in old tutorials — it's legacy and has weird scoping bugs. We never use it.</p>
        <h3>const with objects — the subtle part</h3>
        <pre class="code-block"><span class="c-kw">const</span> player = { hp: <span class="c-num">100</span> };
player.hp = <span class="c-num">90</span>;   <span class="c-comment">// ✅ allowed! we changed the CONTENTS</span>
player = {};      <span class="c-comment">// ❌ TypeError — reassigning the BINDING is blocked</span></pre>
        `
      },
      {
        html: `
        <h2>3. Strings & template literals</h2>
        <pre class="code-block"><span class="c-kw">const</span> name = <span class="c-str">"Dana"</span>;
<span class="c-kw">const</span> age = <span class="c-num">21</span>;

<span class="c-comment">// Old way — concatenation (clunky):</span>
<span class="c-kw">const</span> msg1 = <span class="c-str">"Hi "</span> + name + <span class="c-str">", you are "</span> + age;

<span class="c-comment">// Modern way — template literal (backticks + \${}):</span>
<span class="c-kw">const</span> msg2 = <span class="c-str">\`Hi \${name}, you are \${age}\`</span>;  <span class="c-comment">// ← always prefer this</span></pre>
        <p>String tools you'll use daily:</p>
        <pre class="code-block"><span class="c-str">"hello"</span>.length            <span class="c-comment">// 5</span>
<span class="c-str">"hello"</span>.toUpperCase()     <span class="c-comment">// "HELLO"</span>
<span class="c-str">"  hi  "</span>.trim()           <span class="c-comment">// "hi"</span>
<span class="c-str">"hello"</span>[<span class="c-num">0</span>]                <span class="c-comment">// "h"</span>
<span class="c-str">"hello"</span>.includes(<span class="c-str">"ell"</span>)   <span class="c-comment">// true</span></pre>
        `
      },
      {
        html: `
        <h2>4. Truthy & falsy</h2>
        <p>When JS needs a yes/no answer from any value, it converts it to a boolean. Exactly <b>6 values are falsy</b> — everything else is truthy:</p>
        <pre class="code-block"><span class="c-kw">false</span>   <span class="c-num">0</span>   <span class="c-str">""</span>   <span class="c-kw">null</span>   <span class="c-kw">undefined</span>   NaN</pre>
        <div class="warn"><b>⚠️ Surprising truthy values:</b> <code class="inline">"0"</code> (non-empty string!), <code class="inline">[]</code> (empty array), <code class="inline">{}</code> (empty object) — ALL truthy.</div>
        <h3>Number traps to memorize</h3>
        <pre class="code-block"><span class="c-num">0.1</span> + <span class="c-num">0.2</span>            <span class="c-comment">// 0.30000000000000004 😱 (floating point — all languages)</span>
<span class="c-num">0.1</span> + <span class="c-num">0.2</span> === <span class="c-num">0.3</span>    <span class="c-comment">// false!</span>
<span class="c-num">10</span> / <span class="c-num">0</span>               <span class="c-comment">// Infinity (no crash!)</span>
Number(<span class="c-str">"42"</span>)         <span class="c-comment">// 42     — string → number</span>
Number(<span class="c-str">"42abc"</span>)      <span class="c-comment">// NaN</span>
String(<span class="c-num">42</span>)           <span class="c-comment">// "42"   — number → string</span></pre>
        <div class="tip">📖 Done reading? Hit the <b>🎯 Quiz</b> tab to test your brain, then <b>💻 Exercises</b> to write real code. Complete all exercises to unlock the next lesson!</div>
        `
      }
    ],
    quiz: [
      {
        q: "What does this print?",
        code: "console.log(typeof null);",
        options: ['"null"', '"object"', '"undefined"', 'Error'],
        answer: 1,
        explain: 'The famous 1995 bug! typeof null returns "object" and it will never be fixed because too much of the web depends on it.'
      },
      {
        q: "What does this print?",
        code: 'console.log(typeof "true");',
        options: ['"boolean"', '"string"', '"true"', '"object"'],
        answer: 1,
        explain: '"true" is in quotes — it\'s a STRING that happens to contain the word true. typeof gives "string".'
      },
      {
        q: "Will this code run fine or throw an error?",
        code: "const lives = 3;\nlives = lives - 1;",
        options: ["Runs fine, lives becomes 2", "TypeError — can't reassign a const", "lives becomes NaN", "Silently ignored"],
        answer: 1,
        explain: "const blocks reassignment. If a value needs to change, declare it with let."
      },
      {
        q: "Which of these is TRUTHY?",
        code: null,
        options: ['""  (empty string)', '0', '"0"  (string zero)', 'undefined'],
        answer: 2,
        explain: '"0" is a NON-EMPTY string, so it\'s truthy! Only these 6 are falsy: false, 0, "", null, undefined, NaN.'
      },
      {
        q: "What does this print?",
        code: "console.log(NaN === NaN);",
        options: ['true', 'false', 'NaN', 'Error'],
        answer: 1,
        explain: "NaN equals NOTHING — not even itself. That's why we use Number.isNaN(x) to check for it."
      },
      {
        q: "Is this allowed?",
        code: "const player = { hp: 100 };\nplayer.hp = 50;",
        options: ["Yes — we changed the contents, not the binding", "No — const makes objects fully frozen", "Only with let", "It becomes undefined"],
        answer: 0,
        explain: "const protects the BINDING (you can't do player = something else), but the object's contents can still change."
      },
      {
        q: "What does this evaluate to?",
        code: "0.1 + 0.2 === 0.3",
        options: ['true', 'false', 'NaN', '0.3'],
        answer: 1,
        explain: "Floating point! 0.1 + 0.2 is actually 0.30000000000000004. Every language with IEEE-754 floats does this — it's not just JS."
      }
    ],
    exercises: [
      {
        title: "Exercise 1 — Declare like a pro",
        instructions: 'Declare a constant <code class="inline">birthYear</code> with the value <b>2004</b>, and a variable <code class="inline">score</code> starting at <b>0</b>. Then increase score by <b>10</b>. Use the RIGHT keyword for each (const vs let).',
        starter: "// your code here\n",
        tests: [
          { label: "birthYear equals 2004", expr: "birthYear", expected: 2004 },
          { label: "score ended up as 10", expr: "score", expected: 10 },
          { label: "birthYear is a number (not a string)", expr: "typeof birthYear", expected: "number" }
        ]
      },
      {
        title: "Exercise 2 — Template literal",
        instructions: 'Using the given variables, build the variable <code class="inline">message</code> with EXACTLY this text: <code class="inline">Player Dana has 250 points</code>.<br>Rule: use a template literal (backticks + ${}) — no + concatenation!',
        starter: 'const playerName = "Dana";\nconst points = 250;\n\nconst message = /* your template literal */;\n',
        mustInclude: "`",
        mustIncludeMsg: "Use a template literal (backticks)!",
        tests: [
          { label: 'message === "Player Dana has 250 points"', expr: "message", expected: "Player Dana has 250 points" }
        ]
      },
      {
        title: "Exercise 3 — Clean the email",
        instructions: 'Take <code class="inline">messyEmail</code> and produce <code class="inline">cleanEmail</code>: trimmed of spaces AND fully lowercase. Expected result: <code class="inline">dana@example.com</code>. Hint: chain two string methods.',
        starter: 'const messyEmail = "   DANA@Example.COM  ";\n\nconst cleanEmail = /* chain methods on messyEmail */;\n',
        tests: [
          { label: 'cleanEmail === "dana@example.com"', expr: "cleanEmail", expected: "dana@example.com" }
        ]
      },
      {
        title: "Exercise 4 — Type conversion",
        instructions: 'You received <code class="inline">input</code> as a string from a form. Convert it to a real number in <code class="inline">asNumber</code>, then create <code class="inline">doubled</code> = twice that number.',
        starter: 'const input = "21";\n\nconst asNumber = /* convert input to a number */;\nconst doubled = /* twice asNumber */;\n',
        tests: [
          { label: "asNumber is the NUMBER 21", expr: "asNumber", expected: 21 },
          { label: 'typeof asNumber === "number"', expr: "typeof asNumber", expected: "number" },
          { label: "doubled === 42", expr: "doubled", expected: 42 }
        ]
      },
      {
        title: "Exercise 5 — Truthy/falsy predictions",
        instructions: 'Set each variable to <code class="inline">true</code> if the value is truthy, or <code class="inline">false</code> if falsy. Think — don\'t guess!',
        starter: '// is "" truthy?\nconst a = /* true or false */;\n// is "0" truthy?\nconst b = /* true or false */;\n// is 0 truthy?\nconst c = /* true or false */;\n// is [] truthy?\nconst d = /* true or false */;\n',
        tests: [
          { label: '"" → falsy', expr: "a", expected: false },
          { label: '"0" → truthy (non-empty string!)', expr: "b", expected: true },
          { label: "0 → falsy", expr: "c", expected: false },
          { label: "[] → truthy (surprise!)", expr: "d", expected: true }
        ]
      }
    ]
  },

  {
    id: "l02",
    level: "Level 1 — Foundations",
    title: "Operators & Type Coercion",
    icon: "⚖️",
    sections: [
      {
        html: `
        <h2>1. Arithmetic & the sneaky +</h2>
        <pre class="code-block"><span class="c-num">10</span> + <span class="c-num">3</span>    <span class="c-comment">// 13</span>
<span class="c-num">10</span> - <span class="c-num">3</span>    <span class="c-comment">// 7</span>
<span class="c-num">10</span> * <span class="c-num">3</span>    <span class="c-comment">// 30</span>
<span class="c-num">10</span> / <span class="c-num">3</span>    <span class="c-comment">// 3.3333...</span>
<span class="c-num">10</span> % <span class="c-num">3</span>    <span class="c-comment">// 1  (remainder — SUPER useful: x % 2 === 0 means even)</span>
<span class="c-num">2</span> ** <span class="c-num">10</span>   <span class="c-comment">// 1024 (power)</span></pre>
        <div class="warn"><b>⚠️ The + operator has a split personality:</b> if EITHER side is a string, it glues (concatenates). All other math operators convert to numbers!<br><br>
        <code class="inline">"5" + 1&nbsp;&nbsp;→ "51"</code> (glue!)<br>
        <code class="inline">"5" - 1&nbsp;&nbsp;→ 4</code> (math!)<br>
        <code class="inline">"5" * "2" → 10</code> (math!)</div>
        <p>This is called <b>type coercion</b> — JS silently converting types. It's the #1 source of WTF moments, so let's master it instead of fearing it.</p>
        `
      },
      {
        html: `
        <h2>2. == vs === — the eternal battle</h2>
        <pre class="code-block"><span class="c-num">5</span> == <span class="c-str">"5"</span>     <span class="c-comment">// true  — == coerces types first 😬</span>
<span class="c-num">5</span> === <span class="c-str">"5"</span>    <span class="c-comment">// false — === checks type AND value ✅</span>

<span class="c-num">0</span> == <span class="c-kw">false</span>   <span class="c-comment">// true  😬</span>
<span class="c-num">0</span> === <span class="c-kw">false</span>  <span class="c-comment">// false ✅</span>

<span class="c-kw">null</span> == <span class="c-kw">undefined</span>   <span class="c-comment">// true  (the ONE useful == case)</span>
<span class="c-kw">null</span> === <span class="c-kw">undefined</span>  <span class="c-comment">// false</span></pre>
        <div class="tip"><b>💡 The rule pros follow:</b> ALWAYS use <code class="inline">===</code> and <code class="inline">!==</code>. Loose equality (<code class="inline">==</code>) follows a bizarre 22-step spec algorithm nobody memorizes. Just say no.</div>
        <h3>Party tricks (understand, never write!)</h3>
        <pre class="code-block">[] + []      <span class="c-comment">// ""      (both become strings: "" + "")</span>
[] + {}      <span class="c-comment">// "[object Object]"</span>
<span class="c-str">"11"</span> + <span class="c-num">1</span>     <span class="c-comment">// "111"   (glue)</span>
<span class="c-str">"11"</span> - <span class="c-num">1</span>     <span class="c-comment">// 10      (math)</span>
<span class="c-kw">true</span> + <span class="c-kw">true</span>  <span class="c-comment">// 2       (true coerces to 1)</span></pre>
        `
      },
      {
        html: `
        <h2>3. Comparison & logical operators</h2>
        <pre class="code-block"><span class="c-num">10</span> > <span class="c-num">5</span>     <span class="c-comment">// true</span>
<span class="c-num">10</span> >= <span class="c-num">10</span>   <span class="c-comment">// true</span>
<span class="c-num">10</span> !== <span class="c-num">9</span>   <span class="c-comment">// true</span>

<span class="c-comment">// && (AND) — all must be true</span>
age >= <span class="c-num">18</span> && hasTicket   

<span class="c-comment">// || (OR) — at least one true</span>
isAdmin || isOwner        

<span class="c-comment">// ! (NOT) — flips</span>
!<span class="c-kw">true</span>   <span class="c-comment">// false</span></pre>
        <h3>The secret power: && and || return VALUES, not just booleans</h3>
        <pre class="code-block"><span class="c-str">"hi"</span> || <span class="c-str">"default"</span>      <span class="c-comment">// "hi"      (first truthy value)</span>
<span class="c-str">""</span> || <span class="c-str">"default"</span>        <span class="c-comment">// "default" (fallback pattern!)</span>
<span class="c-kw">null</span> ?? <span class="c-str">"default"</span>      <span class="c-comment">// "default" (?? = only null/undefined trigger fallback)</span>
<span class="c-num">0</span> || <span class="c-num">100</span>               <span class="c-comment">// 100  😬 (0 is falsy!)</span>
<span class="c-num">0</span> ?? <span class="c-num">100</span>               <span class="c-comment">// 0    ✅ (?? keeps real values like 0 and "")</span></pre>
        <div class="tip"><b>💡 Modern JS:</b> use <code class="inline">??</code> (nullish coalescing) for defaults when 0 or "" are valid values.</div>
        `
      }
    ],
    quiz: [
      {
        q: "What does this print?",
        code: 'console.log("5" + 3);',
        options: ['8', '"53"', 'NaN', 'Error'],
        answer: 1,
        explain: "+ with a string on either side means GLUE. \"5\" + 3 → \"53\"."
      },
      {
        q: "And this one?",
        code: 'console.log("5" - 3);',
        options: ['2', '"53"', '"2"', 'NaN'],
        answer: 0,
        explain: 'Minus has no string job, so it converts: "5" becomes 5, and 5 - 3 = 2. Only + glues!'
      },
      {
        q: "What does this evaluate to?",
        code: '0 == false',
        options: ['true', 'false', 'NaN', 'Error'],
        answer: 0,
        explain: "== coerces! false becomes 0, so 0 == 0 → true. This is why we always use === instead."
      },
      {
        q: "What does this evaluate to?",
        code: '5 === "5"',
        options: ['true', 'false'],
        answer: 1,
        explain: "=== checks TYPE and value. number vs string → different types → false. No coercion, no surprises."
      },
      {
        q: "What's the result?",
        code: 'const volume = 0;\nconst result = volume || 50;',
        options: ['0', '50', 'true', 'undefined'],
        answer: 1,
        explain: "0 is falsy, so || skips it and returns 50 — even though 0 was probably a VALID volume! This is why ?? exists."
      },
      {
        q: "And with ?? instead?",
        code: 'const volume = 0;\nconst result = volume ?? 50;',
        options: ['0', '50', 'null', 'Error'],
        answer: 0,
        explain: "?? only falls back on null/undefined. 0 is a real value, so it's kept. Use ?? for defaults!"
      },
      {
        q: "How do you check if a number n is even?",
        code: null,
        options: ['n % 2 === 0', 'n / 2 === 0', 'n % 2 === 1', 'n // 2 === 0'],
        answer: 0,
        explain: "% gives the remainder. Even numbers divide by 2 with remainder 0."
      }
    ],
    exercises: [
      {
        title: "Exercise 1 — Predict coercion",
        instructions: 'Without running first — set each variable to what the expression evaluates to. Strings in quotes, numbers as numbers, booleans as true/false.',
        starter: 'const a = /* what is "10" + 5 ?  */;\nconst b = /* what is "10" - 5 ?  */;\nconst c = /* what is 5 == "5" ?  */;\nconst d = /* what is 5 === "5" ? */;\n',
        tests: [
          { label: '"10" + 5', expr: "a", expected: "105" },
          { label: '"10" - 5', expr: "b", expected: 5 },
          { label: '5 == "5"', expr: "c", expected: true },
          { label: '5 === "5"', expr: "d", expected: false }
        ]
      },
      {
        title: "Exercise 2 — Even or odd",
        instructions: 'Create <code class="inline">isEven</code> — true if <code class="inline">n</code> is even, using the % operator. Then <code class="inline">isBig</code> — true if n is greater than 100. Then <code class="inline">bigAndEven</code> — true only if BOTH are true.',
        starter: 'const n = 246;\n\nconst isEven = /* use % */;\nconst isBig = /* use > */;\nconst bigAndEven = /* combine with && */;\n',
        tests: [
          { label: "isEven is true for 246", expr: "isEven", expected: true },
          { label: "isBig is true for 246", expr: "isBig", expected: true },
          { label: "bigAndEven is true", expr: "bigAndEven", expected: true }
        ]
      },
      {
        title: "Exercise 3 — Safe defaults with ??",
        instructions: 'The user set their volume to 0 (muted — a VALID choice) and never picked a username (undefined). Create <code class="inline">finalVolume</code> (keep 0 if set!) and <code class="inline">finalName</code> (fallback to "Guest"). Choose the right operator: <code class="inline">||</code> or <code class="inline">??</code>.',
        starter: 'const savedVolume = 0;\nconst savedName = undefined;\n\nconst finalVolume = /* keep 0! */;\nconst finalName = /* fallback to "Guest" */;\n',
        tests: [
          { label: "finalVolume stays 0 (muted is valid!)", expr: "finalVolume", expected: 0 },
          { label: 'finalName === "Guest"', expr: "finalName", expected: "Guest" }
        ]
      }
    ]
  },

  /* ── Locked lessons (coming soon — we build these as you progress) ── */
  { id: "l03", level: "Level 1 — Foundations", title: "Conditionals & Logic", icon: "🔀", locked: true },
  { id: "l04", level: "Level 1 — Foundations", title: "Loops & Iteration", icon: "🔁", locked: true },
  { id: "l05", level: "Level 1 — Foundations", title: "Functions I", icon: "🧩", locked: true },
  { id: "l06", level: "Level 2 — Data Structures", title: "Arrays Deep Dive", icon: "📦", locked: true },
  { id: "l07", level: "Level 2 — Data Structures", title: "map / filter / reduce", icon: "🔄", locked: true },
  { id: "l08", level: "Level 2 — Data Structures", title: "Objects Deep Dive", icon: "🗂️", locked: true },
  { id: "l11", level: "Level 3 — Functions Mastery", title: "Arrow Functions & this", icon: "🏹", locked: true },
  { id: "l12", level: "Level 3 — Functions Mastery", title: "Closures", icon: "🔒", locked: true },
  { id: "l20", level: "Level 5 — Async JS", title: "The Event Loop", icon: "🌀", locked: true },
  { id: "l22", level: "Level 5 — Async JS", title: "Promises & async/await", icon: "⏳", locked: true }
];
