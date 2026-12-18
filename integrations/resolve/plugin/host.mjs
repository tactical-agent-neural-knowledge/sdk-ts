// The thin adapter over DaVinci Resolve's scripting API (the object WorkflowIntegration.GetResolve() returns)
// that shared/panel.js drives. It runs in the plugin's Electron main process.
import { framesToSmpte, rate as toRate, smpteToFrames } from "./shared/tank-client.js";

export function timelineRate(timeline) {
  const fps = String(timeline.GetSetting("timelineFrameRate") || "24").replace(/\s*DF$/i, "");
  const drop = String(timeline.GetSetting("timelineDropFrameTimecode")) === "1";
  const r = toRate(fps);
  if (r.den === 1001 && r.base % 30 === 0 && !drop) return toRate(`${fps}ndf`);
  return r;
}

export function createResolveHost({ resolve, fs, path, os, fetch: fetchImpl = globalThis.fetch, sleep }) {
  const wait = sleep || ((ms) => new Promise((r) => setTimeout(r, ms)));
  const project = () => resolve.GetProjectManager().GetCurrentProject();
  const current = () => {
    const p = project();
    const t = p?.GetCurrentTimeline();
    if (!t) throw new Error("Open a timeline first");
    return { p, t, r: timelineRate(t) };
  };

  return {
    async activeTimeline() {
      const t = project()?.GetCurrentTimeline();
      if (!t) return null;
      return { id: t.GetUniqueId(), name: t.GetName(), rate: timelineRate(t) };
    },

    // Resolve keys markers by frame offset from the timeline's start.
    async getMarkers() {
      const { t } = current();
      const all = t.GetMarkers() || {};
      return Object.entries(all).map(([frame, m]) => ({
        frame: Number(frame),
        durationFrames: Number(m.duration) || 1,
        name: m.name || "",
        note: m.note || "",
        color: m.color,
        customData: m.customData || "",
      }));
    },

    async addMarker(m) {
      const { t } = current();
      const ok = t.AddMarker(m.frame, m.color, m.name, m.note, m.durationFrames, m.customData);
      // Resolve refuses a second marker on a frame; move on rather than fail the whole pull.
      return ok !== false;
    },

    async setPlayhead(frame) {
      const { t, r } = current();
      t.SetCurrentTimecode(framesToSmpte(Number(t.GetStartFrame()) + frame, r));
    },

    async getPlayhead() {
      const { t, r } = current();
      return smpteToFrames(t.GetCurrentTimecode(), r) - Number(t.GetStartFrame());
    },

    async importMedia(url, name) {
      const res = await fetchImpl(url);
      if (!res.ok) throw new Error(`Proxy download failed (${res.status})`);
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tank-"));
      const file = path.join(dir, name);
      fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
      const items = project().GetMediaPool().ImportMedia([file]);
      if (!items || !items.length) throw new Error("Resolve did not import the proxy");
      return file;
    },

    // Adds a render job for the whole timeline with the project's current render format, renders it and
    // hands back the file in parts.
    async exportTimeline({ onProgress } = {}) {
      const { p, t } = current();
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tank-render-"));
      const customName = `${String(t.GetName()).replace(/[^\w.-]+/g, "_")}-${Date.now()}`;
      p.SetRenderSettings({ SelectAllFrames: true, TargetDir: dir, CustomName: customName });
      const jobId = p.AddRenderJob();
      if (!jobId) throw new Error("Resolve could not add a render job; check the Deliver page's format");
      if (!p.StartRendering([jobId], false)) throw new Error("Resolve could not start rendering");
      for (;;) {
        const busy = p.IsRenderingInProgress();
        const s = p.GetRenderJobStatus(jobId) || {};
        onProgress?.((Number(s.CompletionPercentage) || 0) / 100);
        if (!busy) {
          if (s.JobStatus && s.JobStatus !== "Complete") throw new Error(`Render ${s.JobStatus}: ${s.Error || ""}`);
          break;
        }
        await wait(1000);
      }
      const job = (p.GetRenderJobList() || []).find((j) => j.JobId === jobId) || {};
      const file = path.join(job.TargetDir || dir, job.OutputFilename || fs.readdirSync(dir)[0]);
      const size = fs.statSync(file).size;
      const ext = path.extname(file).toLowerCase();
      const mime = { ".mov": "video/quicktime", ".mxf": "application/mxf" }[ext] || "video/mp4";
      p.DeleteRenderJob?.(jobId);
      return {
        name: path.basename(file),
        mime,
        size,
        path: file,
        readPart: async (start, end) => {
          const fd = fs.openSync(file, "r");
          try {
            const buf = Buffer.alloc(end - start);
            fs.readSync(fd, buf, 0, end - start, start);
            return buf;
          } finally {
            fs.closeSync(fd);
          }
        },
      };
    },
  };
}
