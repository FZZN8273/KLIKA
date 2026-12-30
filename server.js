const http = require("http");
const fs = require("fs");
const fsp = fs.promises;
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT) || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || "";
const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "messages.json");
const MAX_BODY_BYTES = 128 * 1024;

const defaultOrigins = [
  "https://fzzn8273.github.io",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5500",
  "http://127.0.0.1:5500"
];
const extraOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const ALLOWED_ORIGINS = new Set([...defaultOrigins, ...extraOrigins]);

let writeQueue = Promise.resolve();

function setCorsHeaders(req, res) {
  const origin = req.headers.origin;
  res.setHeader("Vary", "Origin");
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, X-Admin-Key");
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    ...extraHeaders
  });
  res.end(body);
}

function isAuthorized(req, urlObj) {
  if (!ADMIN_KEY) return false;
  const provided = req.headers["x-admin-key"] || urlObj.searchParams.get("key") || "";
  const a = Buffer.from(String(provided), "utf8");
  const b = Buffer.from(String(ADMIN_KEY), "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;
    let failed = false;

    req.on("data", (chunk) => {
      if (failed) return;
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        failed = true;
        req.pause();
        const err = new Error("Payload terlalu besar");
        err.statusCode = 413;
        reject(err);
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      if (failed) return;
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        const parsed = raw ? JSON.parse(raw) : {};
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          const err = new Error("Body harus berupa objek JSON");
          err.statusCode = 400;
          reject(err);
          return;
        }
        resolve(parsed);
      } catch {
        const err = new Error("Format JSON tidak valid");
        err.statusCode = 400;
        reject(err);
      }
    });

    req.on("error", (err) => {
      if (!failed) reject(err);
    });
  });
}

async function loadRecords() {
  try {
    const raw = await fsp.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

function saveRecord(incoming) {
  const task = writeQueue.then(async () => {
    const records = await loadRecords();
    const receivedAtServer = new Date().toISOString();
    const sessionId =
      typeof incoming.sessionId === "string" && incoming.sessionId.trim()
        ? incoming.sessionId.trim().slice(0, 80)
        : crypto.randomUUID();

    const record = {
      sessionId,
      receivedAtServer,
      updatedAtClient: typeof incoming.updatedAt === "string" ? incoming.updatedAt : null,
      meta: incoming.meta && typeof incoming.meta === "object" && !Array.isArray(incoming.meta) ? incoming.meta : null,
      kseniaMessage: typeof incoming.kseniaMessage === "string" ? incoming.kseniaMessage.slice(0, 4000) : "",
      assets: incoming.assets && typeof incoming.assets === "object" ? incoming.assets : {},
      whatif: incoming.whatif && typeof incoming.whatif === "object" ? incoming.whatif : {},
      university: incoming.university && typeof incoming.university === "object" ? incoming.university : {},
      summaryText: typeof incoming.summaryText === "string" ? incoming.summaryText.slice(0, 12000) : ""
    };

    const idx = records.findIndex((item) => item && item.sessionId === sessionId);
    if (idx >= 0) records[idx] = record;
    else records.push(record);

    await fsp.mkdir(DATA_DIR, { recursive: true });
    const tmpFile = `${DATA_FILE}.tmp`;
    await fsp.writeFile(tmpFile, JSON.stringify(records, null, 2), "utf8");
    await fsp.rename(tmpFile, DATA_FILE);

    return record;
  });

  writeQueue = task.catch(() => {});
  return task;
}

const server = http.createServer(async (req, res) => {
  setCorsHeaders(req, res);
  const urlObj = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const { pathname } = urlObj;

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  try {
    if (req.method === "GET" && pathname === "/health") {
      const records = await loadRecords();
      sendJson(res, 200, { ok: true, total: records.length });
      return;
    }

    if (req.method === "POST" && pathname === "/api/messages") {
      const payload = await readJsonBody(req);
      const saved = await saveRecord(payload);
      sendJson(res, 200, {
        ok: true,
        sessionId: saved.sessionId,
        savedAt: saved.receivedAtServer
      });
      return;
    }

    if (req.method === "GET" && pathname === "/api/messages") {
      if (!isAuthorized(req, urlObj)) {
        sendJson(res, 401, { ok: false, error: "Unauthorized" });
        return;
      }
      const records = await loadRecords();
      sendJson(res, 200, { ok: true, total: records.length, data: records });
      return;
    }

    if (req.method === "GET" && pathname === "/api/export") {
      if (!isAuthorized(req, urlObj)) {
        sendJson(res, 401, { ok: false, error: "Unauthorized" });
        return;
      }
      const records = await loadRecords();
      sendJson(res, 200, records, {
        "Content-Disposition": 'attachment; filename="messages.json"'
      });
      return;
    }

    sendJson(res, 404, { ok: false, error: "Not found" });
  } catch (err) {
    const status = err.statusCode || 500;
    sendJson(res, status, { ok: false, error: status === 500 ? "Server error" : err.message });
    if (status === 413) res.on("finish", () => req.destroy());
  }
});

server.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
  if (!ADMIN_KEY) {
    console.warn("PERINGATAN: ADMIN_KEY belum diset. Endpoint /api/messages (GET) dan /api/export terkunci.");
  }
});
