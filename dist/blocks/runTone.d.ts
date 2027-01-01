import { type Run, RunState } from "../contracts/tank/agent/v1/agent_pb.js";
/**
 * Colour family for an agent run's state, shared by web and mobile chips:
 * `running` Cybernetic Purple, `awaiting` Industrial Amber (a human is needed), `done` green,
 * `failed` red (failed / budget exhausted / timed out / approval expired), `cancelled` grey.
 */
export type RunTone = "running" | "awaiting" | "done" | "failed" | "cancelled";
export declare function runTone(state: RunState): RunTone;
/** True once a run can no longer change state. */
export declare function isTerminalRunState(state: RunState): boolean;
/** Plain label for a run state ("ready to check", "checking it live", …). */
export declare function runStateLabel(state: RunState): string;
/** `runStateLabel`, with an expired question said as one rather than as an approval. */
export declare function runLabel(run: Pick<Run, "state"> & {
    status?: string;
}): string;
/** MUI palette key per tone (`secondary` = Cybernetic Purple, `warning` = Industrial Amber). */
export declare const RUN_TONE_MUI_COLOR: Record<RunTone, "secondary" | "warning" | "success" | "error" | "default">;
/** react-native-paper `MD3Colors` slot per tone (`secondary` = purple, `tertiary` = amber); `cancelled` uses the outline. */
export declare const RUN_TONE_PAPER_COLOR: Record<RunTone, "secondary" | "tertiary" | "success" | "error" | "outline">;
/**
 * What the run is doing, as a sentence for the strip above the composer: the state's
 * meaning in a person's words rather than its name ("Waiting for your go to merge").
 */
export declare function runStatusPhrase(state: RunState): string;
/**
 * The line for one run: the control plane's own sentence for a queued run
 * ("Queued: 2 ahead of this in your workspace.", Run.status, which the server computes and
 * keeps current), otherwise `runStatusPhrase(run.state)`. Clients never build the queue
 * sentence or count what is ahead themselves.
 */
export declare function runStatusLine(run: Pick<Run, "state"> & {
    status?: string;
}): string;
