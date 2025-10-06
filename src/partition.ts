import { Subject, GroupSlot } from './types';

export function partitionGroups(
  demand: Record<string, number>,
  subjects: Subject[]
): GroupSlot[] {
  const subjMap: Record<string, Subject> = Object.fromEntries(subjects.map(s => [s.code, s]));
  const slots: GroupSlot[] = [];
  for (const code of Object.keys(demand)) {
    const d = demand[code] || 0;
    const meta = subjMap[code];
    if (!meta || !meta.blockable) continue;
    const maxClass = Math.max(1, meta.maxClass || 24);
    const maxGroups = Math.max(1, meta.maxGroups || 3);
    const groupsNeeded = Math.min(maxGroups, Math.max(1, Math.ceil(d / maxClass)));
    for (let i = 1; i <= groupsNeeded; i++) {
      slots.push({ subject: code, id: `${code}-${i}` });
    }
  }
  return slots;
}
