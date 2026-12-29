const test = require("node:test");
const assert = require("node:assert/strict");
const { timeline, milestones } = require("./model.js");
test("visibility alone does not permit the click", () => {
  const result = timeline(350, 850);
  assert.equal(result.status, "Waiting");
  assert.deepEqual(
    result.checks.map((c) => c.passed),
    [true, true, false, false],
  );
});
test("the overlay clears at the final milestone", () => {
  assert.equal(timeline(599, 850).ready, false);
  assert.equal(timeline(600, 850).status, "Ready");
  assert.equal(milestones.length, 4);
});
test("a missed deadline stays missed even if the target later becomes ready", () => {
  assert.equal(timeline(349, 350).status, "Waiting");
  assert.equal(timeline(350, 350).status, "Timed out");
  assert.equal(timeline(900, 350).status, "Timed out");
  assert.equal(timeline(900, 350).ready, true);
  assert.throws(() => timeline(-1, 500), RangeError);
});
