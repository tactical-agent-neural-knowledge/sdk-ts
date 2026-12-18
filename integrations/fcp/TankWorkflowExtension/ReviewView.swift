// TANK Review for Final Cut Pro: a workflow extension (Extensions button in Final Cut's toolbar).
// Source only. It has not been compiled here (no macOS or Xcode in this sandbox); build it on a Mac as README.md says.
import SwiftUI
import UniformTypeIdentifiers

/// The principal view class named in the extension's Info.plist (NSExtensionPrincipalClass, FCPWorkflowExtension).
@objc(TankWorkflowExtensionViewController)
final class TankWorkflowExtensionViewController: NSViewController {
    override func loadView() {
        view = NSHostingView(rootView: ReviewView())
        preferredContentSize = NSSize(width: 360, height: 560)
    }
}

@MainActor
final class ReviewModel: ObservableObject {
    @Published var signedIn = TankClient.shared.token != nil
    @Published var pairing: TankClient.PairingCode?
    @Published var assetId = UserDefaults.standard.string(forKey: "tank.fcp.assetId") ?? ""
    @Published var fps = UserDefaults.standard.string(forKey: "tank.fcp.fps") ?? "23.976"
    @Published var comments: [TankClient.Comment] = []
    @Published var status = ""
    @Published var progress: Double?

    let client = TankClient.shared

    func pair() async {
        do {
            try await client.pair(editor: "fcp", name: Host.current().localizedName ?? "Final Cut Pro") { code in
                Task { @MainActor in self.pairing = code }
            }
            pairing = nil
            signedIn = true
        } catch { status = error.localizedDescription }
    }

    func load() async {
        UserDefaults.standard.set(assetId, forKey: "tank.fcp.assetId")
        UserDefaults.standard.set(fps, forKey: "tank.fcp.fps")
        do { comments = try await client.listComments(assetId: assetId) } catch { status = error.localizedDescription }
    }

    /// FCPXML with the comments as markers, written to a temporary file that is dragged onto Final Cut or opened with it.
    func markersFile() throws -> URL {
        let xml = FCPXML.build(comments: comments, rate: FCPXML.Rate(fps), name: "TANK \(assetId)")
        let url = FileManager.default.temporaryDirectory.appendingPathComponent("TANK-\(assetId).fcpxml")
        try xml.write(to: url, atomically: true, encoding: .utf8)
        return url
    }

    func sendMarkers() {
        do {
            let url = try markersFile()
            NSWorkspace.shared.open([url], withApplicationAt: URL(fileURLWithPath: "/Applications/Final Cut Pro.app"),
                                    configuration: NSWorkspace.OpenConfiguration())
            status = "Sent \(comments.count) markers to Final Cut"
        } catch { status = error.localizedDescription }
    }

    func uploadRender() async {
        let panel = NSOpenPanel()
        panel.allowedContentTypes = [.movie, .mpeg4Movie, .quickTimeMovie]
        panel.message = "Choose the render you shared from Final Cut (File > Share)"
        guard panel.runModal() == .OK, let url = panel.url else { return }
        do {
            let newId = try await client.uploadRender(file: url, sourceAssetId: assetId) { p in
                Task { @MainActor in self.progress = p }
            }
            assetId = newId
            progress = nil
            status = "Uploaded as a new version"
        } catch { status = error.localizedDescription }
    }
}

struct ReviewView: View {
    @StateObject private var model = ReviewModel()

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            if !model.signedIn {
                Text("Sign in to TANK").font(.headline)
                if let code = model.pairing {
                    Text("Open \(code.verificationUrl) and enter").font(.callout)
                    Text(code.userCode).font(.system(size: 28, weight: .bold, design: .monospaced))
                } else {
                    Button("Get a pairing code") { Task { await model.pair() } }
                }
            } else {
                HStack {
                    TextField("Library asset id", text: $model.assetId)
                    Picker("", selection: $model.fps) {
                        ForEach(["23.976", "24", "25", "29.97", "30", "50", "59.94", "60"], id: \.self) { Text($0) }
                    }.frame(width: 90)
                    Button("Load") { Task { await model.load() } }
                }
                List(model.comments.filter { $0.parentId.isEmpty }) { c in
                    VStack(alignment: .leading) {
                        Text(FCPXML.Rate(model.fps).smpte(ms: c.timecodeMs)).font(.caption.monospacedDigit())
                        Text(c.body).strikethrough(c.resolved)
                        Text(c.authorName).font(.caption).foregroundStyle(.secondary)
                    }
                }
                HStack {
                    Button("Send markers to Final Cut") { model.sendMarkers() }.disabled(model.comments.isEmpty)
                    Button("Upload render") { Task { await model.uploadRender() } }.disabled(model.assetId.isEmpty)
                }
                // Dragging the FCPXML onto Final Cut's browser or timeline imports the markers too.
                if !model.comments.isEmpty, let url = try? model.markersFile() {
                    Label("Drag markers to Final Cut", systemImage: "arrow.down.doc")
                        .onDrag { NSItemProvider(contentsOf: url) ?? NSItemProvider() }
                }
                if let p = model.progress { ProgressView(value: p) }
            }
            Text(model.status).font(.caption).foregroundStyle(.secondary)
        }
        .padding()
        .task { if model.signedIn && !model.assetId.isEmpty { await model.load() } }
    }
}
