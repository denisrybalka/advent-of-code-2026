import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Accept `example` / `watch` as plain words too, since `npm run` swallows `--flags`.
const KNOWN = ['example', 'watch'];
const args = process.argv.slice(2).map((a) => (KNOWN.includes(a) ? `--${a}` : a));
const flags = args.filter((a) => a.startsWith('--'));
const [day, part] = args.filter((a) => !a.startsWith('--'));

if (!day) {
  console.error('Usage: npm run day <day> [part] [example] [watch]');
  process.exit(1);
}

const watch = flags.includes('--watch');
const parts = part ? [part] : ['1', '2'];

for (const p of parts) {
  const file = join(import.meta.dirname, `day_${day}`, `${p}.js`);
  if (!existsSync(file)) {
    console.error(`Not found: day_${day}/${p}.js`);
    continue;
  }
  console.log(`--- Day ${day}, part ${p} ---`);
  const nodeArgs = watch ? ['--watch', file] : [file];
  const start = performance.now();
  spawnSync(process.execPath, [...nodeArgs, ...flags.filter((f) => f !== '--watch')], { stdio: 'inherit' });
  if (!watch) console.log(`(${(performance.now() - start).toFixed(0)} ms)\n`);
}
