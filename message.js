// message.js — khusus logika jawaban, pesan akhir, jam, info perangkat, dan kirim JSON ke server Node.js
const SERVER_API_URL = ""; // isi mis. "https://server-kamu.com/api/messages" setelah server Node.js online
const STORAGE_KEY = "ksenia_ny2027_answers_v4";

function createSessionId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return `s-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
}

function detectDeviceLabel() {
  const ua = navigator.userAgent || "";
  if (/iPhone/i.test(ua)) return "iPhone";
  if (/iPad/i.test(ua)) return "iPad";
  if (/Android/i.test(ua)) return "Android";
  if (/Windows/i.test(ua)) return "Windows";
  if (/Mac OS X|Macintosh/i.test(ua)) return "Mac";
  if (/Linux/i.test(ua)) return "Linux";
  return "Unknown device";
}

function getClientMeta() {
  const now = new Date();
  let tz = "unknown";
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown";
  } catch {}
  return {
    timestampUtc: now.toISOString(),
    localTime: now.toLocaleString("ru-RU"),
    timezone: tz,
    deviceLabel: detectDeviceLabel(),
    screen: `${window.screen.width}x${window.screen.height}`,
    language: navigator.language || "unknown",
    userAgent: navigator.userAgent || ""
  };
}

function createEmptyState() {
  return {
    sessionId: createSessionId(),
    updatedAt: null,
    meta: null,
    kseniaMessage: "",
    assets: {},
    whatif: {},
    university: {}
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw);
    return {
      sessionId: typeof parsed.sessionId === "string" && parsed.sessionId ? parsed.sessionId : createSessionId(),
      updatedAt: parsed.updatedAt || null,
      meta: parsed.meta || null,
      kseniaMessage: typeof parsed.kseniaMessage === "string" ? parsed.kseniaMessage : "",
      assets: parsed.assets || {},
      whatif: parsed.whatif || {},
      university: parsed.university || {}
    };
  } catch {
    return createEmptyState();
  }
}

let answersState = loadState();

function persistState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answersState));
  } catch {}
}

function touchMeta() {
  const meta = getClientMeta();
  answersState.updatedAt = meta.timestampUtc;
  answersState.meta = meta;
}

function saveAnswer(section, id, question, choice, customText = "", reply = "") {
  if (!answersState[section]) answersState[section] = {};
  const cleanChoice = (choice || "").trim() || null;
  const cleanCustom = (customText || "").trim() || null;
  if (!cleanChoice && !cleanCustom) {
    delete answersState[section][id];
  } else {
    answersState[section][id] = {
      question,
      choice: cleanChoice,
      customText: cleanCustom,
      reply: reply || null,
      answeredAt: new Date().toISOString()
    };
  }
  touchMeta();
  persistState();
}

function skipAnswer(section, id, question) {
  saveAnswer(section, id, question, "Пропущено", "", "Без проблем, когда будет время)");
}

function saveKseniaMessage(text) {
  answersState.kseniaMessage = typeof text === "string" ? text : "";
  touchMeta();
  persistState();
}

function resetAllAnswers() {
  answersState = createEmptyState();
  persistState();
}

function buildSummaryText() {
  const sections = [
    { key: "assets", heading: "По фото и видео 2026:" },
    { key: "whatif", heading: "Что если и воспоминания:" },
    { key: "university", heading: "Питер и учёба:" }
  ];

  const lines = ["Ответы Ксюши — 2027", ""];
  let total = 0;

  sections.forEach(({ key, heading }) => {
    const entries = Object.values(answersState[key] || {});
    if (!entries.length) return;
    lines.push(heading);
    entries.forEach((item) => {
      total += 1;
      const ans = [item.choice, item.customText].filter(Boolean).join(" — ");
      lines.push(`• ${item.question}`);
      lines.push(`  → ${ans || "—"}`);
    });
    lines.push("");
  });

  const finalNote = (answersState.kseniaMessage || "").trim();
  if (finalNote) {
    total += 1;
    lines.push("Сообщение от Ксюши:");
    lines.push(finalNote);
    lines.push("");
  }

  if (!total) {
    lines.push("Пока без ответов — просто «Have a great day!»)");
  }

  const meta = answersState.meta || getClientMeta();
  lines.push("");
  lines.push(`[${meta.localTime} · ${meta.timezone} · ${meta.deviceLabel}]`);
  return lines.join("\n").trim();
}

async function sendAnswersToServer() {
  const endpoint = typeof SERVER_API_URL === "string" ? SERVER_API_URL.trim() : "";
  if (!endpoint) {
    return { ok: false, error: "Server URL belum diatur" };
  }
  touchMeta();
  persistState();

  const payload = {
    ...answersState,
    summaryText: buildSummaryText()
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) {
      const reason = data.error || `HTTP ${res.status}`;
      console.warn("[sendAnswersToServer] Gagal:", reason);
      return { ok: false, error: reason };
    }
    return { ok: true, savedAt: data.savedAt || null };
  } catch (err) {
    const reason = err.name === "AbortError" ? "Timeout" : (err.message || "Network error");
    console.warn("[sendAnswersToServer] Error:", reason);
    return { ok: false, error: reason };
  } finally {
    clearTimeout(timeout);
  }
}

async function copySummary() {
  const text = buildSummaryText();
  try {
    await navigator.clipboard.writeText(text);
    return { ok: true, text };
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    ta.remove();
    return { ok, text };
  }
}

function downloadAnswersJSON() {
  touchMeta();
  persistState();
  const blob = new Blob([JSON.stringify(answersState, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ksenia-2027.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
