# HTML Rickshaw

A bilingual (English and বাংলা) ICT learning game for HSC students in Bangladesh.

- **HTML Rickshaw**: 18 topics, 106 questions
- **C Programming Adventure**: 9 topics, 102 questions, from zero up to the `for`, `while` and `do-while` loops, with a focus on the sum of a series

Every topic is open from the start. Students pick any topic, read its lesson or go straight to the game, can retry a wrong answer at once, and drive to the next stop. After 3 wrong tries on a coding task the solution appears by itself. Coins decorate the rickshaw in the garage, and each module has a race against the bus.

Developer: Abrar Hisham

## Run it

Open `index.html` in a browser, or put all the files on GitHub Pages (Settings, Pages, Branch `main`, folder `/ (root)`).
There is nothing to install or build. Keep all the files together in one folder.

| File | What it holds |
| --- | --- |
| `index.html` | Page, pictures, list of modules |
| `style.css` | Design |
| `app.js` | Screens, questions, rewards, saved progress |
| `lessons-html.js` | All HTML lessons and questions |
| `lessons-c.js` | All C lessons and questions |
| `c-runtime.js` | The C interpreter |

## Edit lessons

Open `lessons-html.js` or `lessons-c.js`. The top of each file explains every field.
Do not change an `id` after students have started, because saved progress uses it.

## Add a module later (for example Database & SQL Adventure)

1. Copy the shape of `lessons-html.js` into `lessons-db.js` and call `registerModule({ id: 'db', kind: 'html', ... })`.
2. Add `<script src="lessons-db.js"></script>` in `index.html`, above `app.js`.

The dashboard, chapters, progress, rewards and teacher page pick it up by themselves. The question types `mcq`, `fill`, `order` and `bug` work for any subject. Running real SQL would need a new question type in `app.js`.

## C code

Student code really runs, in a small C interpreter written for this game, inside a Web Worker with a step limit, an output limit and a time limit. No `eval`.
It supports what the lessons teach, plus `switch`, `break`, `continue` and simple functions. It is not a full compiler: no arrays, pointers, strings, structs or files.

## Saved progress

Progress stays in the browser's localStorage on one device. There is no server, so nothing is shared between phones. The name-and-hour password is a light lock only: anyone who reads the code can work it out.
