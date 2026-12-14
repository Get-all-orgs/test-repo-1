export function countByLabel(labels) {
  const counts = new Map();
  for (const label of labels) {
    const key = label.normalize("NFC").trim().toLowerCase();
    if (!key) continue;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}
