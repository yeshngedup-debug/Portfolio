// Fidelity oracle: serves the recovered export with its
// /_next/* chunks resolvable (mapped to reference/_next), so
// the page hydrates exactly as it did when the baseline was
// captured. Use it to read computed styles / DOM truth.
//   node scripts/oracle-server.mjs [port] [nextRoot]
// The export's index.html lives in reference/ — it cannot stay
// in public/, or Vercel serves it at "/" and shadows the app route.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const port = Number(process.argv[2] ?? 3100)
// Which recovered build backs /_next/* (default: reference/).
//   node scripts/oracle-server.mjs 3101 public/_oldnext
const nextRoot = process.argv[3] ?? 'reference/_next'
const root = process.cwd()
const MIME = {
  '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css',
  '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.txt': 'text/plain',
}

createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  // The export's own document is no longer under public/, so "/" is
  // served from reference/index.html; everything else still comes
  // from public/ (assets, fonts, _oldnext).
  if (path === '/') path = '@export/index.html'
  const isNext = path.startsWith('/_next/')
  const base = isNext ? join(root, nextRoot) : join(root, 'public')
  const file = path === '@export/index.html'
    ? join(root, 'reference', 'index.html')
    : normalize(join(base, isNext ? path.slice('/_next'.length) : path))
  if (path !== '@export/index.html' && !file.startsWith(base)) return res.writeHead(403).end()
  try {
    const data = await readFile(file)
    res.writeHead(200, { 'Content-Type': MIME[extname(file)] ?? 'application/octet-stream' })
    res.end(data)
  } catch {
    res.writeHead(404).end('404 ' + path)
  }
}).listen(port, '127.0.0.1', () => console.log(`oracle on http://127.0.0.1:${port}`))
