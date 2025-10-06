// Build subject list, demand counts, and a simple conflict matrix
import { Subject } from './types';

export interface MatrixBuildResult {
  subjects: string[];         // subject codes, sorted by demand desc
  demand: Record<string, number>;
  matrix: number[][];         // symmetric conflict/affinity weights
}

export function buildConflictMatrix(choices: Record<string, string[]>): MatrixBuildResult {
  const demand: Record<string, number> = {};
  const subjectsSet = new Set<string>();

  // Count demand and list subjects
  Object.values(choices).forEach(ranks => {
    ranks.forEach(code => {
      subjectsSet.add(code);
      demand[code] = (demand[code] || 0) + 1;
    });
  });

  const subjects = Array.from(subjectsSet);
  const index: Record<string, number> = {};
  subjects.forEach((s, i) => index[s] = i);

  // Co-occurrence weights: +1 per pair chosen together
  const n = subjects.length;
  const matrix = Array.from({ length: n }, () => Array(n).fill(0));

  Object.values(choices).forEach(ranks => {
    for (let i = 0; i < ranks.length; i++) {
      for (let j = i + 1; j < ranks.length; j++) {
        const a = index[ranks[i]], b = index[ranks[j]];
        if (a !== undefined && b !== undefined) {
          matrix[a][b] += 1;
          matrix[b][a] += 1;
        }
      }
    }
  });

  // Sort subjects by demand desc
  subjects.sort((a,b) => (demand[b]||0) - (demand[a]||0));

  return { subjects, demand, matrix };
}

// Apply manual influences (positive or negative) — pairs are subject code tuples with a weight
export function applyInfluences(
  matrix: number[][],
  subjectsOrdered: string[],
  influences: Array<{ a: string; b: string; weight: number }>
) {
  const pos: Record<string, number> = {};
  subjectsOrdered.forEach((s, i) => pos[s] = i);
  influences.forEach(({a,b,weight}) => {
    if (pos[a] !== undefined && pos[b] !== undefined) {
      matrix[pos[a]][pos[b]] += weight;
      matrix[pos[b]][pos[a]] += weight;
    }
  });
}
