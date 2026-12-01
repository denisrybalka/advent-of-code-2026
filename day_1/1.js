import { readLines } from "../utils.js";

const lines = readLines(import.meta.dirname);

const fn = (input) => {
  const k = 3;
  const freqMap = new Map();

  for (let one of input) {
    freqMap.set(one, (freqMap.get(one) ?? 0) + 1);
  }

  const sorted = [...freqMap.entries()].sort(
    (entry1, entry2) => entry2[1] - entry1[1],
  );

  const sortedSliced = sorted.slice(0, k);
  const product = sortedSliced.reduce(
    (acc, curr) => (acc *= Number(curr[0])),
    1,
  );

  return product;
};

const answer = fn(lines);

console.log(answer);
