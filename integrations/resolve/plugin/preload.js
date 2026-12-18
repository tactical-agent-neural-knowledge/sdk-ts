const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("tank", {
  call: (method, ...args) => ipcRenderer.invoke("tank:call", method, args),
  on: (fn) => ipcRenderer.on("tank:event", (_e, event, payload) => fn(event, payload)),
});
