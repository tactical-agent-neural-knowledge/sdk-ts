import io
import json
import os
import tempfile
import unittest

import tank_markers as tm


class FakeResponse(io.BytesIO):
    def __init__(self, body=b"", headers=None):
        io.BytesIO.__init__(self, body)
        self.headers = headers or {}

    def __enter__(self):
        return self

    def __exit__(self, *a):
        return False


class Opener:
    """Answers Connect calls from a table and records each request."""

    def __init__(self, answers):
        self.answers = answers
        self.calls = []
        self.puts = []

    def __call__(self, req):
        if req.get_method() == "PUT":
            self.puts.append((req.full_url, len(req.data)))
            return FakeResponse(headers={"ETag": '"e%d"' % len(self.puts)})
        method = req.full_url.rsplit("/", 1)[1]
        body = json.loads(req.data.decode())
        self.calls.append((method, body, req.get_header("Authorization")))
        out = self.answers[method]
        return FakeResponse(json.dumps(out(body) if callable(out) else out).encode())


class Timecode(unittest.TestCase):
    def test_rates_and_round_trips(self):
        for fps in ("23.976", "24", "25", "29.97", "30", "50", "59.94", "60"):
            r = tm.rate(fps)
            for f in (0, 1, 1799, 1800, 3600, 17982, 107892, 215784):
                self.assertEqual(tm.smpte_to_frames(tm.frames_to_smpte(f, r), r), f, (fps, f))
                self.assertEqual(tm.ms_to_frames(tm.frames_to_ms(f, r), r), f, (fps, f))

    def test_drop_frame_labels(self):
        df = tm.rate("29.97")
        self.assertEqual(tm.frames_to_smpte(1800, df), "00:01:00;02")
        self.assertEqual(tm.frames_to_smpte(17982, df), "00:10:00;00")
        self.assertEqual(tm.frames_to_smpte(1800, tm.rate("29.97", drop=False)), "00:01:00:00")
        self.assertEqual(tm.frames_to_smpte(3600, tm.rate("59.94")), "00:01:00;04")
        self.assertEqual(tm.frames_to_smpte(86400, tm.rate("23.976")), "01:00:00:00")
        self.assertRaises(ValueError, tm.smpte_to_frames, "00:00:00:25", tm.rate(25))
        self.assertRaises(ValueError, tm.rate, "12")


class Markers(unittest.TestCase):
    comments = [
        {"id": "a", "body": "Flash", "timecodeMs": "60060", "authorName": "Ana"},
        {"id": "b", "body": "Done", "timecodeMs": "1000", "resolved": True},
        {"id": "c", "body": "Music", "timecodeMs": "1001", "endMs": "3003"},
        {"id": "r", "parentId": "a", "body": "Agreed", "authorName": "Ben"},
    ]

    def test_comments_to_markers(self):
        ms = tm.comments_to_markers(self.comments, tm.rate("29.97"))
        self.assertEqual([(m["frame"], m["color"], m["duration"], m["customData"]) for m in ms],
                         [(30, "Blue", 60, "tank:c"), (1800, "Red", 1, "tank:a")])
        self.assertEqual(ms[1]["note"], "Flash\n- Ben: Agreed")
        self.assertEqual(len(tm.comments_to_markers(self.comments, tm.rate(25), include_resolved=True)), 3)

    def test_markers_to_comments_skips_tank_markers(self):
        markers = {
            1800.0: {"name": "Ana", "note": "Flash", "duration": 1, "customData": "tank:a"},
            300.0: {"name": "Grade", "note": "warmer", "duration": 1, "customData": ""},
            10: {"name": "", "note": "", "duration": 5, "customData": ""},
        }
        self.assertEqual(tm.markers_to_comments(markers, tm.rate("29.97"), "asset"), [
            {"assetId": "asset", "body": "Marker", "timecodeMs": "334", "endMs": "501"},
            {"assetId": "asset", "body": "Grade: warmer", "timecodeMs": "10010"},
        ])
        self.assertEqual(tm.existing_comment_ids(markers), {"a"})

    def test_part_ranges(self):
        self.assertEqual(tm.part_ranges(25, 10, 3), [(1, 0, 10), (2, 10, 20), (3, 20, 25)])


class Api(unittest.TestCase):
    def test_pair_polls_until_approved(self):
        polls = iter([{"state": "PAIRING_STATE_PENDING"},
                      {"state": "PAIRING_STATE_APPROVED", "deviceToken": "tok", "device": {"id": "d"}}])
        op = Opener({
            "StartPairing": {"pairingId": "p", "pollSecret": "s", "userCode": "AB-12",
                             "verificationUrl": "https://app.tank.chat/pair", "pollIntervalSeconds": 2},
            "PollPairing": lambda b: next(polls),
        })
        said, slept = [], []
        state = tm.pair({}, sleep=slept.append, out=said.append, opener=op)
        self.assertEqual(state["token"], "tok")
        self.assertEqual(slept, [2, 2])
        self.assertIn("AB-12", said[0])
        self.assertEqual(op.calls[0][1], {"kind": "DEVICE_KIND_EDITOR", "editor": "resolve", "name": "DaVinci Resolve script"})
        self.assertIsNone(op.calls[0][2])

    def test_upload_file_adds_a_version(self):
        op = Opener({
            "GetAsset": {"asset": {"id": "src", "workspaceId": "w", "channelId": "c"}},
            "CreateMediaUpload": {"file": {"id": "f"}, "uploadId": "u", "partSize": "10", "partCount": 3},
            "SignMediaParts": lambda b: {"partUrls": {str(n): "https://s3.example/%d" % n for n in b["partNumbers"]}},
            "RecordMediaPart": {},
            "CompleteMediaUpload": {},
            "CreateAsset": {"asset": {"id": "new"}},
            "AddVersion": {"stack": {"versions": [{}, {}]}},
        })
        with tempfile.NamedTemporaryFile(suffix=".mov", delete=False) as f:
            f.write(b"x" * 25)
        try:
            new_id, stack = tm.upload_file(f.name, "src", "tok", opener=op)
        finally:
            os.unlink(f.name)
        self.assertEqual(new_id, "new")
        self.assertEqual(op.puts, [("https://s3.example/1", 10), ("https://s3.example/2", 10), ("https://s3.example/3", 5)])
        methods = [c[0] for c in op.calls]
        self.assertEqual(methods, ["GetAsset", "CreateMediaUpload", "SignMediaParts", "RecordMediaPart", "RecordMediaPart",
                                   "RecordMediaPart", "CompleteMediaUpload", "CreateAsset", "AddVersion"])
        self.assertTrue(all(c[2] == "Bearer tok" for c in op.calls))
        self.assertEqual(op.calls[1][1]["mime"], "video/quicktime")
        self.assertEqual(op.calls[5][1]["part"], {"partNumber": 3, "etag": "e3", "size": "5"})
        self.assertEqual(op.calls[-1][1], {"assetId": "src", "newAssetId": "new"})

    def test_connect_error(self):
        import urllib.error

        def opener(req):
            raise urllib.error.HTTPError(req.full_url, 403, "Forbidden", {},
                                         io.BytesIO(b'{"code":"permission_denied","message":"no"}'))
        with self.assertRaises(tm.TankError) as ctx:
            tm.call(tm.REVIEW, "ListComments", {}, token="t", opener=opener)
        self.assertEqual(ctx.exception.code, "permission_denied")


if __name__ == "__main__":
    unittest.main()
