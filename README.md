# Advent of Code 2026

Node.js (>= 22), no dependencies.

```bash
npm run new 1               # create day_1/ with 1.js, 2.js, input.txt, example.txt
npm run day 1               # run both parts of day 1
npm run day 1 2             # run only part 2
npm run day 1 example       # use example.txt instead of input.txt
npm run day 1 2 watch       # re-run part 2 on every save
node day_1/1.js             # or run a file directly
```

In a solution, `readInput(import.meta.dirname)` returns the input as a string and `readLines(...)` returns it as lines.
`input.txt` is gitignored; `example.txt` is committed.
