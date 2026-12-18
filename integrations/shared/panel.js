// The panel logic both editors share. It talks to TANK through tank-client and to the editor through a host
// adapter, so it runs under node --test with a fake host. A host implements:
//   activeTimeline()            -> { id, name, rate } or null   (rate: a tank-client rate key or object)
//   getMarkers()                -> [{ frame, durationFrames, name, note, color, customData }]
//   addMarker(marker)           -> void                          (marker from commentsToMarkers)
//   setPlayhead(frame)          -> void
//   getPlayhead()               -> frame
//   importMedia(url, name)      -> void                          (download the proxy and import it)
//   exportTimeline({ onProgress }) -> { name, mime, size, readPart(start, end) }
import { commentsToMarkers, existingCommentIds, markersToComments } from "./markers.js";
import { framesToMs } from "./tank-client.js";

const LINKS_KEY = "tank.links"; // timeline id -> asset id

export function createPanel({ client, host, storage }) {
  const links = () => JSON.parse(storage.getItem(LINKS_KEY) || "{}");

  async function timeline() {
    const t = await host.activeTimeline();
    if (!t) throw new Error("Open a sequence or timeline first");
    return t;
  }

  async function linkedAssetId() {
    const t = await host.activeTimeline();
    return t ? links()[t.id] || "" : "";
  }

  async function link(assetId) {
    const t = await timeline();
    const all = links();
    all[t.id] = assetId;
    storage.setItem(LINKS_KEY, JSON.stringify(all));
    return { timelineId: t.id, assetId };
  }

  async function requireLinked() {
    const assetId = await linkedAssetId();
    if (!assetId) throw new Error("Link this timeline to a Library asset first");
    return assetId;
  }

  // Comments for the linked asset, oldest first, each with its replies.
  async function comments({ stack = false } = {}) {
    const assetId = await requireLinked();
    const all = await client.listComments(assetId, { stack });
    const top = all.filter((c) => !c.parentId).sort((a, b) => a.timecodeMs - b.timecodeMs);
    return top.map((c) => ({ ...c, replies: all.filter((r) => r.parentId === c.id) }));
  }

  async function jumpTo(comment) {
    const t = await timeline();
    const [m] = commentsToMarkers([{ ...comment, parentId: "" }], t.rate);
    await host.setPlayhead(m.frame);
    return m.frame;
  }

  // Write the asset's comments onto the timeline as markers; ones already there are skipped.
  async function pullMarkers({ includeResolved = false } = {}) {
    const t = await timeline();
    const assetId = await requireLinked();
    const all = await client.listComments(assetId);
    const have = existingCommentIds(await host.getMarkers());
    const markers = commentsToMarkers(all, t.rate, { includeResolved }).filter((m) => !have.has(m.commentId));
    for (const m of markers) await host.addMarker(m);
    return markers.length;
  }

  // Send the editor's own markers (not ones TANK wrote) back as comments.
  async function pushMarkers() {
    const t = await timeline();
    const assetId = await requireLinked();
    const reqs = markersToComments(await host.getMarkers(), t.rate, assetId);
    const added = [];
    for (const r of reqs) added.push(await client.addComment(r));
    return added;
  }

  async function addComment(body, frame) {
    const t = await timeline();
    const assetId = await requireLinked();
    const at = frame ?? (await host.getPlayhead());
    return client.addComment({ assetId, body, timecodeMs: framesToMs(at || 0, t.rate) });
  }

  const reply = (comment, body) => client.reply(comment, body);
  const resolve = (comment, resolved = true) => client.resolveComment(comment.id, resolved);

  async function search(query, opts = {}) {
    return client.searchAssets({ query, kind: "video", ...opts });
  }

  // Import an asset's editing proxy and link the active timeline to it, when there is one.
  async function importProxy(asset) {
    if (asset.proxyState && asset.proxyState !== "ready") throw new Error("The proxy is still being made");
    const url = await client.getProxyUrl(asset.fileId);
    const base = (asset.title || asset.id).replace(/[^\w.-]+/g, "_");
    const name = /\.\w{2,4}$/.test(base) ? base : `${base}.mp4`;
    await host.importMedia(url, name);
    if (await host.activeTimeline()) await link(asset.id);
    return name;
  }

  // Render the active timeline and upload it as the next version of the linked asset.
  async function exportAndUpload({ onProgress } = {}) {
    const assetId = await requireLinked();
    const t = await timeline();
    const out = await host.exportTimeline({ onProgress: (p) => onProgress?.({ phase: "render", progress: p }) });
    const res = await client.uploadRender({
      sourceAssetId: assetId,
      name: out.name,
      mime: out.mime || "video/mp4",
      size: out.size,
      readPart: out.readPart,
      title: t.name,
      onProgress: (p) => onProgress?.({ phase: "upload", progress: p }),
    });
    await link(res.assetId);
    return res;
  }

  return {
    linkedAssetId,
    link,
    comments,
    jumpTo,
    pullMarkers,
    pushMarkers,
    addComment,
    reply,
    resolve,
    search,
    importProxy,
    exportAndUpload,
    setApproval: async (status) => client.setApproval(await requireLinked(), status),
  };
}
