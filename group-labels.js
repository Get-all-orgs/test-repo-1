export function groupLabels(labels) {
  const groups = new Map();
  for (const label of labels) {
    const value = label.normalize("NFC").trim().toLowerCase();
    if (!value) continue;
    const [initial] = value;
    if (!groups.has(initial)) groups.set(initial, new Set());
    groups.get(initial).add(value);
  }
  return groups;
}
