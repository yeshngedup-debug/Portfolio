const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = process.argv[2] || path.join(__dirname, 'public');

const MIME = {
  '.html':'text/html','.js':'application/javascript','.mjs':'application/javascript',
  '.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png',
  '.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif',
  '.ico':'image/x-icon','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf',
  '.txt':'text/plain','.docx':'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
};

// Cache-Control policy by file extension
const CACHE_POLICY = {
  '.html': 'no-cache, must-revalidate',
  '.js': 'public, max-age=31536000, immutable',
  '.mjs': 'public, max-age=31536000, immutable',
  '.css': 'public, max-age=31536000, immutable',
  '.json': 'public, max-age=31536000, immutable',
  '.webp': 'public, max-age=31536000, immutable',
  '.png': 'public, max-age=31536000, immutable',
  '.svg': 'public, max-age=31536000, immutable',
  '.jpg': 'public, max-age=31536000, immutable',
  '.jpeg': 'public, max-age=31536000, immutable',
  '.gif': 'public, max-age=31536000, immutable',
  '.ico': 'public, max-age=31536000, immutable',
  '.woff': 'public, max-age=31536000, immutable',
  '.woff2': 'public, max-age=31536000, immutable',
  '.ttf': 'public, max-age=31536000, immutable',
  '.txt': 'public, max-age=31536000, immutable',
};

// Security headers for all responses
const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), camera=(), microphone=()',
  // CSP will be added per-response for HTML to allow inline scripts/styles
};

function getCacheControl(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return CACHE_POLICY[ext] || 'no-cache';
}

function applySecurityHeaders(res, isHtml) {
  Object.entries(SECURITY_HEADERS).forEach(([key, value]) => {
    res.setHeader(key, value);
  });
  if (isHtml) {
    // CSP for HTML - allows inline scripts/styles from this build
    res.setHeader('Content-Security-Policy', [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://formspree.io",
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self' data:",
      "img-src 'self' data:",
      "connect-src 'self' https://formspree.io",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action https://formspree.io"
    ].join('; '));
  }
}

http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname); }
  catch { res.writeHead(400); res.end(); return; }

  // Health check endpoint
  if (urlPath === '/healthz') {
    applySecurityHeaders(res, false);
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' });
    res.end(JSON.stringify({ ok: true, timestamp: new Date().toISOString() }));
    return;
  }

  if (urlPath === '/') urlPath = '/index.html';
  if (urlPath.endsWith('.txt')) {
    const alt = path.join(ROOT, urlPath.slice(0, -4) + '.html');
    if (fs.existsSync(alt)) urlPath = urlPath.slice(0, -4) + '.html';
  }
  let filePath = path.join(ROOT, urlPath);
  if (!filePath.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }

  const isHtml = filePath.endsWith('.html');
  const cacheControl = getCacheControl(filePath);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      applySecurityHeaders(res, false);
      res.writeHead(404, { 'Content-Type': 'text/plain', 'Cache-Control': 'no-cache' });
      res.end('404: ' + urlPath);
      return;
    }
    applySecurityHeaders(res, isHtml);
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': cacheControl,
    });
    res.end(data);
  });
}).listen(3000, '127.0.0.1', () => console.log('Serving ' + ROOT + '\nOpen: http://127.0.0.1:3000/'));
