import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './index';
import type { Result, Subject } from '../types';
import { calculateCumulativeGpa, calculateSemesterGpa } from '../utils/gpaCalculation';

export const selectSemesters = (state: RootState) => state.results.semesters;
export const selectSelectedSemesterId = (state: RootState) => state.results.selectedSemesterId;
export const selectCurrentResults = (state: RootState) => state.results.currentResults;
export const selectResultsBySemester = (state: RootState) => state.results.resultsBySemester;
export const selectIsLoading = (state: RootState) => state.results.isLoading;
export const selectIsSemestersLoading = (state: RootState) => state.results.isSemestersLoading;
export const selectError = (state: RootState) => state.results.error;
export const selectIsOffline = (state: RootState) => state.results.isOffline;
export const selectSortBy = (state: RootState) => state.results.sortBy;
export const selectSortOrder = (state: RootState) => state.results.sortOrder;
export const selectCacheTimestamp = (state: RootState) => state.results.cacheTimestamp;
export const selectTheme = (state: RootState) => state.ui.theme;

const getSortValue = (subject: Subject, sortBy: RootState['results']['sortBy']): string | number => {
  switch (sortBy) {
    case 'name':
      return subject.subjectName;
    case 'totalMarks':
      return subject.totalMarks ?? -1;
    case 'grade':
      return subject.grade;
    case 'code':
    default:
      return subject.subjectCode;
  }
};

export const selectSortedSubjects = createSelector(
  [selectCurrentResults, selectSortBy, selectSortOrder],
  (results, sortBy, sortOrder) => {
    if (!results) return [];

    return [...results.subjects].sort((a, b) => {
      const first = getSortValue(a, sortBy);
      const second = getSortValue(b, sortBy);
      const comparison =
        typeof first === 'number' && typeof second === 'number'
          ? first - second
          : String(first).localeCompare(String(second));

      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }
);

export const selectFailedSubjects = createSelector([selectCurrentResults], (results) =>
  results?.subjects.filter((subject) => subject.status === 'Fail') ?? []
);

export const selectSemesterGpa = createSelector([selectCurrentResults], (results) =>
  results ? calculateSemesterGpa(results.subjects) : null
);

export const selectCumulativeGpa = createSelector(
  [selectSemesters, selectResultsBySemester],
  (semesters, resultsBySemester) => calculateCumulativeGpa(semesters, resultsBySemester)
);

export const selectLatestCachedResult = createSelector(
  [selectSemesters, selectResultsBySemester],
  (semesters, resultsBySemester): Result | null => {
    const latestSemester = semesters.find((semester) => resultsBySemester[semester.semesterId]);
    return latestSemester ? resultsBySemester[latestSemester.semesterId] : null;
  }
);

