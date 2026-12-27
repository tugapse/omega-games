// Builds every game in src/<name>/ into docs/<name>/ (GitHub Pages, from develop), but the exported ones.
// Each game has src/main.ts and index.html; an assets/ folder is copied as is.
// index.html (the list of games) and shots/ go to docs/ too.
// `node scripts/build-games.mjs drift` builds one game.
import { build } from 'esbuild';
import { cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { aliases } from './engine.mjs';

// These games are now example projects of the Omega editor: docs/<name>/ holds the game
// exported from the editor (Build game), with the shared player in docs/player/ (platformer and golf have their own). Their
// src/<name>/ is the older, code-only version, kept for reference and not built.
const EXPORTED = new Set(['bowling', 'drift', 'golf', 'platformer']);
const only = process.argv[2];
mkdirSync('docs', { recursive: true });
cpSync('index.html', 'docs/index.html');
cpSync('shots', 'docs/shots', { recursive: true });
for (const name of readdirSync('src')) {
  if (only && name !== only) continue;
  if (EXPORTED.has(name)) continue;
  const dir = join('src', name);
  if (!existsSync(join(dir, 'src/main.ts'))) continue;
  const out = join('docs', name);
  mkdirSync(out, { recursive: true });
  await build({
    entryPoints: [join(dir, 'src/main.ts')],
    outfile: join(out, 'game.js'),
    bundle: true,
    format: 'esm',
    minify: true,
    keepNames: true,
    target: 'es2020',
    logLevel: 'warning',
    alias: aliases,
  });
  cpSync(join(dir, 'index.html'), join(out, 'index.html'));
  if (existsSync(join(dir, 'assets'))) cpSync(join(dir, 'assets'), join(out, 'assets'), { recursive: true });
  console.log(`built ${out}`);
}
