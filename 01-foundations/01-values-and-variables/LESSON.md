# Lesson 01 — Values, Types & Variables

> Goal: after this lesson you'll know exactly what kinds of data JS has,
> how to store them, and — most importantly — the classic traps that trick
> even people with years of experience.

---

## 1. Values & Types

Everything in JavaScript is a **value**, and every value has a **type**.
There are exactly **7 primitive types** + objects:

| Type        | Example                  | Notes |
|-------------|--------------------------|-------|
| `number`    | `42`, `3.14`, `-7`       | ONE number type — no int vs float |
| `string`    | `"hello"`, `'hi'`, `` `hey` `` | text |
| `boolean`   | `true`, `false`          | yes/no |
| `undefined` | `undefined`              | "no value was ever assigned" |
| `null`      | `null`                   | "intentionally empty" |
| `bigint`    | `123n`                   | huge integers (rare) |
| `symbol`    | `Symbol('id')`           | unique keys (advanced, later) |
| `object`    | `{}`, `[]`, functions    | everything else |

Check any value's type with `typeof`:

```js
typeof 42          // "number"
typeof "hello"     // "string"
typeof true        // "boolean"
typeof undefined   // "undefined"
typeof null        // "object"  ← ⚠️ FAMOUS BUG, kept for 30 years!
typeof []          // "object"  ← arrays are objects too
```

🧠 **Memorize this:** `typeof null === "object"` is a historical bug in JS.
It will never be fixed. Interviewers LOVE asking this.

---

## 2. Variables: `let`, `const`, and why `var` is dead

```js
const name = "Zryan";   // cannot be reassigned — USE THIS BY DEFAULT
let score = 0;           // can be reassigned — use when value changes
var old = "avoid me";    // legacy, has weird scoping bugs — never use
```

**The pro rule:** always start with `const`. Only switch to `let` when
JS yells at you because you actually need to reassign. This makes bugs
impossible in whole categories of code.

```js
const pi = 3.14159;
pi = 3;              // ❌ TypeError: Assignment to constant variable

let lives = 3;
lives = lives - 1;   // ✅ fine, lives is now 2
```

⚠️ **Trap:** `const` means the *variable binding* can't change — but if it
holds an object/array, the *contents* still can:

```js
const player = { hp: 100 };
player.hp = 90;      // ✅ allowed! we changed the contents, not the binding
player = {};         // ❌ TypeError — THIS is what const blocks
```

---

## 3. `undefined` vs `null` — the eternal confusion

- `undefined` → JS's way of saying *"nobody ever put a value here"*
- `null` → **you** saying *"I deliberately set this to nothing"*

```js
let a;              // a is undefined (you declared, never assigned)
let b = null;       // b is null (YOU chose emptiness)
```

---

## 4. Numbers — the traps

```js
0.1 + 0.2                 // 0.30000000000000004  😱 (floating point, all languages do this)
0.1 + 0.2 === 0.3         // false!

10 / 0                    // Infinity  (no crash!)
"abc" * 2                 // NaN  ("Not a Number")
typeof NaN                // "number"  🤯 NaN is... a number type
NaN === NaN               // false! NaN equals NOTHING, not even itself
Number.isNaN(NaN)         // true ← the correct way to check for NaN
```

---

## 5. Strings & template literals

```js
const name = "Dana";
const age = 21;

// Old way (string concatenation):
const msg1 = "Hi " + name + ", you are " + age;

// Modern way (template literal — backticks + ${}):
const msg2 = `Hi ${name}, you are ${age}`;   // ← always prefer this
```

Useful string tools you'll use daily:

```js
"hello".length            // 5
"hello".toUpperCase()     // "HELLO"
"  hi  ".trim()           // "hi"
"hello"[0]                // "h"
"hello".includes("ell")   // true
```

---

## 6. Converting between types

```js
Number("42")     // 42
Number("42abc")  // NaN
String(42)       // "42"
Boolean(0)       // false
Boolean("hi")    // true
```

🧠 **The 6 falsy values** (everything else in JS is truthy):
`false`, `0`, `""`, `null`, `undefined`, `NaN`

Surprising truthy values: `"0"` (non-empty string!), `[]`, `{}` — all truthy.

---

## ✅ Now go do the exercises

Open `exercises.js`, fill in your answers, then run:

```
node 01-foundations/01-values-and-variables/exercises.js
```

The built-in checker tells you which ones pass. All green = commit & next lesson!
