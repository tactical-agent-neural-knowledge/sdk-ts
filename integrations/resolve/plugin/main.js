// DaVinci Resolve Workflow Integration plugin: Electron main process.
// WorkflowIntegration.node ships with Resolve (Developer/Workflow Integrations/Examples); copy it beside this file.
const { app, BrowserWindow, ipcMain, shell } = require("electron");
const path = require("node:path");

const PLUGIN_ID = "chat.tank.review.resolve";
const WorkflowIntegration = require("./WorkflowIntegration.node");

let win = null;
let backend = null;

async function start() {
  if (!WorkflowIntegration.Initialize(PLUGIN_ID)) throw new Error("WorkflowIntegration failed to initialize");
  const resolve = WorkflowIntegration.GetResolve();
  const { createBackend } = await import("./backend.mjs");
  backend = createBackend({
    resolve,
    openUrl: (url) => shell.openExternal(url),
    emit: (event, payload) => win?.webContents.send("tank:event", event, payload),
  });

  ipcMain.handle("tank:call", async (_e, method, args) => {
    if (typeof backend[method] !== "function") throw new Error(`unknown method ${method}`);
    return backend[method](...(args || []));
  });

  win = new BrowserWindow({
    width: 400,
    height: 680,
    title: "TANK Review",
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false },
  });
  win.loadFile(path.join(__dirname, "index.html"));
  win.on("closed", () => {
    win = null;
  });
}

app.whenReady().then(start);
app.on("window-all-closed", () => {
  WorkflowIntegration.CleanUp?.();
  app.quit();
});
