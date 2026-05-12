import { configureStore } from '@reduxjs/toolkit';
import resultsReducer from '../slices/resultsSlice';
import uiReducer from '../slices/uiSlice';
import type { ResultsState } from '../slices/resultsSlice';
import type { UiState } from '../slices/uiSlice';
import { mockResults, mockSemesters } from '../../services/api/mockData';
import { selectCumulativeGpa, selectFailedSubjects, selectSemesterGpa } from '../selectors';

const resultsState: ResultsState = {
  semesters: mockSemesters,
  selectedSemesterId: 'sem-2',
  currentResults: mockResults['sem-2'],
  resultsBySemester: {
    'sem-1': mockResults['sem-1'],
    'sem-2': mockResults['sem-2'],
  },
  lastSuccessfulResults: {},
  isLoading: false,
  isSemestersLoading: false,
  error: null,
  isOffline: false,
  cacheTimestamp: {},
  lastFetchedSemesterId: null,
  sortBy: 'code',
  sortOrder: 'asc',
};
const uiState: UiState = { theme: 'light' };

const store = configureStore({
  reducer: { results: resultsReducer, ui: uiReducer },
  preloadedState: {
    results: resultsState,
    ui: uiState,
  },
});

describe('selectors', () => {
  it('selects failed subjects', () => {
    expect(selectFailedSubjects(store.getState())).toHaveLength(1);
  });

  it('calculates semester GPA', () => {
    expect(selectSemesterGpa(store.getState())).toBeGreaterThan(0);
  });

  it('calculates cumulative GPA', () => {
    expect(selectCumulativeGpa(store.getState())).toBeGreaterThan(0);
  });
});
