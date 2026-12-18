// TANK client for the editing-application panels (Premiere UXP, Resolve Workflow Integration, Final Cut CLI).
// Dependency free: it needs only fetch. Every call is a Connect unary POST of proto3 JSON
// to <baseUrl>/<package.Service>/<Method>, with the device token from pairing as a bearer token.

export const DEFAULT_BASE_URL = "https://api.tank.chat";

const CAPTURE = "tank.capture.v1.CaptureDeviceService";
const REVIEW = "tank.review.v1.ReviewService";
const ASSETS = "tank.assets.v1.AssetsService";
const MEDIA = "tank.files.v1.MediaService";

export const MARKER_FORMATS = {
  fcpxml: "MARKER_FORMAT_FCPXML",
  premiere: "MARKER_FORMAT_PREMIERE_XML",
  resolve: "MARKER_FORMAT_RESOLVE_EDL",
  csv: "MARKER_FORMAT_CSV",
};

export class TankError extends Error {
  constructor(code, message, status) {
    super(message || code);
    this.name = "TankError";
    this.code = code;
    this.status = status;
  }
}

// A storage keeps the device token and where the device was paired to. localStorage fits it.
export function memoryStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => {
      data[k] = String(v);
    },
    removeItem: (k) => {
      delete data[k];
    },
  };
}

const TOKEN_KEY = "tank.deviceToken";
const DEVICE_KEY = "tank.device";

const sleepFor = (ms) => new Promise((r) => setTimeout(r, ms));

// int64 fields arrive as strings in proto3 JSON.
const num = (v) => (v === undefined || v === null || v === "" ? 0 : Number(v));

