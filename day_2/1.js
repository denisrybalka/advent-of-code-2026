import { readLines } from "../utils.js";

const lines = readLines(import.meta.dirname);

const solve = ([program]) => {
  const colors = ["r", "o", "y", "g", "b", "v"];
  const programStrs = program.split("");
  let distance = 0;
  let curr = 0;

  for (let str of programStrs) {
    if (str === colors[curr]) {
      distance += colors.length;
      continue;
    }
    const after = colors.slice(curr + 1);
    const foundAfter = after.findIndex((val) => str === val);

    if (foundAfter !== -1) {
      curr += foundAfter + 1;
      distance += foundAfter + 1;
      continue;
    }

    const before = colors.slice(0, curr);
    const foundBefore = before.reverse().findIndex((val) => str === val);
    if (foundBefore !== -1) {
      curr = curr - foundBefore - 1;
      distance += colors.length - foundBefore - 1;
      continue;
    }
  }

  return distance;
};

const answer = solve(lines);

console.log(answer);
