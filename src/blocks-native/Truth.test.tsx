import { act, create, type ReactTestInstance, type ReactTestRenderer } from "react-test-renderer";
import { afterEach, describe, expect, it } from "vitest";
import { actions, approvalPrompt, blocks, section } from "../blocks/index.js";
import { BlocksViewNative } from "./BlocksViewNative.js";

let tree: ReactTestRenderer | undefined;
function render(el: React.ReactElement): ReactTestRenderer {
  act(() => {
    tree = create(el);
  });
  return tree!;
}
const ids = (root: ReactTestInstance, id: string) =>
  root.findAll((n) => typeof n.type === "string" && n.props.testID === id);
const textOf = (inst: ReactTestInstance): string =>
  inst.children.map((c) => (typeof c === "string" ? c : textOf(c))).join("");
afterEach(() => {
  act(() => tree?.unmount());
  tree = undefined;
});

// The phone, the same as the web (tank-team, 2026-11-29).
describe("an agent card says one true state on the phone", () => {
  it("a decided gate shows its line and no buttons", () => {
    const r = render(
      <BlocksViewNative
        blocks={blocks([
          approvalPrompt({
            gateId: "g1",
            kind: "plan",
            subject: "",
            decided: true,
            decision: "approved",
            detail: "Plan approved automatically",
          }),
        ])}
      />,
    );
    expect(textOf(r.root)).toContain("Plan approved automatically");
    expect(ids(r.root, "action-approve")).toHaveLength(0);
    expect(ids(r.root, "action-reject")).toHaveLength(0);
  });

  it("an expired gate says Expired, with no buttons", () => {
    const r = render(
      <BlocksViewNative
        blocks={blocks([
          approvalPrompt({ gateId: "g1", kind: "merge", subject: "x", expiresAt: Date.now() - 60_000 }),
        ])}
      />,
    );
    expect(textOf(ids(r.root, "approval-expired")[0]!)).toBe("Expired");
    expect(ids(r.root, "action-approve")).toHaveLength(0);
    expect(textOf(r.root)).not.toContain("expires");
  });

  it("a gate with no expiry set says nothing about one", () => {
    const b = blocks([approvalPrompt({ gateId: "g1", kind: "plan", subject: "" })]);
    const p = b.blocks[0]?.kind;
    if (p?.case === "approvalPrompt")
      p.value.expiresAt = { $typeName: "google.protobuf.Timestamp", seconds: -62135596800n, nanos: 0 };
    const r = render(<BlocksViewNative blocks={b} />);
    expect(textOf(r.root)).not.toContain("expires");
    expect(textOf(r.root)).not.toContain("0001");
    expect(ids(r.root, "action-approve")).toHaveLength(1);
  });

  it("a finished run's Cancel is not offered; a working run's is", () => {
    const card = blocks([
      actions([{ actionId: "run.cancel", text: "Cancel", value: "r1", style: "danger" }]),
    ]);
    let r = render(<BlocksViewNative blocks={card} isRunEnded={(id) => id === "r1"} />);
    expect(textOf(r.root)).not.toContain("Cancel");
    act(() => tree?.unmount());
    r = render(<BlocksViewNative blocks={card} isRunEnded={() => false} />);
    expect(textOf(r.root)).toContain("Cancel");
  });

  it("GitHub addresses read as short links", () => {
    const r = render(
      <BlocksViewNative
        blocks={blocks([
          section(
            "Merged https://github.com/o/sdk-ts/pull/199. Still open: https://github.com/o/api/pull/386 (checks failed).",
          ),
        ])}
      />,
    );
    const t = textOf(r.root);
    expect(t).toContain("Merged sdk-ts #199. Still open: api #386 (checks failed).");
    expect(t).not.toContain("https://");
    expect(
      r.root.findAll((n) => typeof n.type === "string" && n.props.accessibilityRole === "link").length,
    ).toBeGreaterThanOrEqual(2);
  });
});

describe("a gate on a run that has ended, on the phone", () => {
  it("offers nothing", () => {
    const r = render(
      <BlocksViewNative
        blocks={blocks([approvalPrompt({ gateId: "g1", kind: "plan", subject: "" })])}
        cardRunId="r1"
        isRunEnded={(id) => id === "r1"}
      />,
    );
    expect(ids(r.root, "action-approve")).toHaveLength(0);
    expect(textOf(r.root)).not.toContain("approval");
  });
});
