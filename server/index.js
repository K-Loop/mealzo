import fs from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleEnquiryRequest } from './enquiryPlugin.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const port = Number(process.env.PORT) || 4173;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

const server = http.createServer(async (req, res) => {
  const rawUrlPath = (req.url || '/').split('?')[0];
  let urlPath = rawUrlPath;
  try {
    urlPath = decodeURIComponent(rawUrlPath);
  } catch {
    urlPath = rawUrlPath;
  }

  if (urlPath === '/api/enquiries') {
    return handleEnquiryRequest(req, res, rootDir);
  }

  try {
    const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
    let target = path.join(distDir, safePath === '/' ? 'index.html' : safePath);
    let stat;
    try {
      stat = await fs.stat(target);
      if (stat.isDirectory()) {
        target = path.join(target, 'index.html');
        stat = await fs.stat(target);
      }
    } catch {
      target = path.join(distDir, 'index.html');
      stat = await fs.stat(target);
    }

    const ext = path.extname(target).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // Support HTTP Range requests for video streaming/looping
    const range = req.headers.range;
    if (range && stat.size > 0) {
      const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
      const start = parseInt(startStr, 10) || 0;
      const end = endStr ? Math.min(parseInt(endStr, 10), stat.size - 1) : stat.size - 1;
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': contentType,
      });
      createReadStream(target, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stat.size,
      'Accept-Ranges': 'bytes',
    });
    createReadStream(target).pipe(res);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found. Run npm run build first.');
  }
});

server.listen(port, () => {
  console.log(`Mealzo production server running at http://localhost:${port}`);
});
