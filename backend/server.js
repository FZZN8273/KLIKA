// server.js — Backend Node.js untuk menerima & menyimpan jawaban Ksenia ke answers.json
// Jalankan di server terpisah dari GitHub Pages (mis. Render, Railway, VPS, atau lokal saat testing)
const fs = require("fs");
const path = require("path");
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const DATA_FILE = path.resolve(process.env.DATA_FILE || path.join(__dirname, "answers.json"));
const ADMIN_KEY = (process.env.ADMIN_KEY || "").trim();
const ALLOWED_ORIGIN = (process.env.ALLOWED_ORIGIN || "*").trim();

// CORS: izinkan GitHub Pages kamu mengirim POST JSON ke server ini
const corsOptions = {
  origin: (origin, callback) => {
    // Izinkan curl / Postman / akses langsung tanpa Origin header
    if (!origin || ALLOWED_ORIGIN === "*") return callback(null, true);
    const allowedList = ALLOWED_ORIGIN.split(",").map((s) => s.trim()).filter(Boolean);
    if (allowedList.includes(origin)) return callback(null, true);
    return callback(new Error("Origin tidak diizinkan oleh CORS: " + origin));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "x-admin-key"]
};

app.use(cors(corsOptions));
app.use(express.json({ limit: "256kb" }));

// Pastikan answers.json ada & valid
function readStore() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return { updatedAt: null, submissions: [] };
    }
    const raw = fs.readFileSync(DATA_FILE, "utf8").trim();
    if (!raw) return { updatedAt: null, submissions: [] };
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.submissions)) {
      return { updatedAt: null, submissions: [] };
    }
    return parsed;
  } catch (err) {
    console.error("[readStore] Gagal membaca answers.json:", err.message);
    return { updatedAt: null, submissions: [] };
  }
}

// Atomic write: tulis ke file sementara dulu lalu rename supaya file tidak corrupt
function writeStore(store) {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const tmpFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2) + "\n", "utf8");
  fs.renameSync(tmpFile, DATA_FILE);
}

function formatWib(isoDate) {
  try {
    return new Date(isoDate).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" }) + " WIB";
  } catch {
    return isoDate;
  }
}

// Middleware proteksi endpoint baca untuk kamu sendiri
function requireAdmin(req, res, next) {
  if (!ADMIN_KEY) {
    return res.status(403).json({
      ok: false,
      error: "ADMIN_KEY belum diset di environment variable server."
    });
  }
  const provided = (req.get("x-admin-key") || req.query.key || "").toString().trim();
  if (provided !== ADMIN_KEY) {
    return res.status(401).json({ ok: false, error: "Admin key salah atau kosong." });
  }
  return next();
}

// Health check (aman diakses publik, tidak menampilkan isi jawaban)
app.get("/", (req, res) => {
  const store = readStore();
  res.json({
    ok: true,
    service: "ksenia-ny2027-api",
    totalSubmissions: store.submissions.length,
    updatedAt: store.updatedAt
  });
});

app.get("/health", (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// Endpoint utama untuk menerima payload dari message.js
app.post("/api/messages", (req, res) => {
  try {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({ ok: false, error: "Body JSON tidak valid." });
    }

    const sessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : "";
    if (!sessionId || sessionId.length > 120) {
      return res.status(400).json({ ok: false, error: "sessionId wajib diisi." });
    }

    const nowIso = new Date().toISOString();
    const store = readStore();
    const existingIdx = store.submissions.findIndex((s) => s.sessionId === sessionId);
    const prevCount = existingIdx >= 0 ? (store.submissions[existingIdx].submissionCount || 1) : 0;

    const record = {
      sessionId,
      serverReceivedAt: nowIso,
      serverReceivedWib: formatWib(nowIso),
      submissionCount: prevCount + 1,
      updatedAt: typeof body.updatedAt === "string" ? body.updatedAt : nowIso,
      meta: body.meta && typeof body.meta === "object" ? body.meta : null,
      kseniaMessage: typeof body.kseniaMessage === "string" ? body.kseniaMessage : "",
      assets: body.assets && typeof body.assets === "object" ? body.assets : {},
      whatif: body.whatif && typeof body.whatif === "object" ? body.whatif : {},
      university: body.university && typeof body.university === "object" ? body.university : {},
      summaryText: typeof body.summaryText === "string" ? body.summaryText : ""
    };

    if (existingIdx >= 0) {
      store.submissions[existingIdx] = record;
    } else {
      store.submissions.push(record);
    }
    store.updatedAt = nowIso;

    writeStore(store);

    console.log("\n=== JAWABAN BARU MASUK ===");
    console.log(`Waktu   : ${record.serverReceivedWib}`);
    console.log(`Session : ${record.sessionId} (kiriman ke-${record.submissionCount})`);
    if (record.summaryText) {
      console.log(record.summaryText);
    }
    console.log("==========================\n");

    return res.status(200).json({
      ok: true,
      savedAt: nowIso,
      sessionId: record.sessionId
    });
  } catch (err) {
    console.error("[POST /api/messages] Error:", err);
    return res.status(500).json({ ok: false, error: "Gagal menyimpan jawaban." });
  }
});

// Baca semua jawaban (JSON) — wajib pakai ADMIN_KEY
app.get("/api/messages", requireAdmin, (req, res) => {
  const store = readStore();
  res.json({ ok: true, ...store });
});

// Baca jawaban terbaru dalam format teks rapi — wajib pakai ADMIN_KEY
app.get("/api/messages/latest", requireAdmin, (req, res) => {
  const store = readStore();
  if (!store.submissions.length) {
    return res.type("text/plain; charset=utf-8").send("Belum ada jawaban masuk.");
  }
  const latest = store.submissions[store.submissions.length - 1];
  const header = [
    `Diterima: ${latest.serverReceivedWib}`,
    `Session : ${latest.sessionId} (kiriman ke-${latest.submissionCount})`,
    "----------------------------------------",
    ""
  ].join("\n");
  return res.type("text/plain; charset=utf-8").send(header + (latest.summaryText || JSON.stringify(latest, null, 2)));
});

// Handler error JSON rusak / CORS
app.use((err, req, res, next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ ok: false, error: "Format JSON tidak valid." });
  }
  if (err && err.message && err.message.includes("CORS")) {
    return res.status(403).json({ ok: false, error: err.message });
  }
  console.error("[server error]", err);
  return res.status(500).json({ ok: false, error: "Internal server error." });
});

// Pastikan file answers.json ada saat server start
if (!fs.existsSync(DATA_FILE)) {
  writeStore({ updatedAt: null, submissions: [] });
}

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
  console.log(`Data disimpan di: ${DATA_FILE}`);
  if (!ADMIN_KEY) {
    console.warn("PERINGATAN: ADMIN_KEY belum diset. Endpoint GET /api/messages dikunci (403) demi keamanan.");
  }
  if (ALLOWED_ORIGIN === "*") {
    console.warn("CATATAN: ALLOWED_ORIGIN masih '*' (cocok untuk testing; nanti isi URL GitHub Pages kamu).");
  }
});
