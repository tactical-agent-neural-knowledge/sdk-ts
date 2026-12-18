// Premiere Pro UXP panel entry: wires the shared view to the shared panel logic and the Premiere adapter.
import { createPanel } from "./shared/panel.js";
import { createClient } from "./shared/tank-client.js";
import { mountView } from "./shared/view.js";
import { createPremiereHost } from "./host.js";

const ppro = require("premierepro");
const uxp = require("uxp");

const storage = window.localStorage;
const client = createClient({ storage });
const host = createPremiereHost({ ppro, uxp, storage });
const panel = createPanel({ client, host, storage });

mountView({
  ...panel,
  isSignedIn: () => client.isSignedIn(),
  pair: (onCode) => client.pair({ editor: "premiere", name: "Premiere Pro", onCode }),
  signOut: () => client.signOut(),
  openUrl: (url) => uxp.shell.openExternal(url),
});
