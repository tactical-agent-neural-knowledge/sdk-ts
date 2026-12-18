// The panel's screen, shared by Premiere's UXP panel and Resolve's Electron window.
// backend: { isSignedIn, pair(onCode), signOut, openUrl, ...createPanel() } — local in Premiere, over IPC in Resolve.
import { msToSmpte } from "./tank-client.js";

const $ = (id) => document.getElementById(id);

export function mountView(backend, { rate = 24 } = {}) {
  let current = [];
  const status = (text) => {
    $("status").textContent = text || "";
  };
  const fail = (e) => status(e?.message || String(e));
  const guard = (fn) => async (ev) => {
    ev?.preventDefault?.();
    status("");
    try {
      await fn(ev);
    } catch (e) {
      fail(e);
    }
  };

  async function show() {
    const signedIn = await backend.isSignedIn();
    $("signin").hidden = signedIn;
    $("main").hidden = !signedIn;
    if (signedIn) await search();
  }

  function tab(name) {
    for (const b of document.querySelectorAll("nav [data-tab]")) b.classList.toggle("on", b.dataset.tab === name);
    $("tab-library").hidden = name !== "library";
    $("tab-comments").hidden = name !== "comments";
    if (name === "comments") loadComments().catch(fail);
  }

  async function search() {
    const { assets } = await backend.search($("query").value);
    const ul = $("assets");
    ul.replaceChildren();
    for (const a of assets) {
      const li = document.createElement("li");
      li.textContent = `${a.title} `;
      const meta = document.createElement("span");
      meta.className = "muted";
      meta.textContent = `${a.approvalStatus || ""} · ${a.commentCount || 0} comments${a.version ? ` · v${a.version}` : ""}`;
      li.append(meta);
      const actions = document.createElement("div");
      actions.className = "actions";
      const imp = document.createElement("button");
      imp.textContent = "Import proxy";
      imp.onclick = guard(async () => {
        status("Importing…");
        status(`Imported ${await backend.importProxy(a)}`);
      });
      const link = document.createElement("button");
      link.textContent = "Link to timeline";
      link.onclick = guard(async () => {
        await backend.link(a.id);
        status(`Linked to ${a.title}`);
      });
      actions.append(imp, link);
      li.append(actions);
      ul.append(li);
    }
    if (!assets.length) status("Nothing in Library matches");
  }

  async function loadComments() {
    const assetId = await backend.linkedAssetId();
    $("linked").textContent = assetId ? `Linked asset ${assetId}` : "Link this timeline to a Library asset first";
    if (!assetId) return;
    current = await backend.comments();
    const ul = $("comments");
    ul.replaceChildren();
    for (const c of current) {
      const li = document.createElement("li");
      li.className = c.resolved ? "resolved" : "";
      const tc = document.createElement("span");
      tc.className = "tc";
      tc.textContent = msToSmpte(c.timecodeMs, rate);
      li.append(tc, `${c.authorName || ""}: ${c.body}`);
      for (const r of c.replies) {
        const d = document.createElement("div");
        d.className = "reply";
        d.textContent = `${r.authorName || ""}: ${r.body}`;
        li.append(d);
      }
      li.onclick = guard(() => backend.jumpTo(c));
      const actions = document.createElement("div");
      actions.className = "actions";
      const rep = document.createElement("button");
      rep.textContent = "Reply";
      rep.onclick = guard(async (ev) => {
        ev.stopPropagation();
        const input = document.createElement("input");
        input.placeholder = "Reply…";
        input.onkeydown = guard(async (k) => {
          if (k.key !== "Enter") return;
          await backend.reply(c, input.value);
          await loadComments();
        });
        actions.append(input);
        input.focus();
      });
      const res = document.createElement("button");
      res.textContent = c.resolved ? "Reopen" : "Resolve";
      res.onclick = guard(async (ev) => {
        ev.stopPropagation();
        await backend.resolve(c, !c.resolved);
        await loadComments();
      });
      actions.append(rep, res);
      li.append(actions);
      ul.append(li);
    }
  }

  $("pair").onclick = guard(async () => {
    $("pair").disabled = true;
    try {
      await backend.pair(({ userCode, verificationUrl }) => {
        $("code").hidden = false;
        $("user-code").textContent = userCode;
        $("verify").onclick = guard(() => backend.openUrl(verificationUrl));
        $("verify").textContent = verificationUrl;
      });
      await show();
    } finally {
      $("pair").disabled = false;
      $("code").hidden = true;
    }
  });
  $("signout").onclick = guard(async () => {
    await backend.signOut();
    await show();
  });
  for (const b of document.querySelectorAll("nav [data-tab]")) b.onclick = () => tab(b.dataset.tab);
  $("search").onsubmit = guard(search);
  $("refresh").onclick = guard(loadComments);
  $("pull").onclick = guard(async () => status(`${await backend.pullMarkers()} markers added`));
  $("push").onclick = guard(async () => {
    const added = await backend.pushMarkers();
    status(`${added.length} markers sent as comments`);
    await loadComments();
  });
  $("new-comment").onsubmit = guard(async () => {
    await backend.addComment($("body").value);
    $("body").value = "";
    await loadComments();
  });
  $("approval").onchange = guard(async () => {
    if (!$("approval").value) return;
    await backend.setApproval($("approval").value);
    status(`Marked ${$("approval").selectedOptions[0].textContent}`);
  });
  $("upload").onclick = guard(async () => {
    const bar = $("progress");
    bar.hidden = false;
    try {
      const res = await backend.exportAndUpload({
        onProgress: ({ phase, progress }) => {
          bar.value = progress;
          status(phase === "render" ? "Rendering…" : `Uploading ${Math.round(progress * 100)}%`);
        },
      });
      status(`Uploaded as version ${res.stack?.versions?.length ?? ""}`);
    } finally {
      bar.hidden = true;
    }
  });

  show().catch(fail);
}
