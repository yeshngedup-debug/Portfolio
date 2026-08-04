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

http.createServer((req,res)=>{
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url,'http://x').pathname); }
  catch { res.writeHead(400); res.end(); return; }
  if(urlPath==='/') urlPath='/index.html';
  if(urlPath.endsWith('.txt')){
    const alt = path.join(ROOT, urlPath.slice(0,-4)+'.html');
    if(fs.existsSync(alt)) urlPath = urlPath.slice(0,-4)+'.html';
  }
  let filePath = path.join(ROOT, urlPath);
  if(!filePath.startsWith(ROOT)){ res.writeHead(403); res.end(); return; }
  fs.readFile(filePath,(err,data)=>{
    if(err){ res.writeHead(404,{'Content-Type':'text/plain'}); res.end('404: '+urlPath); return; }
    res.writeHead(200,{'Content-Type':MIME[path.extname(filePath).toLowerCase()]||'application/octet-stream'});
    res.end(data);
  });
}).listen(8477,'127.0.0.1',()=>console.log('Serving '+ROOT+'\nOpen: http://127.0.0.1:8477/'));
