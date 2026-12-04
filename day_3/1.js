import { readLines } from "../utils.js";

const lines = readLines(import.meta.dirname);

const generateMap = (input) => {
  const map = new Map();
  for (let row = 0; row < input.length; row++) {
    for (let col = 0; col < input[row].length; col++) {
      const curr = input[row][col];

      if (curr === "#") {
        map.set(row, [...(map.get(row) ?? []), col]);
      }
    }
  }

  return map;
};

const getPairs = (array) => {
  const pairs = [];
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = i + 1; j < array.length; j++) {
      pairs.push([array[i], array[j]]);
    }
  }

  return pairs;
};

const solve = (input) => {
  const map = generateMap(input);
  let totalCount = 0;

  for (let [key, value] of map.entries()) {
    if (value.length > 1) {
      const pairs = getPairs(value);

      for (let [a, b] of pairs) {
        const side = b - a;
        const desired1 = [key + side, a];
        const desired2 = [key + side, b];

        if (map.get(desired1[0])?.includes(desired1[1])) {
          if (map.get(desired2[0])?.includes(desired2[1])) {
            totalCount++;
          }
        }
      }
    }
  }

  return totalCount;
};

const answer = solve(lines);

console.log(answer);
