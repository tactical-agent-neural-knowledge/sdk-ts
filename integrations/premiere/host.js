// The thin adapter over Premiere Pro's UXP API (require("premierepro")) that shared/panel.js drives.
// Everything Premiere-specific is here; ppro and uxp are passed in so tests hand it fakes.
import { PREMIERE_COLOR_INDEX, TAG } from "./shared/markers.js";
import { rate as toRate } from "./shared/tank-client.js";

export const TICKS_PER_SECOND = 254016000000;

// A frame rate from Premiere's timebase (ticks per frame, as a string).
export function rateFromTimebase(ticksPerFrame) {
  const fps = TICKS_PER_SECOND / Number(ticksPerFrame);
  return toRate(Math.abs(fps - Math.round(fps)) < 0.001 ? Math.round(fps) : fps.toFixed(3));
}

const secondsOf = (r, frames) => (frames * r.den) / r.num;
const framesOf = (r, seconds) => Math.round((seconds * r.num) / r.den);

export function createPremiereHost({ ppro, uxp, fetch: fetchImpl = globalThis.fetch, storage }) {
  const PRESET_KEY = "tank.premiere.preset";

  async function context() {
    const project = await ppro.Project.getActiveProject();
    const sequence = project ? await project.getActiveSequence() : null;
    return { project, sequence };
  }

  async function sequenceRate(sequence) {
    return rateFromTimebase(await sequence.getTimebase());
  }

  // Marker edits go through a locked, undoable transaction, as the UXP API requires.
  async function transact(project, label, build) {
    await project.lockedAccess(async () => {
      await project.executeTransaction((compound) => {
        for (const action of build()) compound.addAction(action);
      }, label);
    });
  }

  return {
    async activeTimeline() {
      const { sequence } = await context();
      if (!sequence) return null;
      return { id: String(sequence.guid), name: sequence.name, rate: await sequenceRate(sequence) };
    },

    async getMarkers() {
      const { sequence } = await context();
      const r = await sequenceRate(sequence);
      const markers = await ppro.Markers.getMarkers(sequence);
      return markers.getMarkers().map((m) => {
        const note = m.getComments() || "";
        const i = note.indexOf(TAG);
        return {
          frame: framesOf(r, m.getStart().seconds),
          durationFrames: Math.max(1, framesOf(r, m.getDuration().seconds)),
          name: m.getName(),
          note: i >= 0 ? note.slice(0, i).trim() : note,
          customData: i >= 0 ? note.slice(i) : "",
        };
      });
    },

    async addMarker(marker) {
      const { project, sequence } = await context();
      const r = await sequenceRate(sequence);
      const markers = await ppro.Markers.getMarkers(sequence);
      const start = ppro.TickTime.createWithSeconds(secondsOf(r, marker.frame));
      const duration = ppro.TickTime.createWithSeconds(secondsOf(r, marker.durationFrames > 1 ? marker.durationFrames : 0));
      // The comment id rides at the end of the marker's comment so a second pull skips it.
      const note = `${marker.note}\n${marker.customData}`;
      await transact(project, "TANK comments", () => [
        markers.createAddMarkerAction(marker.name, ppro.Marker.MARKER_TYPE_COMMENT ?? "Comment", start, duration, note),
      ]);
      const index = PREMIERE_COLOR_INDEX[marker.color];
      if (index === undefined) return;
      const added = markers.getMarkers().find((m) => (m.getComments() || "").includes(marker.customData));
      if (added?.createSetColorByIndexAction) {
        await transact(project, "TANK marker colour", () => [added.createSetColorByIndexAction(index)]);
      }
    },

    async setPlayhead(frame) {
      const { sequence } = await context();
      const r = await sequenceRate(sequence);
      await sequence.setPlayerPosition(ppro.TickTime.createWithSeconds(secondsOf(r, frame)));
    },

    async getPlayhead() {
      const { sequence } = await context();
      const r = await sequenceRate(sequence);
      return framesOf(r, (await sequence.getPlayerPosition()).seconds);
    },

    async importMedia(url, name) {
      const { project } = await context();
      const res = await fetchImpl(url);
      if (!res.ok) throw new Error(`Proxy download failed (${res.status})`);
      const fs = uxp.storage.localFileSystem;
      const folder = await fs.getTemporaryFolder();
      const file = await folder.createFile(name, { overwrite: true });
      await file.write(await res.arrayBuffer(), { format: uxp.storage.formats.binary });
      const root = await project.getRootItem();
      await project.importFiles([file.nativePath], true, root, false);
      return file.nativePath;
    },

    // Exports through the Encoder with a preset the editor picks once (.epr), then reads the file back.
    async exportTimeline({ onProgress } = {}) {
      const { sequence } = await context();
      const fs = uxp.storage.localFileSystem;
      let preset = storage.getItem(PRESET_KEY);
      if (!preset) {
        const picked = await fs.getFileForOpening({ types: ["epr"] });
        if (!picked) throw new Error("Pick an export preset (.epr) to render with");
        preset = picked.nativePath;
        storage.setItem(PRESET_KEY, preset);
      }
      const folder = await fs.getTemporaryFolder();
      const name = `${String(sequence.name).replace(/[^\w.-]+/g, "_")}-${Date.now()}.mp4`;
      const out = `${folder.nativePath.replace(/\/$/, "")}/${name}`;
      const encoder = await ppro.EncoderManager.getManager();
      onProgress?.(0);
      const ok = await encoder.exportSequence(sequence, ppro.Constants.ExportType.IMMEDIATELY, out, preset, true);
      if (ok === false) throw new Error("Premiere could not export the sequence");
      onProgress?.(1);
      const entry = await fs.getEntryWithUrl(`file:${out}`);
      // UXP reads files whole; a render is held in memory once while its parts upload.
      const bytes = new Uint8Array(await entry.read({ format: uxp.storage.formats.binary }));
      return { name, mime: "video/mp4", size: bytes.length, readPart: async (s, e) => bytes.slice(s, e) };
    },
  };
}
