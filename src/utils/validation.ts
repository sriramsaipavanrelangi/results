import type { Subject } from '../types';

export function isPassingSubject(subject: Subject): boolean {
  return subject.status === 'Pass' && subject.grade !== 'F' && (subject.totalMarks ?? 0) >= 40;
}

