// The plugin's backend in Electron's main process: TANK client, Resolve adapter and panel logic,
// answered over IPC for the window (renderer.js).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createPanel } from "./shared/panel.js";
import { createClient } from "./shared/tank-client.js";
import { createResolveHost } from "./host.mjs";

// The token and timeline links live in a file in the user's home, readable by the user only.
export function fileStorage(file) {
  const read = () => {
    try {
      return JSON.parse(fs.readFileSync(file, "utf8"));
    } catch {
      return {};
    }
  };
  const write = (data) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(data, null, 2), { mode: 0o600 });
  };
  return {
    getItem: (k) => read()[k] ?? null,
    setItem: (k, v) => write({ ...read(), [k]: String(v) }),
    removeItem: (k) => {
      const d = read();
      delete d[k];
      write(d);
    },
  };
}

export function createBackend({ resolve, storage = fileStorage(path.join(os.homedir(), ".tank", "resolve.json")), fetch, openUrl, emit, sleep }) {
  const client = createClient({ storage, fetch });
  const host = createResolveHost({ resolve, fs, path, os, fetch, sleep });
  const panel = createPanel({ client, host, storage });
  // Methods the window may call; callbacks come back as events.
  return {
    ...panel,
    isSignedIn: () => client.isSignedIn(),
    pair: () => client.pair({ editor: "resolve", name: "DaVinci Resolve", onCode: (c) => emit("pair-code", c) }),
    signOut: () => client.signOut(),
    openUrl: (url) => openUrl(url),
    exportAndUpload: () => panel.exportAndUpload({ onProgress: (p) => emit("progress", p) }),
  };
}
