import { createServer } from "node:http";
import { appendFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../dist", import.meta.url));
const port = Number.parseInt(process.env.PORT || "5173", 10);
const logPath = fileURLToPath(new URL("../server.log", import.meta.url));

process.on("uncaughtException", (error) => {
  appendFileSync(logPath, `${new Date().toISOString()} uncaught: ${error.stack || error}\n`);
  process.exit(1);
});

process.on("unhandledRejection", (error) => {
  appendFileSync(logPath, `${new Date().toISOString()} rejection: ${error?.stack || error}\n`);
  process.exit(1);
});

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url || "/", `http://${request.headers.host}`);
    const requested = url.pathname === "/" ? "/index.html" : url.pathname;
    const safePath = normalize(requested).replace(/^(\.\.[/\\])+/, "");
    const filePath = join(root, safePath);
    const body = await readFile(filePath);
    response.writeHead(200, { "Content-Type": types[extname(filePath)] || "application/octet-stream" });
    response.end(body);
  } catch {
    const body = await readFile(join(root, "index.html"));
    response.writeHead(200, { "Content-Type": types[".html"] });
    response.end(body);
  }
}).listen(port, "127.0.0.1", () => {
  appendFileSync(logPath, `${new Date().toISOString()} listening http://127.0.0.1:${port}/\n`);
});
