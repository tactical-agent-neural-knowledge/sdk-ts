import { ThemeProvider } from "@mui/material/styles";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { actions, approvalPrompt, blocks, section } from "../blocks/index.js";
import { BlocksView } from "./BlocksView.js";
import { tankTheme } from "./theme.js";

afterEach(cleanup);

const view = (el: React.ReactElement) => render(<ThemeProvider theme={tankTheme}>{el}</ThemeProvider>);

// tank-team, 2026-11-29 7:47 PM: a plan card approved minutes before showed Approve and
// Reject under "expires Sunday, January 2, 0001 7:03 PM", a Cancel under a run that had
// finished, and GitHub addresses printed whole.
describe("an agent card says one true state", () => {
  it("a decided gate shows its line and no buttons", () => {
    view(
      <BlocksView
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
    expect(screen.getByTestId("approval-detail").textContent).toBe("Plan approved automatically");
    expect(screen.queryByRole("button", { name: "Approve" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Reject" })).toBeNull();
  });

  it("an expired gate says Expired, with no buttons", () => {
    view(
      <BlocksView
        blocks={blocks([
          approvalPrompt({ gateId: "g1", kind: "merge", subject: "x", expiresAt: Date.now() - 60_000 }),
        ])}
      />,
    );
    expect(screen.getByTestId("approval-expired").textContent).toBe("Expired");
    expect(screen.queryByRole("button", { name: "Approve" })).toBeNull();
    expect(screen.queryByText(/expires/)).toBeNull();
  });

  it("a gate with no expiry set says nothing about one", () => {
    // The zero time of a Go time.Time, as the plan card carried it.
    const b = blocks([approvalPrompt({ gateId: "g1", kind: "plan", subject: "" })]);
    const p = b.blocks[0]?.kind;
    if (p?.case === "approvalPrompt")
      p.value.expiresAt = { $typeName: "google.protobuf.Timestamp", seconds: -62135596800n, nanos: 0 };
    view(<BlocksView blocks={b} />);
    expect(screen.queryByText(/expires/)).toBeNull();
    expect(screen.queryByText(/0001/)).toBeNull();
    expect(screen.getByRole("button", { name: "Approve" })).toBeTruthy();
  });

  it("a finished run's Cancel is not offered; a working run's is", () => {
    const card = blocks([
      actions([
        { actionId: "run.cancel", text: "Cancel", value: "r1", style: "danger" },
        { actionId: "pr.open", text: "View PR", url: "https://github.com/o/api/pull/386" },
      ]),
    ]);
    const { unmount } = view(<BlocksView blocks={card} isRunEnded={(id) => id === "r1"} />);
    expect(screen.queryByRole("button", { name: "Cancel" })).toBeNull();
    expect(screen.getByText("View PR")).toBeTruthy();
    unmount();
    view(<BlocksView blocks={card} isRunEnded={() => false} />);
    expect(screen.getByRole("button", { name: "Cancel" })).toBeTruthy();
  });

  it("GitHub addresses read as short links", () => {
    view(
      <BlocksView
        blocks={blocks([
          section(
            "Merged https://github.com/o/sdk-ts/pull/199. Still open: https://github.com/o/api/pull/386 (checks failed).",
          ),
        ])}
      />,
    );
    const link = screen.getByRole("link", { name: "api #386" });
    expect(link.getAttribute("href")).toBe("https://github.com/o/api/pull/386");
    expect(screen.getByRole("link", { name: "sdk-ts #199" })).toBeTruthy();
    expect(document.body.textContent).not.toContain("https://");
  });
});

describe("a gate on a run that has ended", () => {
  it("offers nothing: a plan's prompt is gone, a merge keeps only its link", () => {
    const ended = (id: string) => id === "r1";
    const { container, unmount } = view(
      <BlocksView
        blocks={blocks([approvalPrompt({ gateId: "g1", kind: "plan", subject: "" })])}
        cardRunId="r1"
        isRunEnded={ended}
      />,
    );
    expect(screen.queryByRole("button", { name: "Approve" })).toBeNull();
    expect(container.textContent).not.toContain("approval");
    unmount();
    const url = "https://github.com/o/api/pull/386";
    view(
      <BlocksView
        blocks={blocks([approvalPrompt({ gateId: "g2", kind: "merge", subject: url })])}
        cardRunId="r1"
        isRunEnded={ended}
      />,
    );
    expect(screen.queryByRole("button", { name: "Approve" })).toBeNull();
    expect(screen.getByTestId("approval-subject-link").getAttribute("href")).toBe(url);
  });

  it("still asks while its run works", () => {
    view(
      <BlocksView
        blocks={blocks([approvalPrompt({ gateId: "g1", kind: "plan", subject: "" })])}
        cardRunId="r1"
        isRunEnded={() => false}
      />,
    );
    expect(screen.getByRole("button", { name: "Approve" })).toBeTruthy();
  });
});
