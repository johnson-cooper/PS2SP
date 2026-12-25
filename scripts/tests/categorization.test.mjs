import test from "node:test";
import assert from "node:assert/strict";
import { inferCategories } from "../lib/categorization.mjs";

test("classiphil/trackcard-ps2 is pinned to media and hardware", () => {
  assert.deepEqual(
    inferCategories({
      slug: "trackcard-ps2",
      name: "TrackCard",
      summary: "TrackCard by classiphil – audio CD player for the PS2 that uses a memory card display",
      repository: "classiphil/trackcard-ps2"
    }),
    ["media", "hardware"]
  );
});

test("generic audio CD and CD-DA players infer the media category", () => {
  const categories = inferCategories({
    slug: "example-cdda-player",
    name: "Example CD-DA Player",
    summary: "PlayStation 2 homebrew audio CD player with optical output"
  });
  assert.ok(categories.includes("media"));
});