export function createClient({
  baseUrl = DEFAULT_BASE_URL,
  fetch: fetchImpl = globalThis.fetch,
  storage = memoryStorage(),
  sleep = sleepFor,
} = {}) {
  if (!fetchImpl) throw new Error("tank-client needs fetch");
  const root = baseUrl.replace(/\/+$/, "");

  function token() {
    return storage.getItem(TOKEN_KEY) || "";
  }
  function device() {
    const raw = storage.getItem(DEVICE_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  async function call(service, method, body = {}, { auth = true } = {}) {
    const headers = { "Content-Type": "application/json", "Connect-Protocol-Version": "1" };
    if (auth) {
      const t = token();
      if (!t) throw new TankError("unauthenticated", "Not signed in: pair this editor with TANK first");
      headers.Authorization = `Bearer ${t}`;
    }
    const res = await fetchImpl(`${root}/${service}/${method}`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });
    const text = await res.text();
    let json = {};
    if (text) {
      try {
        json = JSON.parse(text);
      } catch {
        json = { message: text };
      }
    }
    if (!res.ok) throw new TankError(json.code || `http_${res.status}`, json.message, res.status);
    return json;
  }

  // Pairing: show userCode and verificationUrl (onCode), then poll until a person approves it in TANK.
  async function pair({ editor, name, onCode, signal } = {}) {
    if (editor !== "premiere" && editor !== "resolve" && editor !== "fcp") {
      throw new Error(`unknown editor ${editor}`);
    }
    const start = await call(
      CAPTURE,
      "StartPairing",
      { kind: "DEVICE_KIND_EDITOR", editor, name: name || `${editor} panel` },
      { auth: false },
    );
    if (onCode) onCode({ userCode: start.userCode, verificationUrl: start.verificationUrl, expiresAt: start.expiresAt });
    const interval = Math.max(1, start.pollIntervalSeconds || 5) * 1000;
    for (;;) {
      if (signal?.aborted) throw new TankError("canceled", "Pairing canceled");
      await sleep(interval);
      const poll = await call(
        CAPTURE,
        "PollPairing",
        { pairingId: start.pairingId, pollSecret: start.pollSecret },
        { auth: false },
      );
      const state = poll.state || "PAIRING_STATE_PENDING";
      if (state === "PAIRING_STATE_APPROVED") {
        storage.setItem(TOKEN_KEY, poll.deviceToken);
        storage.setItem(DEVICE_KEY, JSON.stringify(poll.device || {}));
        return poll.device || {};
      }
      if (state === "PAIRING_STATE_DENIED") throw new TankError("permission_denied", "Pairing was denied");
      if (state === "PAIRING_STATE_EXPIRED") throw new TankError("deadline_exceeded", "The pairing code expired");
    }
  }

  function signOut() {
    storage.removeItem(TOKEN_KEY);
    storage.removeItem(DEVICE_KEY);
  }

  async function searchAssets({ query = "", kind = "", tags = [], cursor = "", limit = 50 } = {}) {
    const d = device() || {};
    const filter = { query };
    if (kind) filter.kind = kind;
    if (tags.length) filter.tags = tags;
    const res = await call(ASSETS, "SearchAssets", { workspaceId: d.workspaceId || "", filter, cursor, limit });
    return {
      assets: (res.assets || []).map((a) => ({ ...a, durationMs: num(a.durationMs), size: num(a.size) })),
      nextCursor: res.nextCursor || "",
      total: res.total || 0,
    };
  }

  async function getAsset(assetId) {
    const res = await call(ASSETS, "GetAsset", { assetId });
    return res.asset;
  }

  // The editing proxy's address, for importing into the project.
  async function getProxyUrl(fileId, rendition = "proxy") {
    const res = await call(MEDIA, "GetPlayback", { fileId, rendition });
    return res.url;
  }

  const normalizeComment = (c) => ({
    ...c,
    parentId: c.parentId || "",
    timecodeMs: num(c.timecodeMs),
    endMs: num(c.endMs),
    resolved: !!c.resolved,
  });

  async function listComments(assetId, { stack = false } = {}) {
    const res = await call(REVIEW, "ListComments", { assetId, stack });
    return (res.comments || []).map(normalizeComment);
  }

  async function addComment({ assetId, body, timecodeMs = 0, endMs = 0, parentId = "", strokes } = {}) {
    const req = { assetId, body, timecodeMs: String(Math.max(0, Math.round(timecodeMs))) };
    if (endMs) req.endMs = String(Math.round(endMs));
    if (parentId) req.parentId = parentId;
    if (strokes?.length) req.strokes = strokes;
    const res = await call(REVIEW, "AddComment", req);
    return normalizeComment(res.comment || {});
  }

  function reply(parent, body) {
    return addComment({ assetId: parent.assetId, parentId: parent.id, body, timecodeMs: parent.timecodeMs });
  }

  async function resolveComment(commentId, resolved = true) {
    const res = await call(REVIEW, "UpdateComment", { commentId, resolved, update: ["resolved"] });
    return normalizeComment(res.comment || {});
  }

  async function setApproval(assetId, status) {
    const allowed = ["none", "in_progress", "needs_review", "changes_requested", "approved"];
    if (!allowed.includes(status)) throw new Error(`unknown approval status ${status}`);
    const res = await call(REVIEW, "SetApproval", { assetId, status });
    return res.approval;
  }

  async function exportMarkers(assetId, format, { includeResolved = false, fpsNum = 0, fpsDen = 0, startTimecode = "" } = {}) {
    const f = MARKER_FORMATS[format] || format;
    const res = await call(REVIEW, "ExportMarkers", { assetId, format: f, includeResolved, fpsNum, fpsDen, startTimecode });
    return {
      filename: res.filename,
      mime: res.mime,
      content: base64ToBytes(res.content || ""),
      markerCount: res.markerCount || 0,
    };
  }

  async function importMarkers(assetId, format, content, { skipDuplicates = true } = {}) {
    const f = MARKER_FORMATS[format] || format;
    const bytes = typeof content === "string" ? new TextEncoder().encode(content) : content;
    const res = await call(REVIEW, "ImportMarkers", { assetId, format: f, content: bytesToBase64(bytes), skipDuplicates });
    return { comments: (res.comments || []).map(normalizeComment), skipped: res.skipped || 0 };
  }

  // Upload a render as a new version of sourceAssetId.
  // readPart(start, end) returns the bytes [start, end) of the file, so a panel never holds a whole render in memory.
  async function uploadRender({ sourceAssetId, name, mime = "video/mp4", size, readPart, title, onProgress, batch = 16 }) {
    if (!sourceAssetId) throw new Error("uploadRender needs sourceAssetId");
    if (!(size > 0)) throw new Error("uploadRender needs the file size");
    const source = await getAsset(sourceAssetId);
    const d = device() || {};
    const workspaceId = source?.workspaceId || d.workspaceId || "";
    const channelId = source?.channelId || d.channelId || "";
    const created = await call(MEDIA, "CreateMediaUpload", { workspaceId, channelId, name, mime, size: String(size) });
    const fileId = created.file.id;
    const uploadId = created.uploadId;
    const partSize = num(created.partSize);
    const partCount = created.partCount;
    let sent = 0;
    for (let first = 1; first <= partCount; first += batch) {
      const numbers = [];
      for (let n = first; n < first + batch && n <= partCount; n++) numbers.push(n);
      const signed = await call(MEDIA, "SignMediaParts", { fileId, uploadId, partNumbers: numbers });
      const urls = signed.partUrls || {};
      for (const n of numbers) {
        const start = (n - 1) * partSize;
        const end = Math.min(size, start + partSize);
        const bytes = await readPart(start, end);
        const url = urls[String(n)];
        if (!url) throw new TankError("internal", `no signed address for part ${n}`);
        const put = await fetchImpl(url, { method: "PUT", body: bytes });
        if (!put.ok) throw new TankError(`http_${put.status}`, `part ${n} upload failed`, put.status);
        const etag = (put.headers?.get?.("ETag") || "").replace(/"/g, "");
        await call(MEDIA, "RecordMediaPart", {
          fileId,
          uploadId,
          part: { partNumber: n, etag, size: String(end - start) },
        });
        sent += end - start;
        if (onProgress) onProgress(sent / size);
      }
    }
    await call(MEDIA, "CompleteMediaUpload", { fileId, uploadId });
    const asset = await call(ASSETS, "CreateAsset", {
      fileId,
      channelId,
      title: title || name,
    });
    const newAssetId = asset.asset.id;
    const stack = await call(REVIEW, "AddVersion", { assetId: sourceAssetId, newAssetId });
    return { fileId, assetId: newAssetId, stack: stack.stack };
  }

  return {
    call,
    pair,
    signOut,
    token,
    device,
    isSignedIn: () => !!token(),
    searchAssets,
    getAsset,
    getProxyUrl,
    listComments,
    addComment,
    reply,
    resolveComment,
    setApproval,
    exportMarkers,
    importMarkers,
    uploadRender,
  };
}

// ---- bytes (proto3 JSON carries bytes as base64) ----

export function bytesToBase64(bytes) {
  if (typeof Buffer !== "undefined") return Buffer.from(bytes).toString("base64");
  let s = "";
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s);
}

export function base64ToBytes(b64) {
  if (typeof Buffer !== "undefined") return new Uint8Array(Buffer.from(b64, "base64"));
  const s = atob(b64);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

// ---- timecode ----

// num/den is the exact frame rate; base is the frame count SMPTE labels use; drop marks drop-frame.
export const RATES = {
  "23.976": { num: 24000, den: 1001, base: 24, drop: false },
  24: { num: 24, den: 1, base: 24, drop: false },
  25: { num: 25, den: 1, base: 25, drop: false },
  "29.97": { num: 30000, den: 1001, base: 30, drop: true },
  "29.97ndf": { num: 30000, den: 1001, base: 30, drop: false },
  30: { num: 30, den: 1, base: 30, drop: false },
  50: { num: 50, den: 1, base: 50, drop: false },
  "59.94": { num: 60000, den: 1001, base: 60, drop: true },
  "59.94ndf": { num: 60000, den: 1001, base: 60, drop: false },
  60: { num: 60, den: 1, base: 60, drop: false },
};

export function rate(r) {
  if (r && typeof r === "object") return r;
  const key = String(r);
  if (RATES[key]) return RATES[key];
  const f = Number(r);
  if (Math.abs(f - 23.976) < 0.01) return RATES["23.976"];
  if (Math.abs(f - 29.97) < 0.01) return RATES["29.97"];
  if (Math.abs(f - 59.94) < 0.01) return RATES["59.94"];
  if (RATES[String(Math.round(f))] && Math.abs(f - Math.round(f)) < 0.001) return RATES[String(Math.round(f))];
  throw new Error(`unsupported frame rate ${r}`);
}

// A rate from a num/den pair, such as an asset's 24000/1001.
export function rateFromFraction(n, d, drop = true) {
  const matches = Object.values(RATES).filter((x) => x.num * d === n * x.den);
  const r = matches.find((x) => x.drop === drop) || matches[0];
  if (!r) throw new Error(`unsupported frame rate ${n}/${d}`);
  return r;
}

export function msToFrames(ms, r) {
  const { num: n, den } = rate(r);
  return Math.round((ms * n) / (den * 1000));
}

export function framesToMs(frames, r) {
  const { num: n, den } = rate(r);
  return Math.round((frames * den * 1000) / n);
}

const pad = (v) => String(v).padStart(2, "0");

export function framesToSmpte(frames, r) {
  const { base, drop } = rate(r);
  let f = Math.max(0, Math.round(frames));
  if (drop) {
    const dropped = base / 15; // 2 at 29.97, 4 at 59.94
    const per10 = base * 600 - dropped * 9;
    const perMin = base * 60 - dropped;
    const tens = Math.floor(f / per10);
    const rem = f % per10;
    f += dropped * 9 * tens + (rem > dropped ? dropped * Math.floor((rem - dropped) / perMin) : 0);
  }
  const ff = f % base;
  const totalSeconds = Math.floor(f / base);
  const ss = totalSeconds % 60;
  const mm = Math.floor(totalSeconds / 60) % 60;
  const hh = Math.floor(totalSeconds / 3600);
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}${drop ? ";" : ":"}${pad(ff)}`;
}

export function smpteToFrames(tc, r) {
  const { base, drop } = rate(r);
  const m = /^(\d{1,2})[:;.](\d{2})[:;.](\d{2})[:;.,](\d{2,3})$/.exec(String(tc).trim());
  if (!m) throw new Error(`not a timecode: ${tc}`);
  const [hh, mm, ss, ff] = m.slice(1).map(Number);
  if (mm > 59 || ss > 59 || ff >= base) throw new Error(`timecode out of range: ${tc}`);
  let frames = (hh * 3600 + mm * 60 + ss) * base + ff;
  if (drop) {
    const dropped = base / 15;
    const totalMinutes = hh * 60 + mm;
    frames -= dropped * (totalMinutes - Math.floor(totalMinutes / 10));
  }
  return frames;
}

export const msToSmpte = (ms, r) => framesToSmpte(msToFrames(ms, r), r);
export const smpteToMs = (tc, r) => framesToMs(smpteToFrames(tc, r), r);
