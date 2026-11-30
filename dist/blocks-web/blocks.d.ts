import { type ReactNode } from "react";
import { type PlanFileActions } from "../blocks/plan.js";
import type { Actions, ApprovalPrompt, Button as ButtonMsg, CiStatus, Context, DiffPreview, FilePreview, GuardrailCheck, Header, PlanCard, Section, StatusCard, ToolLog } from "../contracts/tank/blocks/v1/blocks_pb.js";
import { type RichTextViewProps } from "./RichTextView.js";
/** Posted when a user interacts with a block; pair with `TankClient.postBlockAction`. */
export interface BlockActionEvent {
    blockId: string;
    actionId: string;
    value: string;
}
export interface BlockContext extends Pick<RichTextViewProps, "resolveUser" | "resolveChannel"> {
    blockId: string;
    onAction?: (action: BlockActionEvent) => void;
    /** Format a timestamp (ms) for display. Default: locale time. */
    formatTime?: (ms: number) => string;
    /** Download and Add to Atlas on a plan card; each button shows only when its action is given. */
    planFile?: PlanFileActions | undefined;
    /**
     * A "Copy key" button (`neural.key.reveal`): redeem the reveal id with
     * `NeuralKeyService.RevealApiKey` and put the key on the clipboard, resolving true once it is
     * there. Without it the button says the key can no longer be shown.
     */
    revealKey?: ((revealId: string) => Promise<boolean>) | undefined;
    /**
     * Whether the run with this id has ended. A run's own buttons (Cancel) are not offered
     * under a run that is over; without it every button shows, as before.
     */
    isRunEnded?: ((runId: string) => boolean) | undefined;
    /** The run the card's message belongs to (`cardRunId(message.metadata)`). */
    cardRunId?: string | undefined;
}
/** Accent stripe for agent cards: purple = agent execution, cyan = AI/context, amber = needs a human. */
export declare function Card({ accent, children, label, icon, }: {
    accent: "agent" | "ai" | "alert" | "none";
    label?: string;
    /** Drawn before the label: a TANK mark, never an emoji. */
    icon?: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function HeaderBlock({ value }: {
    value: Header;
}): import("react").JSX.Element;
export declare function SectionBlock({ value, ctx }: {
    value: Section;
    ctx: BlockContext;
}): import("react").JSX.Element;
export declare function ContextBlock({ value, ctx }: {
    value: Context;
    ctx: BlockContext;
}): import("react").JSX.Element;
export declare function DividerBlock(): import("react").JSX.Element;
export declare function ActionButton({ button, ctx, size, }: {
    button: ButtonMsg;
    ctx: BlockContext;
    size?: "small" | "medium";
}): import("react").JSX.Element;
export declare function ActionsBlock({ value, ctx }: {
    value: Actions;
    ctx: BlockContext;
}): import("react").JSX.Element | null;
export declare function PlanCardBlock({ value, ctx }: {
    value: PlanCard;
    ctx: BlockContext;
}): import("react").JSX.Element;
export declare const GUARDRAIL_STATE: Record<string, {
    glyph: string;
    label: string;
    color: string;
}>;
/** Whether a plan can be approved: not while a guardrail check is a conflict or a doubt. */
export declare function planConflicts(checks: GuardrailCheck[]): boolean;
export declare function DiffPreviewBlock({ value }: {
    value: DiffPreview;
}): import("react").JSX.Element;
export declare function CiStatusBlock({ value }: {
    value: CiStatus;
}): import("react").JSX.Element;
export declare function ApprovalPromptBlock({ value, ctx }: {
    value: ApprovalPrompt;
    ctx: BlockContext;
}): import("react").JSX.Element | null;
export declare function ToolLogBlock({ value, ctx }: {
    value: ToolLog;
    ctx: BlockContext;
}): import("react").JSX.Element;
export declare function StatusCardBlock({ value, ctx }: {
    value: StatusCard;
    ctx: BlockContext;
}): import("react").JSX.Element;
export declare function FilePreviewBlock({ value }: {
    value: FilePreview;
}): import("react").JSX.Element;
