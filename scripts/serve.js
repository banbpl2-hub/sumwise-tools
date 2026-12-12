// Local preview server that mimics Vercel cleanUrls. Usage: npm run dev → http://localhost:3000
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
const dist = join(fileURLToPath(new URL('..', import.meta.url)), 'dist');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json' };
const port = process.env.PORT || 3000;
createServer(async (req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const tries = p === '/' ? ['index.html'] : extname(p) ? [p] : [p + '.html'];
  for (const t of tries) {
    try { const body = await readFile(join(dist, t)); res.writeHead(200, { 'content-type': types[extname(t)] || 'application/octet-stream' }); return res.end(body); } catch {}
  }
  res.writeHead(404, { 'content-type': types['.html'] }); res.end(await readFile(join(dist, '404.html')));
}).listen(port, () => console.log(`Preview: http://localhost:${port}`));
