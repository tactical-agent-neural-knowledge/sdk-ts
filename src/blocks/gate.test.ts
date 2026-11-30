import { timestampFromMs } from "@bufbuild/protobuf/wkt";
import { describe, expect, it } from "vitest";
import {
  cardRunId,
  endedRunButton,
  gateExpiryMs,
  gateMoot,
  gateView,
  githubRefLabel,
  splitGitHubRefs,
  withGitHubLinks,
} from "./gate.js";
import { richText } from "./richtext.js";

// tank-team, 2026-11-29: "expires Sunday, January 2, 0001 7:03 PM" under Approve and Reject on
// a plan approved minutes before, a Cancel under a finished run, and raw GitHub addresses.
describe("gates", () => {
  it("an expiry that was never set is no expiry", () => {
    expect(gateExpiryMs(undefined)).toBeUndefined();
    expect(gateExpiryMs({ seconds: 0n, nanos: 0 })).toBeUndefined();
    // Go's zero time.Time on the wire: 0001-01-01T00:00:00Z.
    expect(gateExpiryMs({ seconds: -62135596800n, nanos: 0 })).toBeUndefined();
    const at = Date.UTC(2026, 11, 7);
    expect(gateExpiryMs(timestampFromMs(at))).toBe(at);
  });

  it("decided, expired and open", () => {
    const now = Date.UTC(2026, 10, 30);
    expect(gateView({ decided: true, expiresAt: timestampFromMs(now - 1000) }, now)).toBe("decided");
    expect(gateView({ decided: false, expiresAt: timestampFromMs(now - 1000) }, now)).toBe("expired");
    expect(gateView({ decided: false, expiresAt: timestampFromMs(now + 1000) }, now)).toBe("open");
    expect(gateView({ decided: false, expiresAt: { seconds: -62135596800n, nanos: 0 } }, now)).toBe("open");
  });

  it("a run's Cancel goes once the run has ended, and only that", () => {
    const ended = (id: string) => id === "r1";
    expect(endedRunButton({ actionId: "run.cancel", value: "r1" }, ended)).toBe(true);
    expect(endedRunButton({ actionId: "run.cancel", value: "r2" }, ended)).toBe(false);
    expect(endedRunButton({ actionId: "run.retry", value: "r1" }, ended)).toBe(false);
    expect(endedRunButton({ actionId: "run.cancel", value: "r1" }, undefined)).toBe(false);
  });
});

describe("GitHub addresses", () => {
  it("are named short", () => {
    expect(githubRefLabel("https://github.com/o/api/pull/386")).toBe("api #386");
    expect(githubRefLabel("https://github.com/o/web/issues/2")).toBe("web #2");
    expect(githubRefLabel("https://github.com/o/web/commit/1a2b3c4d5e")).toBe("web 1a2b3c4");
    expect(githubRefLabel("https://github.com/o/web")).toBeUndefined();
    expect(githubRefLabel("https://example.com/o/web/pull/1")).toBeUndefined();
  });

  it("split out of a sentence, its punctuation kept as text", () => {
    expect(
      splitGitHubRefs(
        "Merged https://github.com/o/sdk-ts/pull/199. Still open: https://github.com/o/api/pull/386 (checks failed).",
      ),
    ).toEqual([
      "Merged ",
      { url: "https://github.com/o/sdk-ts/pull/199", label: "sdk-ts #199" },
      ". Still open: ",
      { url: "https://github.com/o/api/pull/386", label: "api #386" },
      " (checks failed).",
    ]);
  });

  it("become links in a card's rich text; text without one is left as it is", () => {
    const rt = richText("Still open: https://github.com/o/api/pull/386 (checks failed).");
    const out = withGitHubLinks(rt);
    const els = out?.blocks[0]?.kind.case === "section" ? out.blocks[0].kind.value.elements : [];
    expect(
      els.map((e) =>
        e.kind.case === "link"
          ? `[${e.kind.value.text}](${e.kind.value.url})`
          : e.kind.case === "text"
            ? e.kind.value.text
            : "",
      ),
    ).toEqual(["Still open: ", "[api #386](https://github.com/o/api/pull/386)", " (checks failed)."]);
    const plain = richText("Merged.");
    expect(withGitHubLinks(plain)).toBe(plain);
  });
});

describe("moot gates", () => {
  it("are undecided gates whose card's run has ended", () => {
    const ended = (id: string) => id === "r1";
    expect(gateMoot({ decided: false }, "r1", ended)).toBe(true);
    expect(gateMoot({ decided: true }, "r1", ended)).toBe(false);
    expect(gateMoot({ decided: false }, "r2", ended)).toBe(false);
    expect(gateMoot({ decided: false }, undefined, ended)).toBe(false);
    expect(cardRunId({ run_id: "385580980462790554", card_type: "plan_card" })).toBe("385580980462790554");
    expect(cardRunId({})).toBeUndefined();
    expect(cardRunId(undefined)).toBeUndefined();
  });
});
