// The window: the shared view, with every call going to the main process (backend.mjs) over IPC.
import { mountView } from "./shared/view.js";

const listeners = { "pair-code": [], progress: [] };
window.tank.on((event, payload) => {
  for (const fn of listeners[event] || []) fn(payload);
});
const once = (event, fn) => {
  listeners[event] = [fn];
};

const call = (method) => (...args) => window.tank.call(method, ...args);
const methods = [
  "isSignedIn",
  "signOut",
  "openUrl",
  "linkedAssetId",
  "link",
  "comments",
  "jumpTo",
  "pullMarkers",
  "pushMarkers",
  "addComment",
  "reply",
  "resolve",
  "search",
  "importProxy",
  "setApproval",
];
const backend = Object.fromEntries(methods.map((m) => [m, call(m)]));
backend.pair = (onCode) => {
  once("pair-code", onCode);
  return window.tank.call("pair");
};
backend.exportAndUpload = ({ onProgress } = {}) => {
  once("progress", onProgress);
  return window.tank.call("exportAndUpload");
};

mountView(backend);
