# TANK Review in editing applications

These panels bring a TANK Library asset's review into the editor. Comments become markers on the timeline, editors reply to and resolve them, and markers added in the editor go back as comments. A render uploads as a new version of the asset. None of them needs a build step, and all of them talk to TANK over Connect: a unary `POST https://api.tank.chat/<package.Service>/<Method>` with a JSON body, `Content-Type: application/json` and `Authorization: Bearer <device token>`.

| Folder | Application | What it is |
|---|---|---|
| `shared/` | all | `tank-client.js` handles pairing, search, comments, approvals, marker export and import, multipart upload with AddVersion, and SMPTE timecode. It also holds the panel logic (`panel.js`), the comment-to-marker mapping (`markers.js`) and the DOM view (`view.js`). |
| `premiere/` | Adobe Premiere Pro 25+ | A UXP panel (`manifest.json`, manifestVersion 5, host `PPRO`) |
| `resolve/plugin/` | DaVinci Resolve Studio 18.5+ | A Workflow Integration plugin (`manifest.xml`, Electron `main.js`, `WorkflowIntegration.node`) |
| `resolve/scripts/` | DaVinci Resolve 18+ | `tank_markers.py`, a script for the Workspace > Scripts menu (Python standard library only) |
| `fcp/` | Final Cut Pro 10.6+ | `fcpxml.js`, an FCPXML 1.11 marker round trip, plus the Swift source of a workflow extension |

## What was tested here and what needs a Mac

**Loading and using any of these needs a Mac with Adobe Premiere Pro, DaVinci Resolve (Studio, for Workflow Integration plugins) and Final Cut Pro installed.** None of those applications runs in the Linux sandbox where this was written. So the following was **not run here**: the panels inside the applications, the real host APIs (`premierepro`, `WorkflowIntegration.node`, `DaVinciResolveScript`, ProExtension) and the Swift extension, which **has not been compiled**.

What was tested here, against fakes of each host API and of TANK's api, with no network:

- **shared**: Connect calls and errors, pairing (polling until approved, then the stored token), search, comments, replies, resolving, approvals, export and import of markers, multipart upload with AddVersion, and SMPTE timecode at 23.976, 24, 25, 29.97 DF, 30, 50, 59.94 DF and 60 in both directions.
- **premiere**: comments to sequence markers (Markers.getMarkers and createAddMarkerAction) and back, moving the playhead, importing a proxy, and exporting with EncoderManager then uploading as a new version.
- **resolve/plugin**: comments to `timeline.AddMarker` with frame and colour, and back, the playhead, `MediaPool.ImportMedia`, and `AddRenderJob`/`StartRendering` then uploading as a new version.
- **resolve/scripts**: timecode, comments and markers, pairing, the multipart upload and Connect errors.
- **fcp**: building an FCPXML 1.11 document with `<marker>` and `<chapter-marker>` at rational times, parsing one back, and the push command.

```sh
cd integrations
node --test shared/*.test.js premiere/*.test.js resolve/plugin/*.test.mjs fcp/*.test.js
(cd resolve/scripts && python3 -m unittest)
```

## Pairing: how an editor signs in

The panels never ask for a password.

1. The panel calls `tank.capture.v1.CaptureDeviceService/StartPairing` with `kind: DEVICE_KIND_EDITOR` and `editor: "premiere"`, `"resolve"` or `"fcp"`.
2. It shows the `userCode`, for example `KQ7-M4D`, and a link to the `verificationUrl`.
3. Open the link signed in to TANK, enter the code and choose the workspace and channel the editor may reach.
4. Meanwhile the panel calls `PollPairing` every `pollIntervalSeconds` with its `pairingId` and `pollSecret`. When the state is `PAIRING_STATE_APPROVED`, it keeps the `deviceToken` and uses it as the bearer token from then on.
5. If the code expires or is denied, start again. Sign out in the panel to forget the token. To revoke the device itself, go to TANK's settings.

Where the token is kept:

