# Road to Glory

A private JavaScript academy: **rock bottom → expert**.

Not a framework bootcamp. Not “JS in 7 days.” This is the language itself — values, scope, closures, `this`, prototypes, classes, modules, and the event loop — taught the way experts still think about it.

## How we learn

Every lesson repeats four moves:

1. **Model** — a picture of what the machine is doing
2. **Trap** — the popular sentence that is almost true
3. **Predict** — you say what the code does *before* it runs
4. **Prove** — you write a small function until the tests go quiet

Progress lives in your browser (`localStorage`). Wrong predictions are the lesson. Try again.

## The road

| Track | What you own when you leave |
| --- | --- |
| 0 The gate | Language vs engine vs host. Statements vs expressions. |
| I Values | Types, numbers, strings, absence, coercion, the three equalities. |
| II Bindings | `let` / `const` / `var`, scope, hoisting, the TDZ. |
| III Control | Operators that think, branches, loops, errors. |
| IV Functions | First-class values, closures, `this`, arrows, recursion. |
| V Objects & OOP | Identity, prototypes, `new`, classes, privacy, composition. |
| VI Collections | Arrays, map/filter/reduce, iterables, Map/Set, generators. |
| VII Async | Event loop, callbacks, promises, `async`/`await`. |
| VIII Modules | Why files are doors. CommonJS vs ES modules. |
| IX Expert layer | Memory, proxies, symbols, patterns, reading foreign code. |

## Run it

This is a static site. Any local server works (ES modules will not load from a raw `file://` URL).

```bash
python3 -m http.server 8080 --bind 0.0.0.0
```

Then open the page and begin at **the gate**.

## Learn with a teacher

The academy is the textbook and the gym. If you are walking this road with me in chat:

- Do **one lesson** at a time.
- Predict before you run.
- When a challenge fails, paste your code and the failing test. We repair the *model*, not just the line.
- Do not skip Values to chase classes. Later tracks are costumes those early ideas wear.

Welcome to the road.
