"""TANK Review for DaVinci Resolve's Scripts menu (Workspace > Scripts > tank_markers).

Pulls the linked Library asset's comments onto the current timeline as markers, pushes the editor's own
markers back as comments, and uploads the last finished render as a new version. Standard library only;
Resolve provides DaVinciResolveScript (or a `resolve` global when run from its console).

    python3 tank_markers.py pair                 # pair with TANK (shows a code to enter)
    python3 tank_markers.py link <asset-id>      # link the current timeline to a Library asset
    python3 tank_markers.py pull | push | upload
"""

import json
import math
import os
import re
import sys
import time
import urllib.error
import urllib.request

BASE_URL = os.environ.get("TANK_API_URL", "https://api.tank.chat")
STATE_FILE = os.path.join(os.path.expanduser("~"), ".tank", "resolve-script.json")
TAG = "tank:"

# exact rate num/den, SMPTE label base, drop-frame
RATES = {
    "23.976": (24000, 1001, 24, False),
    "24": (24, 1, 24, False),
    "25": (25, 1, 25, False),
    "29.97": (30000, 1001, 30, True),
    "29.97ndf": (30000, 1001, 30, False),
    "30": (30, 1, 30, False),
    "50": (50, 1, 50, False),
    "59.94": (60000, 1001, 60, True),
    "59.94ndf": (60000, 1001, 60, False),
    "60": (60, 1, 60, False),
}


# ---- timecode (pure) ----

def rate(fps, drop=True):
    key = str(fps).replace(" DF", "").strip()
    try:
        f = float(key)
    except ValueError:
        raise ValueError("unsupported frame rate %s" % fps)
    for k in ("23.976", "29.97", "59.94"):
        if abs(f - float(k)) < 0.01:
            return RATES[k if drop or k == "23.976" else k + "ndf"]
    if abs(f - round(f)) < 0.001 and str(int(round(f))) in RATES:
        return RATES[str(int(round(f)))]
    raise ValueError("unsupported frame rate %s" % fps)


def _round(x):
    return int(math.floor(x + 0.5))


def ms_to_frames(ms, r):
    num, den = r[0], r[1]
    return _round(ms * num / (den * 1000.0))


def frames_to_ms(frames, r):
    num, den = r[0], r[1]
    return _round(frames * den * 1000.0 / num)


