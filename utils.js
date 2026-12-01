import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Reads the day's input. Pass `import.meta.dirname` from the solution file.
// Uses example.txt when run with --example (or AOC_EXAMPLE=1), else input.txt.
export const readInput = (dir) => {
  const useExample = process.argv.includes('--example') || process.env.AOC_EXAMPLE === '1';
  const file = useExample ? 'example.txt' : 'input.txt';
  return readFileSync(join(dir, file), 'utf8').trimEnd();
};

export const readLines = (dir) => readInput(dir).split('\n');
