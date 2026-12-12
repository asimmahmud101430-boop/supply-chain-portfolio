import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.md':'text/markdown; charset=utf-8'};
const port = Number(process.env.PORTFOLIO_PORT || 4173);
const server = http.createServer((req,res)=>{
  let requested;
  try { requested = decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname); }
  catch { res.writeHead(400); res.end('Invalid request'); return; }
  const parts = requested.split('/').filter(Boolean);
  if (parts.some(x=>x.startsWith('.') || x==='scripts')) { res.writeHead(404); res.end('Not found'); return; }
  let file = path.resolve(root, '.'+requested);
  if (file!==root && !file.startsWith(root+path.sep)) { res.writeHead(403); res.end('Forbidden'); return; }
  if (requested.endsWith('/')) file=path.join(file,'index.html');
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); res.end('Not found'); return; }
  res.writeHead(200,{'Content-Type':types[path.extname(file)] || 'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  fs.createReadStream(file).pipe(res);
});
server.listen(port,'127.0.0.1',()=>console.log(`Portfolio preview: http://127.0.0.1:${port}`));