def frames_to_smpte(frames, r):
    base, drop = r[2], r[3]
    f = max(0, int(frames))
    if drop:
        dropped = base // 15
        per10 = base * 600 - dropped * 9
        per_min = base * 60 - dropped
        tens, rem = divmod(f, per10)
        f += dropped * 9 * tens + (dropped * ((rem - dropped) // per_min) if rem > dropped else 0)
    ff = f % base
    secs = f // base
    sep = ";" if drop else ":"
    return "%02d:%02d:%02d%s%02d" % (secs // 3600, (secs // 60) % 60, secs % 60, sep, ff)


def smpte_to_frames(tc, r):
    base, drop = r[2], r[3]
    m = re.match(r"^(\d{1,2})[:;.](\d{2})[:;.](\d{2})[:;.,](\d{2,3})$", str(tc).strip())
    if not m:
        raise ValueError("not a timecode: %s" % tc)
    hh, mm, ss, ff = (int(x) for x in m.groups())
    if mm > 59 or ss > 59 or ff >= base:
        raise ValueError("timecode out of range: %s" % tc)
    frames = (hh * 3600 + mm * 60 + ss) * base + ff
    if drop:
        total = hh * 60 + mm
        frames -= (base // 15) * (total - total // 10)
    return frames


# ---- comments and markers (pure) ----

def comment_color(c):
    if c.get("resolved"):
        return "Green"
    if int(c.get("endMs") or 0) > int(c.get("timecodeMs") or 0):
        return "Blue"
    return "Red"


def comments_to_markers(comments, r, include_resolved=False):
    """Top-level comments as Resolve markers keyed by frame; replies are folded into the note."""
    replies = {}
    for c in comments:
        if c.get("parentId"):
            replies.setdefault(c["parentId"], []).append(c)
    out = []
    tops = [c for c in comments if not c.get("parentId") and (include_resolved or not c.get("resolved"))]
    for c in sorted(tops, key=lambda c: int(c.get("timecodeMs") or 0)):
        start, end = int(c.get("timecodeMs") or 0), int(c.get("endMs") or 0)
        frame = ms_to_frames(start, r)
        dur = max(1, ms_to_frames(end, r) - frame) if end > start else 1
        note = c.get("body", "") + "".join(
            "\n- %s: %s" % (x.get("authorName") or "reply", x.get("body", "")) for x in replies.get(c["id"], [])
        )
        out.append({
            "frame": frame,
            "color": comment_color(c),
            "name": c.get("authorName") or "TANK",
            "note": note,
            "duration": dur,
            "customData": TAG + c["id"],
        })
    return out


def existing_comment_ids(markers):
    """Comment ids already on the timeline, from Resolve's GetMarkers() dict."""
    ids = set()
    for m in markers.values():
        cd = m.get("customData") or ""
        if cd.startswith(TAG):
            ids.add(cd[len(TAG):])
    return ids


def markers_to_comments(markers, r, asset_id):
    """AddComment requests for markers the editor added (not ones TANK wrote)."""
    out = []
    for frame in sorted(markers, key=lambda k: int(float(k))):
        m = markers[frame]
        if (m.get("customData") or "").startswith(TAG):
            continue
        body = ": ".join(s for s in (m.get("name", "").strip(), m.get("note", "").strip()) if s) or "Marker"
        f = int(float(frame))
        req = {"assetId": asset_id, "body": body, "timecodeMs": str(frames_to_ms(f, r))}
        dur = int(m.get("duration") or 1)
        if dur > 1:
            req["endMs"] = str(frames_to_ms(f + dur, r))
        out.append(req)
    return out


def part_ranges(size, part_size, part_count):
    return [(n, (n - 1) * part_size, min(size, n * part_size)) for n in range(1, part_count + 1)]


# ---- TANK over Connect ----

class TankError(Exception):
    def __init__(self, code, message):
        Exception.__init__(self, "%s: %s" % (code, message))
        self.code = code


def load_state(path=STATE_FILE):
    try:
        with open(path) as f:
            return json.load(f)
    except (IOError, ValueError):
        return {}


def save_state(state, path=STATE_FILE):
    d = os.path.dirname(path)
    if not os.path.isdir(d):
        os.makedirs(d)
    with open(path, "w") as f:
        json.dump(state, f, indent=2)
    os.chmod(path, 0o600)


def call(service, method, body, token=None, base_url=BASE_URL, opener=urllib.request.urlopen):
    req = urllib.request.Request(
        "%s/%s/%s" % (base_url.rstrip("/"), service, method),
        data=json.dumps(body).encode("utf-8"),
        method="POST",
        headers={"Content-Type": "application/json", "Connect-Protocol-Version": "1"},
    )
    if token:
        req.add_header("Authorization", "Bearer " + token)
    try:
        with opener(req) as res:
            text = res.read().decode("utf-8")
            return json.loads(text) if text else {}
    except urllib.error.HTTPError as e:
        try:
            err = json.loads(e.read().decode("utf-8"))
        except ValueError:
            err = {}
        raise TankError(err.get("code", "http_%d" % e.code), err.get("message", e.reason))


REVIEW = "tank.review.v1.ReviewService"
MEDIA = "tank.files.v1.MediaService"
ASSETS = "tank.assets.v1.AssetsService"
CAPTURE = "tank.capture.v1.CaptureDeviceService"


def pair(state, sleep=time.sleep, out=print, **kw):
    start = call(CAPTURE, "StartPairing", {"kind": "DEVICE_KIND_EDITOR", "editor": "resolve", "name": "DaVinci Resolve script"}, **kw)
    out("Open %s and enter %s" % (start.get("verificationUrl"), start.get("userCode")))
    while True:
        sleep(max(1, start.get("pollIntervalSeconds") or 5))
        poll = call(CAPTURE, "PollPairing", {"pairingId": start["pairingId"], "pollSecret": start["pollSecret"]}, **kw)
        s = poll.get("state", "PAIRING_STATE_PENDING")
        if s == "PAIRING_STATE_APPROVED":
            state["token"] = poll["deviceToken"]
            state["device"] = poll.get("device", {})
            return state
        if s in ("PAIRING_STATE_DENIED", "PAIRING_STATE_EXPIRED"):
            raise TankError(s, "pairing did not complete")


def upload_file(path, source_asset_id, token, opener=urllib.request.urlopen, **kw):
    """Multipart upload of a file, then a new asset added to the source asset's version stack."""
    kw = dict(kw, token=token, opener=opener)
    size = os.path.getsize(path)
    name = os.path.basename(path)
    src = call(ASSETS, "GetAsset", {"assetId": source_asset_id}, **kw).get("asset", {})
    ext = os.path.splitext(name)[1].lower()
    mime = {".mov": "video/quicktime", ".mxf": "application/mxf"}.get(ext, "video/mp4")
    up = call(MEDIA, "CreateMediaUpload", {"workspaceId": src.get("workspaceId", ""), "channelId": src.get("channelId", ""),
                                           "name": name, "mime": mime, "size": str(size)}, **kw)
    file_id, upload_id = up["file"]["id"], up["uploadId"]
    ranges = part_ranges(size, int(up["partSize"]), int(up["partCount"]))
    with open(path, "rb") as f:
        for i in range(0, len(ranges), 16):
            batch = ranges[i:i + 16]
            urls = call(MEDIA, "SignMediaParts", {"fileId": file_id, "uploadId": upload_id,
                                                  "partNumbers": [n for n, _, _ in batch]}, **kw).get("partUrls", {})
            for n, start, end in batch:
                f.seek(start)
                put = urllib.request.Request(urls[str(n)], data=f.read(end - start), method="PUT")
                with opener(put) as res:
                    etag = (res.headers.get("ETag") or "").strip('"')
                call(MEDIA, "RecordMediaPart", {"fileId": file_id, "uploadId": upload_id,
                                                "part": {"partNumber": n, "etag": etag, "size": str(end - start)}}, **kw)
    call(MEDIA, "CompleteMediaUpload", {"fileId": file_id, "uploadId": upload_id}, **kw)
    asset = call(ASSETS, "CreateAsset", {"fileId": file_id, "channelId": src.get("channelId", ""), "title": name}, **kw)["asset"]
    stack = call(REVIEW, "AddVersion", {"assetId": source_asset_id, "newAssetId": asset["id"]}, **kw).get("stack", {})
    return asset["id"], stack


# ---- Resolve ----

def get_resolve():
    g = globals().get("resolve")
    if g:
        return g
    try:
        import DaVinciResolveScript as dvr  # noqa: N813, provided by Resolve
    except ImportError:
        sys.exit("Run this from Resolve's Scripts menu, or put DaVinciResolveScript on PYTHONPATH")
    return dvr.scriptapp("Resolve")


def timeline_rate(timeline):
    drop = str(timeline.GetSetting("timelineDropFrameTimecode")) == "1"
    return rate(timeline.GetSetting("timelineFrameRate"), drop)


def last_render(project):
    jobs = [j for j in (project.GetRenderJobList() or [])
            if (project.GetRenderJobStatus(j["JobId"]) or {}).get("JobStatus") == "Complete"]
    if not jobs:
        raise SystemExit("No finished render on the Deliver page")
    j = jobs[-1]
    return os.path.join(j["TargetDir"], j["OutputFilename"])


def main(argv):
    state = load_state()
    cmd = argv[1] if len(argv) > 1 else "pull"
    if cmd == "pair":
        save_state(pair(state))
        return print("Paired")
    if not state.get("token"):
        sys.exit("Pair first: python3 tank_markers.py pair")
    token = state["token"]
    project = get_resolve().GetProjectManager().GetCurrentProject()
    timeline = project.GetCurrentTimeline()
    if not timeline:
        sys.exit("Open a timeline first")
    links = state.setdefault("links", {})
    if cmd == "link":
        links[timeline.GetUniqueId()] = argv[2]
        save_state(state)
        return print("Linked %s to %s" % (timeline.GetName(), argv[2]))
    asset_id = links.get(timeline.GetUniqueId())
    if not asset_id:
        sys.exit("Link this timeline first: python3 tank_markers.py link <asset-id>")
    r = timeline_rate(timeline)
    if cmd == "pull":
        comments = call(REVIEW, "ListComments", {"assetId": asset_id}, token=token).get("comments", [])
        have = existing_comment_ids(timeline.GetMarkers() or {})
        added = 0
        for m in comments_to_markers(comments, r):
            if m["customData"][len(TAG):] in have:
                continue
            if timeline.AddMarker(m["frame"], m["color"], m["name"], m["note"], m["duration"], m["customData"]):
                added += 1
        print("%d markers added" % added)
    elif cmd == "push":
        reqs = markers_to_comments(timeline.GetMarkers() or {}, r, asset_id)
        for req in reqs:
            call(REVIEW, "AddComment", req, token=token)
        print("%d markers sent as comments" % len(reqs))
    elif cmd == "upload":
        new_id, stack = upload_file(last_render(project), asset_id, token)
        links[timeline.GetUniqueId()] = new_id
        save_state(state)
        print("Uploaded as version %d" % len(stack.get("versions", [])))
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main(sys.argv)
