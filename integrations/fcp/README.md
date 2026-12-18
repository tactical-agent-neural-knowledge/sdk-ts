# TANK Review for Final Cut Pro

Two pieces:

- **`fcpxml.js`**, the working path, tested here with `node --test fcp/*.test.js`. It is a command-line script that turns a Library asset's comments into FCPXML 1.11. Each comment becomes a `<marker>`, and a comment that starts with `Chapter:` becomes a `<chapter-marker>`. They sit on the asset clip at frame-accurate rational times, such as `1001/24000s`. Resolved comments become completed to-do markers. The script also reads the markers in an FCPXML back as AddComment requests. Markers TANK wrote carry `tank:<id>` in their note and are skipped.
- **`TankWorkflowExtension/`**, the Swift source of a Final Cut workflow extension. It is the SwiftUI panel that opens from the Extensions button in Final Cut's toolbar. It covers pairing, the comments list, "Send markers to Final Cut" (by opening the FCPXML, or by dragging it onto Final Cut) and "Upload render".
  **This source has not been compiled.** The sandbox it was written in has no macOS, no Xcode and no Final Cut, so expect to fix small compile errors on the first build.

## The command line

```sh
node fcpxml.js pair                                         # shows a code; approve it in TANK
node fcpxml.js pull --asset <asset-id> --fps 23.976 > review.fcpxml
open -a "Final Cut Pro" review.fcpxml                       # or drag it onto Final Cut's browser
# … add markers in Final Cut, then File > Export XML… as review-out.fcpxml
node fcpxml.js push review-out.fcpxml --asset <asset-id>    # new markers become comments
node fcpxml.js build comments.json --fps 29.97 --name "Cut 3" > review.fcpxml   # offline
node fcpxml.js parse review-out.fcpxml --asset <asset-id>   # prints the AddComment requests
```

The script needs Node 20 or later and the `../shared` folder beside it. The device token is kept in `~/.tank/fcp.json`, readable by you only.

## Building the extension in Xcode (Mac with Final Cut Pro 10.6 or later)

There is no `.xcodeproj` in this folder. Create the project as follows:

1. In Xcode, choose File > New > Project > macOS > App and name it "TANK Review". The app is only the extension's container.
2. Add a target to it: File > New > Target > macOS > **Final Cut Pro Workflow Extension**, named `TankWorkflowExtension`. Xcode's template sets the `com.apple.FinalCut.WorkflowExtension` extension point and links the ProExtension framework.
3. Delete the template's view controller and storyboard. Add `ReviewView.swift`, `TankClient.swift` and `FCPXML.swift` from this folder to the extension target. Then merge the `NSExtension` keys from `Info.plist` into the target's Info.plist, so that the principal class is `TankWorkflowExtensionViewController`.
4. Under Signing & Capabilities for the extension, turn on App Sandbox with Outgoing Connections (Client) and User Selected File (Read/Write). Keychain sharing is not needed.
5. Build and run the container app once, then open Final Cut Pro. The extension appears under the Extensions button in the toolbar.

"Upload render" asks for the file you exported with File > Share. The upload goes in parts to TANK's media store and is added to the asset's version stack.
