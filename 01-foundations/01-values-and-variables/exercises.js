/*
  Lesson 01 — EXERCISES
  ----------------------
  Fill in your answers where you see `REPLACE_ME` or TODO comments.
  Then run:  node 01-foundations/01-values-and-variables/exercises.js
  The checker at the bottom will grade you. DON'T edit the checker. 😉
*/

const REPLACE_ME = "REPLACE_ME"; // sentinel — replace usages of it below

// ─────────────────────────────────────────────────────────────
// Exercise 1 — typeof detective
// Without running the code first, predict what typeof returns.
// Write your answer as a STRING, e.g. "number"
// ─────────────────────────────────────────────────────────────
const q1a = REPLACE_ME; // typeof 99.5        → ?
const q1b = REPLACE_ME; // typeof "false"     → ?
const q1c = REPLACE_ME; // typeof null        → ?  (careful — the famous trap!)
const q1d = REPLACE_ME; // typeof undefined   → ?
const q1e = REPLACE_ME; // typeof NaN         → ?

// ─────────────────────────────────────────────────────────────
// Exercise 2 — const vs let
// Declare a constant `birthYear` with any year, and a variable
// `currentScore` starting at 0, then increase currentScore by 10.
// Use the RIGHT keyword for each.
// ─────────────────────────────────────────────────────────────
// TODO: your code here (declare birthYear and currentScore)



// ─────────────────────────────────────────────────────────────
// Exercise 3 — template literals
// Build the string:  "Player Dana has 250 points"
// using the two variables below and a TEMPLATE LITERAL (backticks).
// No + concatenation allowed!
// ─────────────────────────────────────────────────────────────
const playerName = "Dana";
const points = 250;
const announcement = REPLACE_ME; // TODO: use `...${...}...`

// ─────────────────────────────────────────────────────────────
// Exercise 4 — truthy or falsy?
// Answer true if the value is truthy, false if falsy.
// ─────────────────────────────────────────────────────────────
const q4a = REPLACE_ME; // is ""     truthy?  (true/false)
const q4b = REPLACE_ME; // is "0"    truthy?
const q4c = REPLACE_ME; // is 0      truthy?
const q4d = REPLACE_ME; // is []     truthy?
const q4e = REPLACE_ME; // is null   truthy?

// ─────────────────────────────────────────────────────────────
// Exercise 5 — number traps
// ─────────────────────────────────────────────────────────────
const q5a = REPLACE_ME; // What does 0.1 + 0.2 === 0.3 evaluate to? (true/false)
const q5b = REPLACE_ME; // What does NaN === NaN evaluate to? (true/false)
const q5c = REPLACE_ME; // Convert the STRING "123" into the NUMBER 123 (write the code, not the answer)

// ─────────────────────────────────────────────────────────────
// Exercise 6 — string skills
// Take messyEmail and produce a cleaned version:
// trimmed of spaces AND fully lowercase.
// Expected result: "dana@example.com"
// ─────────────────────────────────────────────────────────────
const messyEmail = "   DANA@Example.COM  ";
const cleanEmail = REPLACE_ME; // TODO: chain string methods

/* ═════════════════════════════════════════════════════════════
   CHECKER — do not edit below this line
   ═════════════════════════════════════════════════════════════ */
let pass = 0, fail = 0;
function check(label, actual, expected) {
  const ok = actual === expected;
  ok ? pass++ : fail++;
  console.log(`${ok ? "✅" : "❌"} ${label}${ok ? "" : `  (got: ${JSON.stringify(actual)})`}`);
}

console.log("\n📝 Lesson 01 — Results\n─────────────────────────");
check("1a typeof 99.5", q1a, typeof 99.5);
check("1b typeof 'false'", q1b, typeof "false");
check("1c typeof null", q1c, typeof null);
check("1d typeof undefined", q1d, typeof undefined);
check("1e typeof NaN", q1e, typeof NaN);

try {
  check("2  birthYear is a const number", typeof birthYear, "number");
  check("2  currentScore ended at 10", currentScore, 10);
} catch (e) {
  fail += 2;
  console.log("❌ 2  birthYear / currentScore not declared yet");
}

check("3  announcement", announcement, `Player ${playerName} has ${points} points`);

check("4a '' truthy?", q4a, Boolean(""));
check("4b '0' truthy?", q4b, Boolean("0"));
check("4c 0 truthy?", q4c, Boolean(0));
check("4d [] truthy?", q4d, Boolean([]));
check("4e null truthy?", q4e, Boolean(null));

check("5a 0.1+0.2 === 0.3", q5a, 0.1 + 0.2 === 0.3);
check("5b NaN === NaN", q5b, NaN === NaN);
check("5c '123' → 123", q5c, 123);

check("6  cleanEmail", cleanEmail, "dana@example.com");

console.log(`─────────────────────────\n${pass} passed, ${fail} failed ${fail === 0 ? "🏆 LESSON COMPLETE — commit it!" : "— keep going, re-read LESSON.md if stuck"}\n`);
