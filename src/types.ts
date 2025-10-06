export type YearGroup = 'Y9' | 'Y10' | 'Y11' | 'Y12' | 'Y13';

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  year: YearGroup;
  pathway?: 'EBacc' | 'Triple' | 'Standard' | 'Sixth';
  sendFlag?: boolean;
  boardingDay?: 'Boarder' | 'Day';
}

export interface Subject {
  code: string;
  name: string;
  level: 'GCSE' | 'AS' | 'A2';
  blockable: boolean;       // can appear in option blocks
  minClass: number;
  maxClass: number;
  maxGroups: number;
  priority?: number;
  countsAs?: number;        // 1 or 0.5 (e.g., EPQ)
  isCore?: boolean;
}

export interface Teacher {
  id: string;
  name: string;
  subjects: string[];       // subject codes
  fte?: number;
  maxGroups?: number;
}

export interface Availability {
  teacherId: string;
  blockA: number; blockB: number; blockC: number; blockD: number; blockE: number;
}

export type ChoiceRank = string[]; // ['CHE', 'HIS', 'GEO', 'ART'] etc.

export interface DataBundle {
  students: Student[];
  subjects: Subject[];
  teachers: Teacher[];
  availability?: Availability[];
  choicesR1: Record<string, ChoiceRank>;   // key=studentId
  choicesR2?: Record<string, ChoiceRank>;
}

export interface GroupSlot {
  subject: string;     // subject code
  id: string;          // unique slot id
  block?: string;      // 'A'...'E' assigned later
  teacherId?: string;
  size?: number;       // current assigned students
}

export interface Solution {
  blocks: Record<string, GroupSlot[]>; // { A: [...], B: [...], ... }
  kpis: Record<string, number>;
}
