// TANK over Connect (unary POST JSON) for the Final Cut workflow extension. Not compiled here; see README.md.
import Foundation
import Security

final class TankClient {
    static let shared = TankClient()
    var baseURL = URL(string: ProcessInfo.processInfo.environment["TANK_API_URL"] ?? "https://api.tank.chat")!

    struct PairingCode { let userCode: String; let verificationUrl: String }
    struct Comment: Decodable, Identifiable {
        let id: String
        var parentId: String = ""
        var body: String = ""
        var timecodeMs: Int64 = 0
        var endMs: Int64 = 0
        var authorName: String = ""
        var resolved: Bool = false

        enum CodingKeys: String, CodingKey { case id, parentId, body, timecodeMs, endMs, authorName, resolved }
        init(from d: Decoder) throws {
            let c = try d.container(keyedBy: CodingKeys.self)
            id = try c.decode(String.self, forKey: .id)
            parentId = (try? c.decode(String.self, forKey: .parentId)) ?? ""
            body = (try? c.decode(String.self, forKey: .body)) ?? ""
            // proto3 JSON writes int64 as a string.
            timecodeMs = Int64((try? c.decode(String.self, forKey: .timecodeMs)) ?? "0") ?? 0
            endMs = Int64((try? c.decode(String.self, forKey: .endMs)) ?? "0") ?? 0
            authorName = (try? c.decode(String.self, forKey: .authorName)) ?? ""
            resolved = (try? c.decode(Bool.self, forKey: .resolved)) ?? false
        }
    }
    struct TankError: LocalizedError { let code: String; let message: String; var errorDescription: String? { message } }

    // The device token lives in the login keychain.
    var token: String? {
        get {
            var out: AnyObject?
            let q: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: "chat.tank.fcp",
                                    kSecReturnData as String: true]
            guard SecItemCopyMatching(q as CFDictionary, &out) == errSecSuccess, let d = out as? Data else { return nil }
            return String(data: d, encoding: .utf8)
        }
        set {
            let q: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: "chat.tank.fcp"]
            SecItemDelete(q as CFDictionary)
            if let v = newValue {
                var add = q
                add[kSecValueData as String] = Data(v.utf8)
                SecItemAdd(add as CFDictionary, nil)
            }
        }
    }

    func call(_ service: String, _ method: String, _ body: [String: Any]) async throws -> [String: Any] {
        var req = URLRequest(url: baseURL.appendingPathComponent("\(service)/\(method)"))
        req.httpMethod = "POST"
        req.setValue("application/json", forHTTPHeaderField: "Content-Type")
        req.setValue("1", forHTTPHeaderField: "Connect-Protocol-Version")
        if let t = token { req.setValue("Bearer \(t)", forHTTPHeaderField: "Authorization") }
        req.httpBody = try JSONSerialization.data(withJSONObject: body)
        let (data, res) = try await URLSession.shared.data(for: req)
        let json = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any] ?? [:]
        if let http = res as? HTTPURLResponse, http.statusCode >= 400 {
            throw TankError(code: json["code"] as? String ?? "http_\(http.statusCode)", message: json["message"] as? String ?? "TANK answered \(http.statusCode)")
        }
        return json
    }

    func pair(editor: String, name: String, onCode: (PairingCode) -> Void) async throws {
        let start = try await call("tank.capture.v1.CaptureDeviceService", "StartPairing",
                                   ["kind": "DEVICE_KIND_EDITOR", "editor": editor, "name": name])
        onCode(PairingCode(userCode: start["userCode"] as? String ?? "", verificationUrl: start["verificationUrl"] as? String ?? ""))
        let interval = max(1, start["pollIntervalSeconds"] as? Int ?? 5)
        while true {
            try await Task.sleep(nanoseconds: UInt64(interval) * 1_000_000_000)
            let poll = try await call("tank.capture.v1.CaptureDeviceService", "PollPairing",
                                      ["pairingId": start["pairingId"] ?? "", "pollSecret": start["pollSecret"] ?? ""])
            switch poll["state"] as? String {
            case "PAIRING_STATE_APPROVED": token = poll["deviceToken"] as? String; return
            case "PAIRING_STATE_DENIED", "PAIRING_STATE_EXPIRED": throw TankError(code: "pairing", message: "Pairing did not complete")
            default: continue
            }
        }
    }

    func listComments(assetId: String) async throws -> [Comment] {
        let res = try await call("tank.review.v1.ReviewService", "ListComments", ["assetId": assetId])
        let data = try JSONSerialization.data(withJSONObject: res["comments"] ?? [])
        return try JSONDecoder().decode([Comment].self, from: data)
    }

    /// Multipart upload of a render, then a new asset on the source asset's version stack. Returns the new asset id.
    func uploadRender(file: URL, sourceAssetId: String, onProgress: @escaping (Double) -> Void) async throws -> String {
        let media = "tank.files.v1.MediaService"
        let src = (try await call("tank.assets.v1.AssetsService", "GetAsset", ["assetId": sourceAssetId])["asset"] as? [String: Any]) ?? [:]
        let size = (try FileManager.default.attributesOfItem(atPath: file.path)[.size] as? NSNumber)?.int64Value ?? 0
        let up = try await call(media, "CreateMediaUpload", ["workspaceId": src["workspaceId"] ?? "", "channelId": src["channelId"] ?? "",
                                                             "name": file.lastPathComponent, "mime": "video/quicktime", "size": String(size)])
        let fileId = (up["file"] as? [String: Any])?["id"] as? String ?? ""
        let uploadId = up["uploadId"] as? String ?? ""
        let partSize = Int64("\(up["partSize"] ?? 0)") ?? 0
        let partCount = Int("\(up["partCount"] ?? 0)") ?? 0
        let handle = try FileHandle(forReadingFrom: file)
        defer { try? handle.close() }
        for n in 1...max(1, partCount) {
            let signed = try await call(media, "SignMediaParts", ["fileId": fileId, "uploadId": uploadId, "partNumbers": [n]])
            guard let urlString = (signed["partUrls"] as? [String: String])?["\(n)"], let url = URL(string: urlString) else {
                throw TankError(code: "sign", message: "No upload URL for part \(n)")
            }
            try handle.seek(toOffset: UInt64(Int64(n - 1) * partSize))
            let chunk = handle.readData(ofLength: Int(min(partSize, size - Int64(n - 1) * partSize)))
            var put = URLRequest(url: url)
            put.httpMethod = "PUT"
            let (_, res) = try await URLSession.shared.upload(for: put, from: chunk)
            let etag = ((res as? HTTPURLResponse)?.value(forHTTPHeaderField: "ETag") ?? "").trimmingCharacters(in: CharacterSet(charactersIn: "\""))
            _ = try await call(media, "RecordMediaPart", ["fileId": fileId, "uploadId": uploadId,
                                                          "part": ["partNumber": n, "etag": etag, "size": String(chunk.count)]])
            onProgress(Double(n) / Double(partCount))
        }
        _ = try await call(media, "CompleteMediaUpload", ["fileId": fileId, "uploadId": uploadId])
        let asset = try await call("tank.assets.v1.AssetsService", "CreateAsset",
                                   ["fileId": fileId, "channelId": src["channelId"] ?? "", "title": file.lastPathComponent])
        let newId = (asset["asset"] as? [String: Any])?["id"] as? String ?? ""
        _ = try await call("tank.review.v1.ReviewService", "AddVersion", ["assetId": sourceAssetId, "newAssetId": newId])
        return newId
    }
}
