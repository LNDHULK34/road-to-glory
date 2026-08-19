export const collections = {
  id: "collections",
  roman: "VI",
  title: "Collections",
  blurb: "Arrays as objects, mutation, map/filter/reduce, iterables, Map/Set, and generators.",
  art: "",
  lessons: [
    {
      id: "6-1",
      title: "Arrays are objects",
      subtitle: "A list is a special object whose keys are indices and whose length updates.",
      minutes: 16,
      goals: ["See arrays as objects", "Use length honestly", "Prefer methods over clever index math"],
      starter: `const road = ["gate", "forest"];\nconsole.log(typeof road);\nconsole.log(Array.isArray(road));\nroad[2] = "peak";\nconsole.log(road.length);\n`,
      sections: [
        {
          type: "prose",
          title: "The disguise",
          html: `<p><code>typeof []</code> is <code>"object"</code>. An array is an object with extra rules: a magic <code>length</code>, special methods on <code>Array.prototype</code>, and the convention that keys <code>0, 1, 2, ...</code> are the elements.</p>
          <p>Always detect arrays with <code>Array.isArray</code>, never with <code>typeof</code>.</p>`,
        },
        {
          type: "predict",
          prompt: "What is length?",
          code: `const a = [];\na[3] = "x";\nconsole.log(a.length);`,
          options: [`1`, `3`, `4`, `0`],
          answer: 2,
          why: `<p>Setting index 3 forces <code>length</code> to <code>4</code>. Indices 0, 1, 2 are empty slots (not even <code>undefined</code> own properties). Holes are a dark corner; prefer <code>push</code>.</p>`,
        },
        {
          type: "challenge",
          title: "last",
          html: `<p>Write <code>last(arr)</code> that returns the last element, or <code>undefined</code> if the array is empty. Do not mutate.</p>`,
          starter: `function last(arr) {\n  // last element\n}\n`,
          exports: ["last"],
          tests: [
            { name: "has items", run: `ctx.last([1, 2, 9]) === 9` },
            { name: "empty", run: `ctx.last([]) === undefined` },
          ],
        },
      ],
    },
    {
      id: "6-2",
      title: "Mutation versus copies",
      subtitle: "Some methods rewrite the array. Some return a new world. Know which is which.",
      minutes: 18,
      goals: ["Name mutating methods", "Prefer non-mutating when sharing", "Copy with slice or spread"],
      starter: `const a = [1, 2, 3];\nconst b = a;\na.push(4);\nconsole.log(b);\nconst c = [...a, 5];\nconsole.log(a, c);\n`,
      sections: [
        {
          type: "prose",
          title: "The two families",
          html: `<p><strong>Mutating</strong> (rewrite the same array): <code>push</code>, <code>pop</code>, <code>shift</code>, <code>unshift</code>, <code>splice</code>, <code>sort</code>, <code>reverse</code>, <code>fill</code>.</p>
          <p><strong>Non-mutating</strong> (return a new array): <code>map</code>, <code>filter</code>, <code>slice</code>, <code>concat</code>, <code>toSorted</code>, <code>toReversed</code>, spread <code>[...a]</code>.</p>
          <p>If two names point at one array, a <code>sort</code> in a helper will silently reorder someone else’s data. That bug is a rite of passage. Copy first when you do not own the array.</p>`,
        },
        {
          type: "predict",
          prompt: "What is a after sort?",
          code: `const a = [3, 1, 2];\nconst b = a.sort();\nconsole.log(a === b, a.join(""));`,
          options: [`false / "312"`, `true / "123"`, `true / "312"`, `false / "123"`],
          answer: 1,
          why: `<p><code>sort</code> mutates and returns the same array. <code>a === b</code> is true. The contents are now <code>1,2,3</code>.</p>`,
        },
        {
          type: "challenge",
          title: "sortedCopy",
          html: `<p>Write <code>sortedCopy(arr)</code> that returns a new array with the numbers sorted ascending, without mutating <code>arr</code>.</p>`,
          starter: `function sortedCopy(arr) {\n  // do not touch arr\n}\n`,
          exports: ["sortedCopy"],
          tests: [
            {
              name: "sorts",
              run: `JSON.stringify(ctx.sortedCopy([3, 1, 2])) === "[1,2,3]"`,
            },
            {
              name: "no mutate",
              run: `(function () { const a = [3, 1]; ctx.sortedCopy(a); return a[0] === 3; })()`,
            },
          ],
        },
      ],
    },
    {
      id: "6-3",
      title: "map, filter, reduce",
      subtitle: "The holy trinity. One idea: walk a list, build a value.",
      minutes: 26,
      goals: ["map transforms", "filter keeps", "reduce is the universal machine"],
      starter: `const nums = [1, 2, 3, 4];\nconsole.log(nums.map((n) => n * 2));\nconsole.log(nums.filter((n) => n % 2 === 0));\nconsole.log(nums.reduce((acc, n) => acc + n, 0));\n`,
      sections: [
        {
          type: "prose",
          title: "Three sentences",
          html: `<ul>
            <li><code>map(fn)</code> — new array, same length, each item replaced by <code>fn(item, i)</code>.</li>
            <li><code>filter(pred)</code> — new array, only items for which <code>pred</code> is truthy.</li>
            <li><code>reduce(fn, init)</code> — feed an accumulator through the list, return whatever the accumulator becomes.</li>
          </ul>
          <p>Reduce can implement the other two. That does not mean you should. Use the method whose name tells the story.</p>`,
        },
        {
          type: "code",
          title: "reduce as a folding fist",
          code: `// sum\n[1, 2, 3].reduce((acc, n) => acc + n, 0);\n\n// to object\n[["a", 1], ["b", 2]].reduce((acc, [k, v]) => {\n  acc[k] = v;\n  return acc;\n}, {});`,
        },
        {
          type: "trap",
          html: `<p>“Never use for loops, always chain.” A four-step chain that allocates three throwaway arrays is worse than one honest loop. Readability first. Then measure. Chains of <code>map.filter.map</code> on ten items are fine. On ten million, think.</p>`,
        },
        {
          type: "predict",
          prompt: "What is the result?",
          code: `console.log([1, 2, 3].map((n) => n * n).filter((n) => n > 5));`,
          options: [`[9]`, `[1, 4, 9]`, `[3]`, `[9, 4]`],
          answer: 0,
          why: `<p>Squares: <code>[1,4,9]</code>. Keep those &gt; 5: <code>[9]</code>.</p>`,
        },
        {
          type: "challenge",
          title: "wordCount",
          html: `<p>Write <code>wordCount(words)</code> that takes an array of strings and returns an object mapping each word to how many times it appears. Use <code>reduce</code>.</p>`,
          starter: `function wordCount(words) {\n  // reduce to an object\n}\n`,
          exports: ["wordCount"],
          tests: [
            {
              name: "counts",
              run: `JSON.stringify(ctx.wordCount(["a", "b", "a"])) === '{"a":2,"b":1}'`,
            },
            { name: "empty", run: `JSON.stringify(ctx.wordCount([])) === "{}"` },
          ],
        },
      ],
    },
    {
      id: "6-4",
      title: "Iterables and for...of",
      subtitle: "An iterable is anything that knows how to hand you its values one at a time.",
      minutes: 20,
      goals: ["Know Symbol.iterator", "See why objects are not iterable by default", "Spread uses the same protocol"],
      starter: `const road = ["gate", "peak"];\nfor (const step of road) console.log(step);\nconsole.log([...road, "home"]);\n`,
      sections: [
        {
          type: "prose",
          title: "A protocol, not a type",
          html: `<p>An object is iterable if it has a method at <code>Symbol.iterator</code> that returns an iterator. An iterator is an object with <code>next()</code> returning <code>{ value, done }</code>.</p>
          <p><code>for...of</code>, spread <code>...</code>, and <code>Array.from</code> all speak this protocol. Arrays, strings, maps, sets, and the <code>arguments</code> object (in a way) do. Plain objects do not — they have keys, not a default walk order the language wants to bless.</p>`,
        },
        {
          type: "code",
          title: "A handmade iterable",
          code: `const countdown = {\n  from: 3,\n  [Symbol.iterator]() {\n    let n = this.from;\n    return {\n      next() {\n        if (n < 1) return { done: true };\n        return { value: n--, done: false };\n      },\n    };\n  },\n};\nconsole.log([...countdown]); // [3, 2, 1]`,
        },
        {
          type: "challenge",
          title: "range",
          html: `<p>Write <code>range(from, to)</code> that returns an array of integers from <code>from</code> inclusive to <code>to</code> exclusive. <code>range(2, 5)</code> → <code>[2,3,4]</code>.</p>`,
          starter: `function range(from, to) {\n  // [from, from+1, ..., to-1]\n}\n`,
          exports: ["range"],
          tests: [
            { name: "2 to 5", run: `JSON.stringify(ctx.range(2, 5)) === "[2,3,4]"` },
            { name: "empty", run: `JSON.stringify(ctx.range(1, 1)) === "[]"` },
          ],
        },
      ],
    },
    {
      id: "6-5",
      title: "Map, Set, WeakMap",
      subtitle: "When an object is the wrong dictionary, and when uniqueness is the point.",
      minutes: 20,
      goals: ["Use Map for arbitrary keys", "Use Set for uniqueness", "Know why WeakMap exists"],
      starter: `const seen = new Set();\nseen.add("a");\nseen.add("a");\nconsole.log(seen.size);\n\nconst ages = new Map();\nages.set({ name: "Ada" }, 36);\nconsole.log(ages.size);\n`,
      sections: [
        {
          type: "prose",
          title: "Object is a bad map",
          html: `<p>Plain objects coerce keys to strings (or symbols). <code>obj[1]</code> and <code>obj["1"]</code> are the same slot. You also inherit <code>toString</code> and friends unless you use <code>Object.create(null)</code>.</p>
          <p><code>Map</code> keeps key identity. A key can be an object, a function, <code>NaN</code>. <code>.get</code>, <code>.set</code>, <code>.has</code>, <code>.delete</code>, <code>.size</code>.</p>
          <p><code>Set</code> stores unique values using SameValueZero (the comparison you wrote in track I).</p>`,
        },
        {
          type: "prose",
          title: "Weak cousins",
          html: `<p><code>WeakMap</code> and <code>WeakSet</code> hold keys weakly: if nothing else points at the key object, garbage collection may take it, and the entry vanishes. Use them to hang private data on objects you do not own, without pinning those objects in memory forever. Keys must be objects (or symbols, for WeakMap in modern engines). They are not iterable.</p>`,
        },
        {
          type: "challenge",
          title: "unique",
          html: `<p>Write <code>unique(arr)</code> that returns a new array of unique values, first-seen order. Use a <code>Set</code>.</p>`,
          starter: `function unique(arr) {\n  // Set + spread or Array.from\n}\n`,
          exports: ["unique"],
          tests: [
            { name: "drops dups", run: `JSON.stringify(ctx.unique([1, 1, 2, 3, 2])) === "[1,2,3]"` },
            { name: "keeps order", run: `JSON.stringify(ctx.unique(["b", "a", "b"])) === '["b","a"]'` },
          ],
        },
      ],
    },
    {
      id: "6-6",
      title: "Generators",
      subtitle: "A function you can pause. The iterator protocol, built in.",
      minutes: 20,
      goals: ["Write function*", "Yield values", "See generators as lazy sequences"],
      starter: `function* road() {\n  yield "gate";\n  yield "forest";\n  yield "peak";\n}\nfor (const step of road()) console.log(step);\n`,
      sections: [
        {
          type: "prose",
          title: "yield hands a value and waits",
          html: `<p>A generator function (<code>function*</code>) returns a generator object. Each <code>yield</code> produces a value and pauses. <code>next()</code> resumes. When the function returns, the iterator is <code>done</code>.</p>
          <p>Generators are iterable, so <code>for...of</code> and spread work. They are how you write infinite or huge sequences without allocating the whole list: compute the next value only when asked.</p>`,
        },
        {
          type: "code",
          title: "A lazy range",
          code: `function* range(from, to) {\n  for (let i = from; i < to; i++) yield i;\n}\nconsole.log([...range(2, 5)]);`,
        },
        {
          type: "challenge",
          title: "take",
          html: `<p>Write <code>function* take(n, iterable)</code> that yields at most the first <code>n</code> values of <code>iterable</code>.</p>`,
          starter: `function* take(n, iterable) {\n  // yield at most n values\n}\n`,
          exports: ["take"],
          tests: [
            {
              name: "takes 2",
              run: `JSON.stringify([...ctx.take(2, [1, 2, 3, 4])]) === "[1,2]"`,
            },
            {
              name: "short input",
              run: `JSON.stringify([...ctx.take(5, [9])]) === "[9]"`,
            },
          ],
        },
      ],
    },
  ],
};
