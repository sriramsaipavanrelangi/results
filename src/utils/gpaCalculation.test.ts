import { calculateSemesterGpa, gradeToPoint } from './gpaCalculation';
import type { Subject } from '../types';

const subjects: Subject[] = [
  {
    subjectCode: 'CS101',
    subjectName: 'Programming Fundamentals',
    internalMarks: 45,
    externalMarks: 80,
    totalMarks: 125,
    grade: 'A+',
    creditHours: 4,
    status: 'Pass',
  },
  {
    subjectCode: 'MA101',
    subjectName: 'Calculus',
    internalMarks: 40,
    externalMarks: 70,
    totalMarks: 110,
    grade: 'B+',
    creditHours: 3,
    status: 'Pass',
  },
];

describe('gpaCalculation', () => {
  it('maps grades to grade points', () => {
    expect(gradeToPoint('A+')).toBe(4);
    expect(gradeToPoint('F')).toBe(0);
    expect(gradeToPoint('Pending')).toBeNull();
  });

  it('calculates weighted semester GPA rounded to two decimals', () => {
    expect(calculateSemesterGpa(subjects)).toBe(3.7);
  });

  it('ignores pending grades', () => {
    expect(
      calculateSemesterGpa([
        ...subjects,
        {
          subjectCode: 'CS102',
          subjectName: 'Pending Course',
          internalMarks: null,
          externalMarks: null,
          totalMarks: null,
          grade: 'Pending',
          creditHours: 3,
          status: 'In Progress',
        },
      ])
    ).toBe(3.7);
  });
});

