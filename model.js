const milestones = [
  ["Visible", 100],
  ["Stable", 250],
  ["Enabled", 400],
  ["Receives pointer events", 600],
];
function timeline(elapsed, deadline) {
  if (
    !Number.isSafeInteger(elapsed) ||
    elapsed < 0 ||
    !Number.isSafeInteger(deadline) ||
    deadline < 1
  )
    throw new RangeError("Use nonnegative elapsed time and a positive deadline.");
  const checks = milestones.map(([name, time]) => ({ name, time, passed: elapsed >= time }));
  const readyAt = Math.max(...milestones.map(([, time]) => time));
  const ready = elapsed >= readyAt;
  // Readiness can change after the pending click has already timed out.
  const status =
    deadline < readyAt && elapsed >= deadline ? "Timed out" : ready ? "Ready" : "Waiting";
  return { checks, ready, status, readyAt };
}
if (typeof module !== "undefined") module.exports = { timeline, milestones };
