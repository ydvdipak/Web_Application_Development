import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  GENRES,
  OBJECT_LIBRARY,
  HOOK_STYLES,
  POV_OPTIONS,
  rollRandomObjects,
  generateStoryStarter
} from './shared/generator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, 'public');
const SHARED_DIR = path.join(__dirname, 'shared');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

async function readJsonBody(req, maxBytes = 64 * 1024) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(chunk);
  }
  if (chunks.length === 0) return {};
  const raw = Buffer.concat(chunks).toString('utf8');
  return JSON.parse(raw);
}

function serializeGenres() {
  return GENRES.map(({ id, name, tagline, accent, badge }) => ({
    id,
    name,
    tagline,
    accent,
    badge
  }));
}

async function serveStaticFile(res, baseDir, relPath) {
  const normalized = path.normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const fullPath = path.join(baseDir, normalized);
  if (!fullPath.startsWith(baseDir)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  try {
    const stat = await fs.stat(fullPath);
    if (!stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const data = await fs.readFile(fullPath);
    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': data.length
    });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
}

export function createAppServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const { pathname, searchParams } = url;

    if (req.method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, {
        ok: true,
        genresCount: GENRES.length,
        objectsCount: OBJECT_LIBRARY.length
      });
    }

    if (req.method === 'GET' && pathname === '/api/genres') {
      return sendJson(res, 200, {
        genres: serializeGenres(),
        hookStyles: HOOK_STYLES,
        povOptions: POV_OPTIONS
      });
    }

    if (req.method === 'GET' && pathname === '/api/objects') {
      const categories = [...new Set(OBJECT_LIBRARY.map((o) => o.category))];
      return sendJson(res, 200, {
        objects: OBJECT_LIBRARY,
        categories
      });
    }

    if (req.method === 'GET' && pathname === '/api/roll') {
      const keepFirst = searchParams.get('keep1') || null;
      const keepSecond = searchParams.get('keep2') || null;
      const seedParam = searchParams.get('seed');
      const [object1, object2] = rollRandomObjects({
        keepFirst,
        keepSecond,
        seed: seedParam ? Number(seedParam) : undefined
      });
      return sendJson(res, 200, { object1, object2 });
    }

    if (req.method === 'POST' && pathname === '/api/generate') {
      try {
        const body = await readJsonBody(req);
        const result = generateStoryStarter({
          genreId: body.genreId || 'random',
          object1: body.object1,
          object2: body.object2,
          hookStyle: body.hookStyle || 'auto',
          pov: body.pov || 'auto',
          seed: body.seed
        });
        return sendJson(res, 200, result);
      } catch (err) {
        if (err.message === 'PAYLOAD_TOO_LARGE') {
          return sendJson(res, 413, { error: 'Request payload too large' });
        }
        return sendJson(res, 400, { error: 'Invalid JSON request body' });
      }
    }

    if (req.method === 'GET' && pathname === '/shared/generator.js') {
      return serveStaticFile(res, SHARED_DIR, 'generator.js');
    }

    if (req.method === 'GET') {
      const target = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
      return serveStaticFile(res, PUBLIC_DIR, target);
    }

    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
  });
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || '127.0.0.1';
  const server = createAppServer();
  server.listen(port, host, () => {
    console.log(`Story Starter Generator running at http://${host}:${port}`);
  });
}
