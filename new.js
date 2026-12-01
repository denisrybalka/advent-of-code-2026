import { existsSync, mkdirSync, copyFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const day = process.argv[2];
if (!day) {
  console.error('Usage: npm run new <day>');
  process.exit(1);
}

const dir = join(import.meta.dirname, `day_${day}`);
if (existsSync(dir)) {
  console.error(`${dir} already exists`);
  process.exit(1);
}

mkdirSync(dir);
for (const part of ['1', '2']) {
  copyFileSync(join(import.meta.dirname, 'templates', 'part.js'), join(dir, `${part}.js`));
}
writeFileSync(join(dir, 'input.txt'), '');
writeFileSync(join(dir, 'example.txt'), '');
console.log(`Created day_${day}/ with 1.js, 2.js, input.txt, example.txt`);
