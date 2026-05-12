import { mockResults, mockSemesters, mockStudent } from './mockData';
import { ResultSchema, SemesterSchema, type Result, type Semester } from './types';

const delay = (milliseconds: number): Promise<void> =>
  new Promise((resolve) => window.setTimeout(resolve, milliseconds));

const readScenario = (): string | null => {
  try {
    return window.sessionStorage.getItem('mock-api-scenario');
  } catch {
    return null;
  }
};

export const mockService = {
  async fetchResults(studentId: string, semesterId: string): Promise<Result> {
    await delay(200);

    const scenario = readScenario();
    if (scenario === 'timeout') {
      await delay(5500);
      throw new Error('TIMEOUT');
    }
    if (scenario === 'unauthorized') {
      throw new Error('UNAUTHORIZED');
    }
    if (scenario === 'network') {
      throw new Error('NETWORK');
    }
    if (scenario === 'invalid-data') {
      return ResultSchema.parse({ bad: 'payload' });
    }

    if (!navigator.onLine || scenario === 'offline') {
      throw new Error('OFFLINE');
    }

    if (studentId !== mockStudent.studentId) {
      throw new Error('UNAUTHORIZED');
    }

    const result = mockResults[semesterId];
    if (!result) {
      throw new Error('NO_RESULTS');
    }

    return ResultSchema.parse(result);
  },

  async fetchSemesters(studentId: string): Promise<Semester[]> {
    await delay(120);
    if (studentId !== mockStudent.studentId) {
      throw new Error('UNAUTHORIZED');
    }
    return mockSemesters.map((semester) => SemesterSchema.parse(semester));
  },

  async fetchCurrentStudentId(): Promise<string> {
    await delay(50);
    return mockStudent.studentId;
  },
};

