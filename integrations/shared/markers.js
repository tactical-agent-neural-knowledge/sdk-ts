// Comments to editor markers and back, shared by the Premiere and Resolve panels. Pure: no host API here.
import { framesToMs, msToFrames, msToSmpte } from "./tank-client.js";

// Resolve's marker colours. Premiere maps these to its colour index (see PREMIERE_COLOR_INDEX).
export const COLORS = { open: "Red", reply: "Yellow", resolved: "Green", range: "Blue" };
export const PREMIERE_COLOR_INDEX = { Green: 0, Red: 1, Purple: 2, Orange: 3, Yellow: 4, White: 5, Blue: 6, Cyan: 7 };

// The tag that ties a marker to its comment, kept in the marker's custom data or its comment text.
export const TAG = "tank:";

export function commentColor(c) {
  if (c.resolved) return COLORS.resolved;
  if (c.endMs && c.endMs > c.timecodeMs) return COLORS.range;
  return COLORS.open;
}

// Top-level comments become markers; replies are folded into their parent's note.
export function commentsToMarkers(comments, rate, { includeResolved = true } = {}) {
  const replies = new Map();
  for (const c of comments) {
    if (c.parentId) {
      if (!replies.has(c.parentId)) replies.set(c.parentId, []);
      replies.get(c.parentId).push(c);
    }
  }
  return comments
    .filter((c) => !c.parentId && (includeResolved || !c.resolved))
    .sort((a, b) => a.timecodeMs - b.timecodeMs)
    .map((c) => {
      const frame = msToFrames(c.timecodeMs, rate);
      const endFrame = c.endMs > c.timecodeMs ? msToFrames(c.endMs, rate) : frame + 1;
      const thread = (replies.get(c.id) || []).map((r) => `\n— ${r.authorName || "reply"}: ${r.body}`).join("");
      return {
        commentId: c.id,
        frame,
        durationFrames: Math.max(1, endFrame - frame),
        timecode: msToSmpte(c.timecodeMs, rate),
        color: commentColor(c),
        name: `${c.authorName || "TANK"}${c.resolved ? " ✓" : ""}`,
        note: `${c.body}${thread}`,
        customData: `${TAG}${c.id}`,
        resolved: c.resolved,
      };
    });
}

// Markers that do not come from a TANK comment become new comments (AddComment requests).
export function markersToComments(markers, rate, assetId) {
  return markers
    .filter((m) => !String(m.customData || "").startsWith(TAG))
    .map((m) => {
      const body = [m.name, m.note].filter((s) => s && String(s).trim()).join(": ").trim();
      const timecodeMs = framesToMs(m.frame, rate);
      const req = { assetId, body: body || "Marker", timecodeMs };
      if (m.durationFrames > 1) req.endMs = framesToMs(m.frame + m.durationFrames, rate);
      return req;
    });
}

// Which marker frames already hold TANK comments, so a second pull does not duplicate them.
export function existingCommentIds(markers) {
  const ids = new Set();
  for (const m of markers) {
    const s = String(m.customData || m.note || "");
    const i = s.indexOf(TAG);
    if (i >= 0) ids.add(s.slice(i + TAG.length).split(/\s/)[0]);
  }
  return ids;
}
