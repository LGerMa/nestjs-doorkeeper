// Runs against the TypeScript source; needs Node.js 22.18+ (built-in type stripping).
import { test } from "node:test";
import assert from "node:assert/strict";
import { deviceFrom } from "../src/utils/device-parser.util.ts";

const deviceName = (ua) => deviceFrom({ headers: { "user-agent": ua } }).deviceName;

test("reads the Android device name", () => {
  const cases = [
    ["Mozilla/5.0 (Linux; Android 14; Pixel 8 Build/UQ1A) Mobile", "Pixel 8"],
    ["Mozilla/5.0 (Linux; Android 9; wv; SM-G960F Build/PPR1)", "SM-G960F"],
    ["Mozilla/5.0 (Linux; Android 14;   Pixel 8   Build/UQ1A)", "Pixel 8"],
    ["Mozilla/5.0 (Linux; Android 10; K) Chrome/120.0", "Android Device"],
  ];
  for (const [ua, expected] of cases) assert.equal(deviceName(ua), expected, ua);
});

// The unpatched pattern took several seconds on these inputs; the fixed one takes under 1 ms.
for (const [label, char] of [["tabs", "\t"], ["spaces", " "]]) {
  test(`parses a User-Agent with a long run of ${label} quickly`, () => {
    const ua = `android 1;${char.repeat(2000)}x`;
    const start = performance.now();
    assert.equal(deviceName(ua), "Android Device");
    const elapsed = performance.now() - start;
    assert.ok(elapsed < 250, `took ${elapsed.toFixed(0)} ms`);
  });
}
