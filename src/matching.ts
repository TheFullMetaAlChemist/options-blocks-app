// Port of your MatchingStuff.bas (maximum bipartite matching)

// Bipartite Matching: left = desired picks, right = available group slots
function bpm(u: number, seen: boolean[], matchR: number[], graph: number[][]): boolean {
  for (let v = 0; v < graph[u].length; v++) {
    if (graph[u][v] === 1 && !seen[v]) {
      seen[v] = true;
      if (matchR[v] === -1 || bpm(matchR[v], seen, matchR, graph)) {
        matchR[v] = u;
        return true;
      }
    }
  }
  return false;
}

export function maxBPM(graph: number[][]): number {
  if (graph.length === 0) return 0;
  const V2 = graph[0].length;
  const matchR = Array(V2).fill(-1);
  let result = 0;
  for (let u = 0; u < graph.length; u++) {
    const seen = Array(V2).fill(false);
    if (bpm(u, seen, matchR, graph)) result++;
  }
  return result;
}

// Helper: build a 0/1 adjacency matrix from student choices and group slots for feasibility checks
export function buildChoiceGraph(
  studentChoices: string[],             // e.g., ['CHE','HIS','GEO','ART']
  groupSlots: { subject: string; id: string }[] // available slots
): number[][] {
  const L = studentChoices.length;
  const R = groupSlots.length;
  const M: number[][] = Array.from({ length: L }, () => Array(R).fill(0));
  for (let i = 0; i < L; i++) {
    for (let j = 0; j < R; j++) {
      if (groupSlots[j].subject === studentChoices[i]) M[i][j] = 1;
    }
  }
  return M;
}

export function canAllocateAllRanks(studentChoices: string[], groupSlots: { subject: string; id: string }[]): boolean {
  const graph = buildChoiceGraph(studentChoices, groupSlots);
  const matched = maxBPM(graph);
  return matched >= studentChoices.length;
}
