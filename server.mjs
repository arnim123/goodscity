import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL(".", import.meta.url)));
const port = Number(process.env.PORT) || 4173;
const host = process.env.HOST || "127.0.0.1";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
  ".ico": "image/x-icon",
  ".md": "text/markdown; charset=utf-8"
};

function safeTarget(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null;
  }

  const normalized = normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  let filePath;
  if (normalized.startsWith(`${sep}images${sep}`) || normalized === `${sep}images`) {
    filePath = join(root, "public", normalized);
  } else if (
    normalized.startsWith(`${sep}assets${sep}`) ||
    normalized.startsWith(`${sep}docs${sep}`) ||
    normalized.startsWith(`${sep}reference${sep}`)
  ) {
    filePath = join(root, normalized);
  } else if (normalized === `${sep}index.html` || normalized === `${sep}README.md`) {
    filePath = join(root, normalized);
  }
  if (!filePath) return null;
  if (filePath !== root && !filePath.startsWith(`${root}${sep}`)) return null;
  return filePath;
}

function sendFile(request, response, filePath, cacheControl) {
  const stats = statSync(filePath);
  response.writeHead(200, {
    "Content-Type": mimeTypes[extname(filePath).toLowerCase()] || "application/octet-stream",
    "Content-Length": stats.size,
    "Cache-Control": cacheControl
  });
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(filePath).pipe(response);
}

const server = http.createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { "Content-Type": "text/plain; charset=utf-8", Allow: "GET, HEAD" });
    response.end("Method Not Allowed");
    return;
  }

  const url = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);
  const pathname = url.pathname;
  const isAssetPath = /^\/(images|assets|docs|reference)(\/|$)/.test(pathname);
  const candidate = safeTarget(pathname);

  if (isAssetPath) {
    if (candidate && existsSync(candidate) && statSync(candidate).isFile()) {
      const cacheControl = pathname.startsWith("/images/") ? "public, max-age=3600" : "no-cache";
      sendFile(request, response, candidate, cacheControl);
      return;
    }
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  if (candidate && existsSync(candidate) && statSync(candidate).isFile()) {
    sendFile(request, response, candidate, "no-cache");
    return;
  }

  const indexPath = join(root, "index.html");
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
  if (request.method === "HEAD") response.end();
  else createReadStream(indexPath).pipe(response);
});

server.listen(port, host, () => {
  console.log(`GoodsCity UI prototype running at http://${host}:${port}`);
});
