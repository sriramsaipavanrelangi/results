import { ZodError } from 'zod';
import apiClient from './client';
import { ResultSchema, SemesterSchema, type Result, type Semester } from './types';

export const resultsApi = {
  async fetchResults(studentId: string, semesterId: string): Promise<Result> {
    try {
      const response = await apiClient.get(`/results/${studentId}/${semesterId}`);
      return ResultSchema.parse(response.data);
    } catch (error) {
      if (error instanceof ZodError) {
        throw new Error('INVALID_DATA');
      }
      throw error;
    }
  },

  async fetchSemesters(studentId: string): Promise<Semester[]> {
    try {
      const response = await apiClient.get(`/students/${studentId}/semesters`);
      return SemesterSchema.array().parse(response.data);
    } catch (error) {
      if (error instanceof ZodError) {
        throw new Error('INVALID_DATA');
      }
      throw error;
    }
  },

  async fetchCurrentStudentId(): Promise<string> {
    const response = await apiClient.get('/auth/me');
    return String(response.data.studentId);
  },
};

