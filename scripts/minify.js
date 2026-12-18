// Minify every JS and CSS file in dist/assets after the build (Vercel installs esbuild from devDependencies).
// Each file is minified on its own (no bundling), so module imports and file names stay the same.
// If esbuild is not installed (e.g. offline local builds), this step is skipped and the site still works.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

let esbuild;
try { esbuild = await import('esbuild'); } catch { console.log('Minify: skipped (esbuild not installed)'); process.exit(0); }

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
let before = 0, after = 0, n = 0;
for (const file of walk(new URL('../dist/assets', import.meta.url).pathname)) {
  const ext = extname(file);
  if (ext !== '.js' && ext !== '.css') continue;
  const src = readFileSync(file, 'utf8');
  const out = await esbuild.transform(src, { loader: ext.slice(1), minify: true, format: ext === '.js' ? 'esm' : undefined, target: 'es2020' });
  writeFileSync(file, out.code);
  before += src.length; after += out.code.length; n++;
}
console.log(`Minify: ${n} files, ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB`);
