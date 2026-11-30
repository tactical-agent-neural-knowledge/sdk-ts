import { type RichText } from "../contracts/tank/richtext/v1/richtext_pb.js";
/** A gate's expiry in ms, or undefined when it was never set (absent, zero, year 1). */
export declare function gateExpiryMs(t: {
    seconds: bigint;
    nanos: number;
} | undefined): number | undefined;
export type GateView = "decided" | "expired" | "open";
/** Whether an approval prompt is decided, past its expiry with nobody deciding, or open. */
export declare function gateView(value: {
    decided: boolean;
    expiresAt?: {
        seconds: bigint;
        nanos: number;
    } | undefined;
}, nowMs?: number): GateView;
/**
 * Whether an undecided gate is moot: the run that posted its card has ended, and a run that
 * has ended closed every gate it held. Its buttons would act on nothing (tank-team,
 * 2026-11-29: a plan approved at 7:01 still offered Approve and Reject at 7:47).
 */
export declare function gateMoot(value: {
    decided: boolean;
}, cardRunId: string | undefined, isRunEnded: ((runId: string) => boolean) | undefined): boolean;
/** The run a card message belongs to, from its metadata (agent-control's run_id). */
export declare function cardRunId(metadata: {
    [k: string]: unknown;
} | undefined): string | undefined;
/** What an expired gate says in place of its buttons. */
export declare const GATE_EXPIRED = "Expired";
/** The action id of a run's Cancel button (agent-control internal/cards ActionCancel). */
export declare const ACTION_RUN_CANCEL = "run.cancel";
/**
 * Whether a button belongs to a run that has ended and should no longer be offered: a run's
 * Cancel, whose value is the run id, once the host says that run is over.
 */
export declare function endedRunButton(button: {
    actionId: string;
    value: string;
}, isRunEnded: ((runId: string) => boolean) | undefined): boolean;
/** A GitHub address and its short name: "api #386" for a pull request or issue. */
export interface GitHubRef {
    url: string;
    label: string;
}
/** The short name of a GitHub pull request, issue or commit address, or undefined. */
export declare function githubRefLabel(url: string): string | undefined;
/**
 * Text split around the GitHub addresses in it, each as its short name: "Merged
 * https://github.com/o/sdk-ts/pull/199" reads "Merged sdk-ts #199", linked. Trailing
 * sentence punctuation stays text.
 */
export declare function splitGitHubRefs(text: string): Array<string | GitHubRef>;
/**
 * A card's rich text with every GitHub address in a plain text element turned into a link
 * named by its short name. Cards only: a person's own message keeps what they typed.
 */
export declare function withGitHubLinks(rt: RichText | undefined): RichText | undefined;
