export const orientation = {
  id: "orientation",
  roman: "0",
  title: "The gate",
  blurb: "What JavaScript is, how a program actually runs, and the vows that keep you from drowning in trivia.",
  art: "./assets/hero.jpg",
  lessons: [
    {
      id: "0-1",
      title: "How we will learn",
      subtitle: "Active, deep, and slightly uncomfortable — on purpose.",
      minutes: 12,
      goals: ["Know the four moves of every lesson", "Refuse slogan-learning", "Set up your hands"],
      starter: `// This box is a tiny JavaScript world.\n// Type an expression. Log it. Watch it become a value.\n\nconsole.log(2 + 2);\nconsole.log("glory");\nconsole.log(typeof 2);\n`,
      sections: [
        {
          type: "scribe",
          html: `<p>I am your teacher for this road. I will not rush you to React. I will not say “just remember this.” We start at the bottom because that is where experts still live. If a later idea feels like magic, we came back here too late — and we will come back.</p>`,
        },
        {
          type: "prose",
          title: "The four moves",
          html: `<p>Every real lesson in this academy repeats a rhythm:</p>
          <ol>
            <li><strong>Model</strong> — a picture of what the machine is doing.</li>
            <li><strong>Trap</strong> — the popular sentence that is almost true and therefore dangerous.</li>
            <li><strong>Predict</strong> — you say what the code will do <em>before</em> it runs.</li>
            <li><strong>Prove</strong> — you write a small function until tests go quiet.</li>
          </ol>
          <p>Reading without predicting is tourism. Typing without a model is gambling. We do neither.</p>`,
        },
        {
          type: "prose",
          title: "What “expert” means here",
          html: `<p>Expert is not “I have used every method on <code>Array.prototype</code>.” Expert is:</p>
          <ul>
            <li>You can look at an expression and name the <em>value</em> it produces.</li>
            <li>You can draw scope, the prototype chain, and the event loop on paper.</li>
            <li>You can explain <code>this</code> without saying “it depends” and stopping.</li>
            <li>You can split a program into modules and know what is public.</li>
            <li>You can read foreign code and feel the author’s mental model.</li>
          </ul>
          <p>That is the glory. Syntax is just the dirt on the road.</p>`,
        },
        {
          type: "code",
          title: "Your first contact",
          code: `console.log("a value");\nconsole.log(1 + 1);\nconsole.log(typeof "a value");`,
          caption: "Three statements. Each one asks the engine to do a tiny job, then throw a value at the console.",
        },
        {
          type: "quiz",
          title: "Before we walk",
          questions: [
            {
              prompt: "What is the most useful question to ask about a piece of JavaScript?",
              options: [
                "Which framework is this?",
                "What value does this expression produce, and what is its type?",
                "Is this ES6 or old JavaScript?",
                "How do I make it shorter?",
              ],
              answer: 1,
              why: `<p>Frameworks change. Syntax versions are costumes. Length is vanity. The durable skill is: <strong>expression → value → type</strong>. Everything else hangs on that hook.</p>`,
            },
            {
              prompt: "You get a prediction wrong. What happened?",
              options: [
                "You failed the lesson.",
                "The language is random.",
                "You found the exact edge of your model. That is the lesson.",
                "You should memorize the output and move on.",
              ],
              answer: 2,
              why: `<p>A wrong prediction is a gift. It shows the crack in the story you were telling yourself. We repair the story. We do not memorize the output like a phone number.</p>`,
            },
          ],
        },
      ],
    },
    {
      id: "0-2",
      title: "What JavaScript actually is",
      subtitle: "A language, an engine, and a host — three different animals.",
      minutes: 18,
      goals: ["Separate language / engine / host", "Know what ECMAScript is", "See why the same JS runs in a browser and in Node"],
      starter: `// JavaScript the language only knows values, objects, and functions.\n// The host (browser, Node) hands you extra objects.\n\nconsole.log(typeof console);\nconsole.log(typeof console.log);\n`,
      sections: [
        {
          type: "prose",
          title: "Three layers people mash together",
          html: `<p>People say “JavaScript” and mean three different things:</p>
          <ul>
            <li><strong>The language</strong> — officially <em>ECMAScript</em>. Numbers, strings, objects, functions, <code>if</code>, <code>for</code>, modules, promises. This is what we master.</li>
            <li><strong>The engine</strong> — the program that parses and runs that language. V8 (Chrome, Node, Deno), SpiderMonkey (Firefox), JavaScriptCore (Safari).</li>
            <li><strong>The host</strong> — the world around the engine. In a browser the host gives you <code>document</code>, <code>window</code>, <code>fetch</code>. In Node it gives you <code>fs</code>, <code>process</code>, <code>Buffer</code>.</li>
          </ul>
          <p><code>console.log</code> is not part of the language standard in the way <code>+</code> is. It is a host convenience. The language only promises values and the rules for combining them.</p>`,
        },
        {
          type: "engine",
          html: `<p>An engine reads source text, parses it into a tree, turns that tree into bytecode (and later, hot machine code), and walks a <strong>call stack</strong>. You do not need to build V8. You do need the picture: <em>source → parse → run, one stack frame at a time</em>.</p>`,
        },
        {
          type: "prose",
          title: "Why this split will save you",
          html: `<p>When something “doesn’t work in Node,” ask: is this a <em>language</em> feature or a <em>host</em> feature? <code>let</code> is language. <code>document.querySelector</code> is host. <code>import</code> is language. <code>require</code> is a Node host convention (CommonJS). Mixing these up is how people get religious about tools.</p>
          <p>This academy teaches the language first, deeply. Host APIs come later as guests, not as the plot.</p>`,
        },
        {
          type: "trap",
          html: `<p>“JavaScript is a browser language.” It was born there. It is not imprisoned there. The language is a specification. Hosts are rooms it can walk into.</p>`,
        },
        {
          type: "code",
          title: "Language vs host",
          code: `// Language: produces a number value.\nconst sum = 1 + 2;\n\n// Host: an object the environment chose to give you.\nconsole.log(sum);\n\n// Language again: a type string, one of a short list.\nconsole.log(typeof sum);`,
          caption: "If you can point at each line and say language or host, you are already ahead of most tutorials.",
        },
        {
          type: "predict",
          title: "Language or host?",
          prompt: "Which line would still make sense on a desert island that only implements ECMAScript and no console?",
          code: `const n = 4 * 5;\nconsole.log(n);\ndocument.title = "glory";`,
          options: [
            "All three lines are the language.",
            "Only `const n = 4 * 5` is pure language.",
            "Only `document.title` is the language.",
            "None of it is JavaScript.",
          ],
          answer: 1,
          why: `<p><code>const</code>, <code>*</code>, and numbers are the language. <code>console</code> and <code>document</code> are objects the host injected. On a bare engine those two names would throw <code>ReferenceError</code>.</p>`,
        },
      ],
    },
    {
      id: "0-3",
      title: "How a program runs",
      subtitle: "Statements, expressions, and the call stack in one sitting.",
      minutes: 20,
      goals: ["Tell a statement from an expression", "See a program as a sequence of jobs", "Meet the call stack"],
      starter: `function double(n) {\n  return n * 2;\n}\n\nconst result = double(21);\nconsole.log(result);\n`,
      sections: [
        {
          type: "prose",
          title: "Two kinds of code",
          html: `<p>An <strong>expression</strong> is code that produces a value. <code>1 + 2</code> is an expression. <code>"hi"</code> is an expression. <code>double(21)</code> is an expression.</p>
          <p>A <strong>statement</strong> is a complete instruction. <code>const result = double(21);</code> is a statement that contains expressions. <code>if (x) { ... }</code> is a statement.</p>
          <p>You already speak this way in English: “the red cup” is a noun phrase (expression). “Put the red cup down.” is a sentence (statement).</p>`,
        },
        {
          type: "code",
          title: "Expressions hide inside statements",
          code: `const result = double(21);\n//          ^          ^\n//          |          expression: call double\n//          binding statement (const)`,
          caption: "Train your eye to underline expressions. Experts read value-first.",
        },
        {
          type: "prose",
          title: "The stack is a pile of plates",
          html: `<p>When the engine calls a function, it pushes a <strong>frame</strong> on the call stack: “I am in <code>double</code>, <code>n</code> is <code>21</code>.” When the function returns, the frame is popped, and the return value is handed to whoever called it.</p>
          <p>That is the entire drama of synchronous JavaScript. One stack. One thing at a time. Later, when we meet the event loop, this picture becomes the hero — because the loop only starts new work when the stack is empty.</p>`,
        },
        {
          type: "engine",
          html: `<p>Evaluation is inside-out for most operators: the engine must know the value of <code>21</code> before it can call <code>double</code>, and it must know the return value before it can finish the <code>const</code> statement. Read code the way the engine does: finish the inner value, then the outer job.</p>`,
        },
        {
          type: "predict",
          title: "What is the last value?",
          prompt: "What does this program log?",
          code: `function wrap(x) {\n  return "(" + x + ")";\n}\nconsole.log(wrap(1 + 2));`,
          options: [`"(1 + 2)"`, `"(3)"`, `"1 + 2"`, `It throws.`],
          answer: 1,
          why: `<p>Inner expression first: <code>1 + 2</code> becomes the number <code>3</code>. Then <code>wrap(3)</code> runs. String addition turns <code>3</code> into <code>"3"</code>, so the logged value is <code>"(3)"</code>. The characters <code>1 + 2</code> never survive; only the value does.</p>`,
        },
        {
          type: "challenge",
          title: "Name the value",
          html: `<p>Write a function <code>describe(value)</code> that returns a string of the form <code>type:value</code>. For <code>describe(3)</code> return <code>"number:3"</code>. For <code>describe("a")</code> return <code>"string:a"</code>. Use <code>typeof</code> and string addition.</p>`,
          starter: `function describe(value) {\n  // return something like "number:3"\n}\n\nconsole.log(describe(3));\nconsole.log(describe("a"));\n`,
          exports: ["describe"],
          tests: [
            { name: "describe is a function", run: `typeof ctx.describe === "function"` },
            { name: "number 3", run: `ctx.describe(3) === "number:3"` },
            { name: "string a", run: `ctx.describe("a") === "string:a"` },
            { name: "boolean true", run: `ctx.describe(true) === "boolean:true"` },
          ],
        },
      ],
    },
  ],
};
