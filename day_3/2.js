import { readLines } from "../utils.js";

const lines = readLines(import.meta.dirname);

const solve = (input) => {
  const set = new Set();
  const trees = [];

  for (let i = 0; i < input.length; i++) {
    const row = input[i];
    for (let j = 0; j < row.length; j++) {
      const symbol = row[j];

      if (symbol === "#") {
        set.add(`${i},${j}`);
        trees.push([i, j]);
      }
    }
  }
  let totalCount = 0;

  for (const [ty1, tx1] of trees) {
    for (const [ty2, tx2] of trees) {
      if (ty1 === ty2 && tx1 === tx2) continue;

      const dy = ty2 - ty1;
      const dx = tx2 - tx1;

      const desired1 = `${ty1 - dx},${tx1 + dy}`;
      const desired2 = `${ty2 - dx},${tx2 + dy}`;

      if (set.has(desired1) && set.has(desired2)) {
        totalCount++;
      }
    }
  }

  return totalCount / 4;
};

const answer = solve(lines);

console.log(answer);
