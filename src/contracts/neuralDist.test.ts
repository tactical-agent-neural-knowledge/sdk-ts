import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// The web app imports the SDK from dist, so the Neural services must be in the
// committed build and its re-exports must match src line for line.
const root = join(__dirname, "..", "..");
const exportsOf = (path: string) =>
  readFileSync(join(root, path), "utf8")
    .split("\n")
    .filter((line) => line.startsWith("export "));

describe("committed dist carries the Neural contracts", () => {
  it.each([
    ["assets", ["neural_edit_pb.js", "neural_camera_pb.js", "neural_studio_pb.js"]],
    ["review", ["neural_pb.js"]],
  ])("%s re-exports the Neural files in src order", (name, files) => {
    const dist = exportsOf(`dist/contracts/${name}.js`);
    for (const file of files) {
      expect(dist.some((line) => line.endsWith(`/${file}";`))).toBe(true);
    }
    expect(dist).toEqual(exportsOf(`src/contracts/${name}.ts`));
  });
});
