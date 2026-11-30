import { create } from "@bufbuild/protobuf";
import {
  type RichText,
  RichTextBlockSchema,
  type RichTextElement,
  RichTextElementSchema,
  RichTextSchema,
  RichTextSectionSchema,
} from "../contracts/tank/richtext/v1/richtext_pb.js";

/**
 * What an approval card may still offer, decided in one place for both apps.
 *
 * tank-team, 2026-11-29: a plan approved minutes earlier was drawn again with Approve and
 * Reject under "expires Sunday, January 2, 0001" (the zero time of a gate nobody had set),
 * and a Cancel button stayed under a run that had finished. A decided gate shows its line;
 * a gate whose expiry has passed shows that it expired; an expiry that was never set shows
 * nothing; and a run's own buttons go once the run has ended.
 */

/** Anything before 2001 is not a time a gate was given: year 1 and the epoch are unset. */
const EARLIEST_MS = Date.UTC(2001, 0, 1);

/** A gate's expiry in ms, or undefined when it was never set (absent, zero, year 1). */
export function gateExpiryMs(t: { seconds: bigint; nanos: number } | undefined): number | undefined {
  if (!t) return undefined;
  const ms = Number(t.seconds) * 1000 + Math.floor(t.nanos / 1e6);
  return Number.isFinite(ms) && ms >= EARLIEST_MS ? ms : undefined;
}

export type GateView = "decided" | "expired" | "open";

/** Whether an approval prompt is decided, past its expiry with nobody deciding, or open. */
export function gateView(
  value: { decided: boolean; expiresAt?: { seconds: bigint; nanos: number } | undefined },
  nowMs: number = Date.now(),
): GateView {
  if (value.decided) return "decided";
  const exp = gateExpiryMs(value.expiresAt);
  if (exp !== undefined && exp <= nowMs) return "expired";
  return "open";
}

/**
 * Whether an undecided gate is moot: the run that posted its card has ended, and a run that
 * has ended closed every gate it held. Its buttons would act on nothing (tank-team,
 * 2026-11-29: a plan approved at 7:01 still offered Approve and Reject at 7:47).
 */
export function gateMoot(
  value: { decided: boolean },
  cardRunId: string | undefined,
  isRunEnded: ((runId: string) => boolean) | undefined,
): boolean {
  return !value.decided && !!cardRunId && isRunEnded?.(cardRunId) === true;
}

/** The run a card message belongs to, from its metadata (agent-control's run_id). */
export function cardRunId(metadata: { [k: string]: unknown } | undefined): string | undefined {
  const id = metadata?.run_id;
  return typeof id === "string" && id !== "" ? id : undefined;
}

/** What an expired gate says in place of its buttons. */
export const GATE_EXPIRED = "Expired";

/** The action id of a run's Cancel button (agent-control internal/cards ActionCancel). */
export const ACTION_RUN_CANCEL = "run.cancel";

/**
 * Whether a button belongs to a run that has ended and should no longer be offered: a run's
 * Cancel, whose value is the run id, once the host says that run is over.
 */
export function endedRunButton(
  button: { actionId: string; value: string },
  isRunEnded: ((runId: string) => boolean) | undefined,
): boolean {
  return button.actionId === ACTION_RUN_CANCEL && button.value !== "" && isRunEnded?.(button.value) === true;
}

/** A GitHub address and its short name: "api #386" for a pull request or issue. */
export interface GitHubRef {
  url: string;
  label: string;
}

const GITHUB_REF =
  /https:\/\/github\.com\/[A-Za-z0-9_.-]+\/([A-Za-z0-9_.-]+)\/(pull|issues|commit)\/([0-9A-Za-z]+)[^\s)]*/g;

/** The short name of a GitHub pull request, issue or commit address, or undefined. */
export function githubRefLabel(url: string): string | undefined {
  const m = new RegExp(`^${GITHUB_REF.source}$`).exec(url);
  if (!m) return undefined;
  const [, repo, kind, id] = m;
  return kind === "commit" ? `${repo} ${(id ?? "").slice(0, 7)}` : `${repo} #${id}`;
}

/**
 * Text split around the GitHub addresses in it, each as its short name: "Merged
 * https://github.com/o/sdk-ts/pull/199" reads "Merged sdk-ts #199", linked. Trailing
 * sentence punctuation stays text.
 */
export function splitGitHubRefs(text: string): Array<string | GitHubRef> {
  const out: Array<string | GitHubRef> = [];
  let at = 0;
  for (const m of text.matchAll(GITHUB_REF)) {
    const raw = m[0];
    const url = raw.replace(/[.,;:]+$/, "");
    const label = githubRefLabel(url);
    const start = m.index ?? 0;
    if (!label) continue;
    if (start > at) out.push(text.slice(at, start));
    out.push({ url, label });
    at = start + url.length;
  }
  if (at < text.length) out.push(text.slice(at));
  return out;
}

/**
 * A card's rich text with every GitHub address in a plain text element turned into a link
 * named by its short name. Cards only: a person's own message keeps what they typed.
 */
export function withGitHubLinks(rt: RichText | undefined): RichText | undefined {
  if (!rt) return rt;
  let changed = false;
  const blocks = rt.blocks.map((b) => {
    if (b.kind.case !== "section") return b;
    const elements: RichTextElement[] = [];
    for (const e of b.kind.value.elements) {
      if (
        e.kind.case !== "text" ||
        e.kind.value.style?.code ||
        !e.kind.value.text.includes("https://github.com/")
      ) {
        elements.push(e);
        continue;
      }
      const style = e.kind.value.style;
      for (const part of splitGitHubRefs(e.kind.value.text)) {
        if (typeof part === "string") {
          elements.push(
            create(RichTextElementSchema, { kind: { case: "text", value: { text: part, style } } }),
          );
        } else {
          changed = true;
          elements.push(
            create(RichTextElementSchema, {
              kind: { case: "link", value: { url: part.url, text: part.label, style } },
            }),
          );
        }
      }
    }
    return create(RichTextBlockSchema, {
      kind: { case: "section", value: create(RichTextSectionSchema, { elements }) },
    });
  });
  return changed ? create(RichTextSchema, { blocks }) : rt;
}
