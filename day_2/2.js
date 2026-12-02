import { readLines } from "../utils.js";

const lines = readLines(import.meta.dirname);

const getDistancesMap = (colors) => {
  const map = new Map();

  for (let color of colors) {
    const colorIndex = colors.indexOf(color);
    const right = colors.slice(colorIndex + 1);
    const left = colors.slice(0, colorIndex + 1);
    const combined = [...left.reverse(), ...right.reverse()];
    const distancesMap = combined.map((color, index) => [
      color,
      colors.length - index,
    ]);

    map.set(color, distancesMap);
  }

  return map;
};

const getFreqMap = (array) => {
  const freqMap = new Map();
  for (let item of array) {
    freqMap.set(item, (freqMap.get(item) ?? 0) + 1);
  }
  return freqMap;
};

const solve = ([program]) => {
  const colors = ["r", "o", "y", "g", "b", "v"];
  let distance = 0;

  const freqMap = getFreqMap(program);
  const distancesMap = getDistancesMap(colors);

  let curr = colors[0];
  for (let step = 0; step < program.length; step++) {
    for (const [color, dist] of distancesMap.get(curr)) {
      if (freqMap.get(color)) {
        freqMap.set(color, freqMap.get(color) - 1);
        distance += dist;
        curr = color;
        break;
      }
    }
  }

  return distance;
};

const answer = solve(lines);

console.log(answer);
