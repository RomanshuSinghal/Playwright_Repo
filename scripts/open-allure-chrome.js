const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { spawn } = require('node:child_process');

const reportDir = path.resolve(__dirname, '..', 'allure-report');
const port = Number(process.env.ALLURE_PORT || 5050);
const host = '127.0.0.1';

const contentTypes = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

if (!fs.existsSync(path.join(reportDir, 'index.html'))) {
  console.error('Allure report not found. Run "npm run allure:generate" first.');
  process.exit(1);
}

const server = http.createServer((req, res) => {
  const requestPath = decodeURIComponent(req.url.split('?')[0]);
  const filePath = path.join(reportDir, requestPath === '/' ? 'index.html' : requestPath);
  const resolvedPath = path.resolve(filePath);

  if (!resolvedPath.startsWith(reportDir)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(resolvedPath, (error, content) => {
    if (error) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentTypes[path.extname(resolvedPath)] || 'application/octet-stream',
    });
    res.end(content);
  });
});

server.listen(port, host, () => {
  const url = `http://${host}:${port}`;
  console.log(`Allure report: ${url}`);
  spawn('open', ['-a', 'Google Chrome', url], { stdio: 'ignore', detached: true }).unref();
});
