import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { describe, expect, it } from "vitest";
import { AppSchema, ThemeSchema } from "./apps.js";

describe("a published app's theme", () => {
  it("reaches the client with the app", () => {
    const sent = create(AppSchema, {
      id: "datum",
      name: "Datum",
      theme: create(ThemeSchema, {
        accent: "#0b6e4f",
        accentDark: "#5fd3a6",
        tagline: "Tides, wind and swell",
      }),
    });
    const got = fromBinary(AppSchema, toBinary(AppSchema, sent));
    expect(got.theme?.accent).toBe("#0b6e4f");
    expect(got.theme?.accentDark).toBe("#5fd3a6");
    expect(got.theme?.tagline).toBe("Tides, wind and swell");
  });

  it("is absent for an app that published none", () => {
    const got = fromBinary(AppSchema, toBinary(AppSchema, create(AppSchema, { id: "plain" })));
    expect(got.theme).toBeUndefined();
  });
});
