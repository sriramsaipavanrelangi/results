import { z } from 'zod';

export const GradeSchema = z.enum(['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F', 'Pending']);
export type Grade = z.infer<typeof GradeSchema>;

export const SubjectStatusSchema = z.enum(['Pass', 'Fail', 'In Progress']);
export type SubjectStatus = z.infer<typeof SubjectStatusSchema>;

export const SemesterStatusSchema = z.enum(['Passed', 'Failed', 'In Progress']);
export type SemesterStatus = z.infer<typeof SemesterStatusSchema>;

export const SubjectSchema = z.object({
  subjectCode: z.string().min(1),
  subjectName: z.string().min(1),
  internalMarks: z.number().min(0).max(100).nullable(),
  externalMarks: z.number().min(0).max(100).nullable(),
  totalMarks: z.number().min(0).max(200).nullable(),
  grade: GradeSchema,
  creditHours: z.number().positive(),
  status: SubjectStatusSchema,
});
export type Subject = z.infer<typeof SubjectSchema>;

export const SemesterSchema = z.object({
  semesterId: z.string().min(1),
  semesterNumber: z.number().int().positive(),
  semesterLabel: z.string().min(1),
  academicYear: z.string().min(4),
  startDate: z.string(),
  endDate: z.string(),
});
export type Semester = z.infer<typeof SemesterSchema>;

export const ResultWarningSchema = z.object({
  code: z.enum(['PARTIAL_DATA', 'PENDING_GRADES', 'DATA_UNAVAILABLE']),
  message: z.string().min(1),
});
export type ResultWarning = z.infer<typeof ResultWarningSchema>;

export const ResultSchema = z.object({
  resultId: z.string().min(1),
  studentId: z.string().min(1),
  semesterId: z.string().min(1),
  subjects: z.array(SubjectSchema),
  semesterGpa: z.number().min(0).max(4).nullable(),
  cumulativeGpa: z.number().min(0).max(4).nullable(),
  status: SemesterStatusSchema,
  warnings: z.array(ResultWarningSchema).default([]),
  createdAt: z.string(),
});
export type Result = z.infer<typeof ResultSchema>;

export const StudentSchema = z.object({
  studentId: z.string().min(1),
  name: z.string().min(1),
  email: z.string().email(),
  enrolledSemesters: z.array(SemesterSchema),
});
export type Student = z.infer<typeof StudentSchema>;

export const ApiErrorCodeSchema = z.enum([
  'NETWORK',
  'TIMEOUT',
  'OFFLINE',
  'UNAUTHORIZED',
  'INVALID_DATA',
  'NO_RESULTS',
  'UNKNOWN',
]);
export type ApiErrorCode = z.infer<typeof ApiErrorCodeSchema>;

export const ApiErrorSchema = z.object({
  code: ApiErrorCodeSchema,
  message: z.string().min(1),
});
export type ApiError = z.infer<typeof ApiErrorSchema>;

