import { DeviceKind } from "../contracts/tank/capture/v1/capture_pb.js";
import { MarkerFormat } from "../contracts/tank/review/v1/review_pb.js";

/**
 * Camera to cloud and editor plugins (2026-12-17). A device shows a code such as KQ7-4MZ; a
 * person types it into the app, often from across a room, so the app forgives case, spaces
 * and a missing dash. Codes never use 0, O, 1 or I, so nothing is misread between them.
 */
export function normalizePairingCode(input: string): string {
  const raw = input.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (raw.length !== 6) return "";
  return `${raw.slice(0, 3)}-${raw.slice(3)}`;
}

const kindLabels: Record<number, string> = {
  [DeviceKind.CAMERA]: "Camera",
  [DeviceKind.RECORDER]: "Recorder",
  [DeviceKind.PHONE]: "Phone",
  [DeviceKind.AUDIO]: "Audio recorder",
  [DeviceKind.EDITOR]: "Editor plugin",
};

const editorLabels: Record<string, string> = {
  premiere: "Premiere Pro",
  resolve: "DaVinci Resolve",
  fcp: "Final Cut Pro",
};

/** What a person reads for a paired device's kind: "Camera", or "Premiere Pro" for a plugin. */
export function deviceKindLabel(kind: DeviceKind, editor = ""): string {
  if (kind === DeviceKind.EDITOR && editorLabels[editor]) return editorLabels[editor];
  return kindLabels[kind] ?? "Device";
}

/** The marker format a file is, by its name; UNSPECIFIED when it is none of them. */
export function markerFormatOf(filename: string): MarkerFormat {
  const ext = filename.toLowerCase().split(".").pop() ?? "";
  switch (ext) {
    case "fcpxml":
    case "fcpxmld":
      return MarkerFormat.FCPXML;
    case "xml":
      return MarkerFormat.PREMIERE_XML;
    case "edl":
      return MarkerFormat.RESOLVE_EDL;
    case "csv":
      return MarkerFormat.CSV;
    default:
      return MarkerFormat.UNSPECIFIED;
  }
}

/** The formats an editor exports to, in the order a menu offers them. */
export const markerFormats: { format: MarkerFormat; label: string; app: string }[] = [
  { format: MarkerFormat.FCPXML, label: "FCPXML", app: "Final Cut Pro" },
  { format: MarkerFormat.PREMIERE_XML, label: "Premiere XML", app: "Premiere Pro" },
  { format: MarkerFormat.RESOLVE_EDL, label: "EDL markers", app: "DaVinci Resolve" },
  { format: MarkerFormat.CSV, label: "CSV", app: "Spreadsheet" },
];
