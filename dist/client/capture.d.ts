import { DeviceKind } from "../contracts/tank/capture/v1/capture_pb.js";
import { MarkerFormat } from "../contracts/tank/review/v1/review_pb.js";
/**
 * Camera to cloud and editor plugins (2026-12-17). A device shows a code such as KQ7-4MZ; a
 * person types it into the app, often from across a room, so the app forgives case, spaces
 * and a missing dash. Codes never use 0, O, 1 or I, so nothing is misread between them.
 */
export declare function normalizePairingCode(input: string): string;
/** What a person reads for a paired device's kind: "Camera", or "Premiere Pro" for a plugin. */
export declare function deviceKindLabel(kind: DeviceKind, editor?: string): string;
/** The marker format a file is, by its name; UNSPECIFIED when it is none of them. */
export declare function markerFormatOf(filename: string): MarkerFormat;
/** The formats an editor exports to, in the order a menu offers them. */
export declare const markerFormats: {
    format: MarkerFormat;
    label: string;
    app: string;
}[];
