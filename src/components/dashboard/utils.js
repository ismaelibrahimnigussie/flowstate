export function statusLabel(status) {
  if (status === "done") return "Won";
  if (status === "active") return "In motion";
  if (status === "paused") return "Paused";
  if (status === "rescheduled") return "Moved";
  if (status === "skipped") return "Skipped";
  return "Ready";
}
