// Date-math parsing for RelativeDateRangePicker. Runs against the built package (npm run build:packages).
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseRelativeDate as p, resolveRelativeRange, describeRelativeDate, relativePresets } from "@kineticui/ui";

// Wednesday 17 June 2026, 10:30 local time.
const now = new Date(2026, 5, 17, 10, 30, 15);
const d = (...a) => new Date(...a);
const end = (y, m, day) => new Date(y, m, day, 23, 59, 59, 999);

test("now and offsets", () => {
  assert.deepEqual(p("now", { now }), now);
  assert.deepEqual(p("now-1d", { now }), d(2026, 5, 16, 10, 30, 15));
  assert.deepEqual(p("now+3h", { now }), d(2026, 5, 17, 13, 30, 15));
  assert.deepEqual(p("now-15m", { now }), d(2026, 5, 17, 10, 15, 15));
  assert.deepEqual(p("now - 2w", { now }), d(2026, 5, 3, 10, 30, 15));
});

test("rounding to the start of a unit", () => {
  assert.deepEqual(p("now/d", { now }), d(2026, 5, 17));
  assert.deepEqual(p("now-1d/d", { now }), d(2026, 5, 16));
  assert.deepEqual(p("now/w", { now }), d(2026, 5, 15)); // Monday
  assert.deepEqual(p("now/w", { now, weekStartsOn: 0 }), d(2026, 5, 14)); // Sunday
  assert.deepEqual(p("now/M", { now }), d(2026, 5, 1));
  assert.deepEqual(p("now/y", { now }), d(2026, 0, 1));
  assert.deepEqual(p("now/h", { now }), d(2026, 5, 17, 10));
});

test("rounding up to the end of a unit", () => {
  assert.deepEqual(p("now/d", { now, roundUp: true }), end(2026, 5, 17));
  assert.deepEqual(p("now-1w/w", { now, roundUp: true }), end(2026, 5, 14));
  assert.deepEqual(p("now-1M/M", { now, roundUp: true }), end(2026, 4, 31));
});

test("month math clamps to the end of shorter months", () => {
  const jan31 = new Date(2026, 0, 31, 12);
  assert.deepEqual(p("now-2M", { now: new Date(2026, 2, 31, 12) }), jan31);
  assert.deepEqual(p("now+1M", { now: jan31 }), d(2026, 1, 28, 12));
});

test("absolute dates and anchored math", () => {
  assert.deepEqual(p("2026-06-01", { now }), d(2026, 5, 1));
  assert.deepEqual(p("2026-06-01", { now, roundUp: true }), end(2026, 5, 1));
  assert.deepEqual(p("2026-06-01||+1M/d", { now }), d(2026, 6, 1));
  assert.deepEqual(p("2026-06-01T09:15", { now }), d(2026, 5, 1, 9, 15));
});

test("invalid input", () => {
  for (const bad of ["", "yesterday", "now-1x", "now-d", "now/", "now+1d/", "2026-13-45x"]) assert.equal(p(bad, { now }), null, bad);
});

test("ranges and presets", () => {
  assert.deepEqual(resolveRelativeRange({ from: "now-1w/w", to: "now-1w/w" }, { now }), { from: d(2026, 5, 8), to: end(2026, 5, 14) });
  assert.deepEqual(resolveRelativeRange({ from: "now-1d/d", to: "now-1d/d" }, { now }), { from: d(2026, 5, 16), to: end(2026, 5, 16) });
  for (const preset of relativePresets) {
    const r = resolveRelativeRange(preset, { now });
    assert.ok(r && r.from <= r.to, preset.label);
  }
});

test("descriptions", () => {
  assert.equal(describeRelativeDate("now"), "Now");
  assert.equal(describeRelativeDate("now-3d"), "3 days ago");
  assert.equal(describeRelativeDate("now-1d/d"), "Yesterday");
  assert.equal(describeRelativeDate("now-1w/w"), "Last week");
  assert.equal(describeRelativeDate("now/M"), "This month");
  assert.equal(describeRelativeDate("2026-06-01"), "2026-06-01");
});
