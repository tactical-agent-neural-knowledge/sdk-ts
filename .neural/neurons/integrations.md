# Neurons · integrations

refreshed 2026-12-21 · 1b0e147b766f

- `integrations/` holds the TANK Review panels for Premiere Pro, DaVinci Resolve and Final Cut Pro; none of them has a build step, and they are not part of the npm package's `dist/`.
- `integrations/shared/tank-client.js` is the one Connect client: unary `POST https://api.tank.chat/<package.Service>/<Method>` with JSON and a device token, covering pairing, search, comments, approvals, marker import and export, multipart AddVersion upload and SMPTE timecode.
- `integrations/shared/markers.js` maps comments to markers and back; `integrations/shared/panel.js` and `view.js` hold the panel logic and DOM.
- `integrations/premiere/manifest.json` is a UXP panel (manifestVersion 5, host `PPRO`), with its own `host.js` and `main.js`, tested by `host.test.js`.
- `integrations/resolve/plugin/` is a Workflow Integration plugin (`manifest.xml`, Electron `main.js`, `WorkflowIntegration.node`) with its own `host.mjs` and `backend.mjs`, tested by `host.test.mjs`.
- `integrations/resolve/scripts/tank_markers.py` is a Python standard-library script for the Workspace > Scripts menu; its tests are `test_tank_markers.py`.
- `integrations/fcp/fcpxml.js` builds and parses FCPXML 1.11 `<marker>` and `<chapter-marker>` at rational times; the Swift extension in `fcp/TankWorkflowExtension/` has never been compiled.
- The panels were written and tested against fakes on Linux; running them needs a Mac with Premiere Pro, DaVinci Resolve Studio and Final Cut Pro.

## Verified
- `node --test integrations/fcp/fcpxml.test.js`: 4 pass, 0 fail.
- `cd integrations/resolve/scripts && python3 -m unittest`: 8 tests OK.
- Not run in this refresh: the `shared`, `premiere` and `resolve/plugin` node tests; they need the host fakes in the integrations README.
