import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dataFile = path.resolve(process.env.PORTFOLIO_DATA_FILE || path.join(root, "data", "portfolio.json"));
const host = "127.0.0.1";
const port = Number(process.env.PORT || 3001);
const maxBodyBytes = 5 * 1024 * 1024;
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isStoredState(value) {
  return (
    isRecord(value) &&
    isRecord(value.connection) &&
    ["github", "gamertag", "linkedin", "role", "email"].every(
      (key) => typeof value.connection[key] === "string"
    ) &&
    isRecord(value.data) &&
    isRecord(value.data.user) &&
    typeof value.data.user.login === "string" &&
    Array.isArray(value.data.repos) &&
    isRecord(value.data.snapshot) &&
    typeof value.savedAt === "string"
  );
}

function sendJson(response, status, value) {
  response.writeHead(status, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(JSON.stringify(value));
}

async function loadState() {
  try {
    const raw = await readFile(dataFile, "utf8");
    const value = JSON.parse(raw);
    if (!isStoredState(value)) throw new Error("Stored portfolio data has an invalid format.");
    return value;
  } catch (error) {
    if (error && error.code === "ENOENT") return null;
    throw error;
  }
}

async function saveState(value) {
  await mkdir(path.dirname(dataFile), { recursive: true });
  const temporaryFile = `${dataFile}.${process.pid}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporaryFile, JSON.stringify(value, null, 2), { flag: "wx" });
    await rename(temporaryFile, dataFile);
  } catch (error) {
    await rm(temporaryFile, { force: true });
    throw error;
  }
}

async function removeState() {
  await rm(dataFile, { force: true });
}

async function readJsonBody(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBodyBytes) {
      const error = new Error("Request body is too large.");
      error.status = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    const error = new Error("Request body must be valid JSON.");
    error.status = 400;
    throw error;
  }
}

async function handleApi(request, response) {
  if (request.url !== "/api/portfolio") {
    sendJson(response, 404, { error: "Not found." });
    return;
  }

  if (request.method === "GET") {
    sendJson(response, 200, await loadState());
    return;
  }

  if (request.method === "PUT") {
    const value = await readJsonBody(request);
    if (!isStoredState(value)) {
      sendJson(response, 400, { error: "Portfolio data is incomplete or invalid." });
      return;
    }
    await saveState(value);
    sendJson(response, 200, { ok: true });
    return;
  }

  if (request.method === "DELETE") {
    await removeState();
    sendJson(response, 200, { ok: true });
    return;
  }

  response.setHeader("Allow", "GET, PUT, DELETE");
  sendJson(response, 405, { error: "Method not allowed." });
}

async function serveStatic(request, response) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end();
    return;
  }

  const pathname = decodeURIComponent(new URL(request.url, `http://${host}`).pathname);
  const relativePath = pathname === "/" ? "index.html" : pathname.slice(1);
  const distDirectory = path.join(root, "dist");
  const filePath = path.resolve(distDirectory, relativePath);
  if (filePath !== distDirectory && !filePath.startsWith(`${distDirectory}${path.sep}`)) {
    response.writeHead(404);
    response.end();
    return;
  }

  try {
    const fileStat = await stat(filePath);
    if (!fileStat.isFile()) throw new Error("Not a file.");
    response.writeHead(200, {
      "Cache-Control": "no-cache",
      "Content-Length": fileStat.size,
      "Content-Type": mimeTypes[path.extname(filePath).toLowerCase()] ?? "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    });
    if (request.method === "HEAD") response.end();
    else response.end(await readFile(filePath));
  } catch (error) {
    if (error && (error.code === "ENOENT" || error.code === "ENOTDIR")) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }
    throw error;
  }
}

const server = createServer(async (request, response) => {
  try {
    if (request.url?.startsWith("/api/")) await handleApi(request, response);
    else await serveStatic(request, response);
  } catch (error) {
    console.error("Request failed:", error);
    if (!response.headersSent) sendJson(response, error.status ?? 500, { error: error.status ? error.message : "Server error." });
    else response.destroy(error);
  }
});

server.listen(port, host, () => {
  console.log(`Portfolio backend ready at http://${host}:${port}`);
});

server.on("error", (error) => {
  console.error("Could not start the portfolio backend:", error);
  process.exitCode = 1;
});
