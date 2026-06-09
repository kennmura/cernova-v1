const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = Number(process.env.PORT || 3000);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg"
};

function send(res, status, body, contentType) {
  res.writeHead(status, {
    "Content-Type": contentType,
    "Cache-Control": "no-store"
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  let pathname = decodeURIComponent(url.pathname);

  if (pathname === "/") pathname = "/index.html";

  let filePath = path.join(root, pathname);
  if (!filePath.startsWith(root)) {
    send(res, 403, "Forbidden", "text/plain; charset=utf-8");
    return;
  }

  fs.readFile(filePath, (err, body) => {
    if (!err) {
      send(res, 200, body, types[path.extname(filePath)] || "application/octet-stream");
      return;
    }

    fs.readFile(path.join(root, "index.html"), (fallbackErr, fallbackBody) => {
      if (fallbackErr) {
        send(res, 500, "Missing index.html", "text/plain; charset=utf-8");
        return;
      }
      send(res, 200, fallbackBody, "text/html; charset=utf-8");
    });
  });
});

server.listen(port, () => {
  console.log(`Cernova frontend running at http://localhost:${port}`);
});
