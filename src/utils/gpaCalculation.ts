import type { Grade, Result, Semester, Subject } from '../types';

const GRADE_POINTS: Record<Exclude<Grade, 'Pending'>, number> = {
  'A+': 4,
  A: 3.7,
  'B+': 3.3,
  B: 3,
  'C+': 2.7,
  C: 2.3,
  D: 2,
  F: 0,
};

const roundTwo = (value: number): number => Math.round(value * 100) / 100;

export function gradeToPoint(grade: Grade): number | null {
  if (grade === 'Pending') {
    return null;
  }
  return GRADE_POINTS[grade];
}

export function calculateSemesterGpa(subjects: Subject[]): number | null {
  const gradedSubjects = subjects.filter((subject) => gradeToPoint(subject.grade) !== null);
  const totalCredits = gradedSubjects.reduce((sum, subject) => sum + subject.creditHours, 0);

  if (totalCredits === 0) {
    return null;
  }

  const weightedPoints = gradedSubjects.reduce((sum, subject) => {
    const point = gradeToPoint(subject.grade);
    return sum + (point ?? 0) * subject.creditHours;
  }, 0);

  return roundTwo(weightedPoints / totalCredits);
}

export function calculateCumulativeGpa(
  semesters: Semester[],
  resultsBySemester: Record<string, Result> = {}
): number | null {
  const allSubjects = semesters.flatMap((semester) => resultsBySemester[semester.semesterId]?.subjects ?? []);
  return calculateSemesterGpa(allSubjects);
}

