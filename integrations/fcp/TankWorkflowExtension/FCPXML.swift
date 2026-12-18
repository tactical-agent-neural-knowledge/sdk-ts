// FCPXML 1.11 markers from comments, the Swift twin of ../fcpxml.js (which is the tested path). Not compiled here.
import Foundation

enum FCPXML {
    struct Rate {
        let num: Int64, den: Int64, base: Int64, drop: Bool
        init(_ fps: String) {
            switch fps {
            case "23.976": (num, den, base, drop) = (24000, 1001, 24, false)
            case "29.97": (num, den, base, drop) = (30000, 1001, 30, true)
            case "59.94": (num, den, base, drop) = (60000, 1001, 60, true)
            default: let n = Int64(fps) ?? 24; (num, den, base, drop) = (n, 1, n, false)
            }
        }
        func frames(ms: Int64) -> Int64 { Int64((Double(ms) * Double(num) / Double(den * 1000)).rounded()) }
        func time(_ frames: Int64) -> String { frames == 0 ? "0s" : "\(frames * den)/\(num)s" }
        func smpte(ms: Int64) -> String {
            var f = frames(ms: ms)
            if drop {
                let d = base / 15, per10 = base * 600 - d * 9, perMin = base * 60 - d
                let tens = f / per10, rem = f % per10
                f += d * 9 * tens + (rem > d ? d * ((rem - d) / perMin) : 0)
            }
            let s = f / base
            return String(format: "%02lld:%02lld:%02lld%@%02lld", s / 3600, (s / 60) % 60, s % 60, drop ? ";" : ":", f % base)
        }
    }

    static func esc(_ s: String) -> String {
        s.replacingOccurrences(of: "&", with: "&amp;").replacingOccurrences(of: "<", with: "&lt;")
            .replacingOccurrences(of: ">", with: "&gt;").replacingOccurrences(of: "\"", with: "&quot;")
            .replacingOccurrences(of: "\n", with: "&#10;")
    }

    static func build(comments: [TankClient.Comment], rate r: Rate, name: String) -> String {
        let tops = comments.filter { $0.parentId.isEmpty }.sorted { $0.timecodeMs < $1.timecodeMs }
        let dur = max(1, r.frames(ms: (tops.map { max($0.endMs, $0.timecodeMs) }.max() ?? 0) + 1000))
        let markers = tops.map { c -> String in
            let start = r.frames(ms: c.timecodeMs)
            let len = c.endMs > c.timecodeMs ? max(1, r.frames(ms: c.endMs) - start) : 1
            let at = "start=\"\(r.time(start))\" duration=\"\(r.time(len))\""
            if c.body.hasPrefix("Chapter:") {
                let v = c.body.dropFirst("Chapter:".count).trimmingCharacters(in: .whitespaces)
                return "            <chapter-marker \(at) value=\"\(esc(v))\" posterOffset=\"0s\"/>"
            }
            let who = c.authorName.isEmpty ? "" : "\(c.authorName): "
            let first = c.body.split(separator: "\n").first.map(String.init) ?? ""
            return "            <marker \(at) value=\"\(esc(who + first))\"\(c.resolved ? " completed=\"1\"" : "") note=\"\(esc(c.body + "\ntank:" + c.id))\"/>"
        }
        return """
        <?xml version="1.0" encoding="UTF-8"?>
        <!DOCTYPE fcpxml>
        <fcpxml version="1.11">
          <resources>
            <format id="r1" frameDuration="\(r.time(1))" width="1920" height="1080"/>
            <asset id="r2" name="\(esc(name))" start="0s" duration="\(r.time(dur))" hasVideo="1" format="r1"/>
          </resources>
          <library><event name="TANK Review"><project name="\(esc(name))">
            <sequence format="r1" duration="\(r.time(dur))" tcStart="0s" tcFormat="\(r.drop ? "DF" : "NDF")"><spine>
              <asset-clip ref="r2" offset="0s" name="\(esc(name))" start="0s" duration="\(r.time(dur))" format="r1">
        \(markers.joined(separator: "\n"))
              </asset-clip>
            </spine></sequence>
          </project></event></library>
        </fcpxml>
        """
    }
}