| Integration | Token storage |
|---|---|
| Premiere | the panel's UXP `localStorage` |
| Resolve plugin | `~/.tank/resolve.json` (mode 600) |
| Resolve script | `~/.tank/resolve-script.json` (mode 600) |
| fcp command line | `~/.tank/fcp.json` (mode 600) |
| Final Cut extension | the login keychain |

## Installing

The panel folders link to `shared/` with symlinks. When you copy a panel out of the repository, use `cp -RL` so that the real files go with it.

### Premiere Pro (UXP Developer Tool)

1. Install the **UXP Developer Tool** from Creative Cloud. In Premiere Pro, turn on Settings > Plugins > Enable developer mode, then restart Premiere.
2. In the UXP Developer Tool, choose **Add Plugin** and pick `integrations/premiere/manifest.json`. Then choose **Load**.
3. Open the panel from Window > UXP Plugins > TANK Review and sign in with the pairing code.
4. Using the panel:
   - **Library**: search, then choose **Import proxy**. The proxy goes into the project and the active sequence is linked to that asset.
   - **Comments**: click a comment to move the playhead to it.
     - **Pull** writes comments as sequence markers; red means open, blue a range and green resolved.
     - **Push** sends the markers you added back as comments.
     - Reply to and resolve comments from the same list.
   - **Upload new version**: exports the active sequence with EncoderManager. It asks once for an export preset (`.epr`), then uploads the file as a new version.
5. To share the panel, package it with the UXP Developer Tool's **Package** command. The `.ccx` file it produces installs by double-clicking.

### DaVinci Resolve: Workflow Integration plugin (Studio)

1. Copy `WorkflowIntegration.node` from Resolve's developer folder into `integrations/resolve/plugin/`. On macOS it is in `/Library/Application Support/Blackmagic Design/DaVinci Resolve/Developer/Workflow Integrations/Examples/SamplePlugin/`.
2. Copy the plugin, with its shared files, into the Workflow Integration Plugins folder and restart Resolve:

   ```sh
   sudo cp -RL integrations/resolve/plugin "/Library/Application Support/Blackmagic Design/DaVinci Resolve/Workflow Integration Plugins/chat.tank.review.resolve"
   ```

   On Windows the folder is `%PROGRAMDATA%\Blackmagic Design\DaVinci Resolve\Support\Workflow Integration Plugins\`.
3. Open the plugin from Workspace > Workflow Integrations > TANK Review and sign in with the pairing code.
4. Using the plugin:
   - **Pull** adds comments as timeline markers with `AddMarker(frame, colour, name, note, duration, "tank:<id>")`, and **Push** sends your own markers back.
   - **Upload new version** adds a render job for the whole timeline with the Deliver page's current format, renders it and uploads the file as a new version.

### DaVinci Resolve: Scripts menu (free or Studio)

1. Copy `integrations/resolve/scripts/tank_markers.py` into Resolve's Scripts folder. On macOS that is `~/Library/Application Support/Blackmagic Design/DaVinci Resolve/Fusion/Scripts/Utility/`.
2. Pair once from a terminal, with Resolve's scripting environment variables set (see Resolve's Help > Documentation > Developer):

   ```sh
   python3 tank_markers.py pair
   python3 tank_markers.py link <asset-id>
   ```

3. Then use Workspace > Scripts > tank_markers, which runs `pull`, or run any of these from the terminal:

   ```sh
   python3 tank_markers.py pull
   python3 tank_markers.py push
   python3 tank_markers.py upload
   ```

   `upload` sends the last finished render job as a new version.

### Final Cut Pro (Xcode)

- `fcp/fcpxml.js` works on any Mac with Node 20 or later. Run `pair`, then `pull` to get an FCPXML file and open it in Final Cut. `push` sends an exported FCPXML's new markers back as comments.
- The workflow extension needs Xcode 15 or later and Final Cut Pro 10.6 or later. Build it as `fcp/README.md` describes. Its source has not been compiled.
