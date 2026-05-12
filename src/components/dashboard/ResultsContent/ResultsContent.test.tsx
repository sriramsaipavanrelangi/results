import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import resultsReducer from '../../../store/slices/resultsSlice';
import uiReducer from '../../../store/slices/uiSlice';
import type { ResultsState } from '../../../store/slices/resultsSlice';
import type { UiState } from '../../../store/slices/uiSlice';
import { mockResults } from '../../../services/api/mockData';
import { ResultsContent } from './ResultsContent';

describe('ResultsContent', () => {
  it('renders summary cards and table', () => {
    const result = mockResults['sem-3'];
    const resultsState: ResultsState = {
      semesters: [],
      selectedSemesterId: 'sem-3',
      currentResults: result,
      resultsBySemester: { 'sem-3': result },
      lastSuccessfulResults: { 'sem-3': result },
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

    render(
      <Provider store={store}>
        <ResultsContent results={result} />
      </Provider>
    );

    expect(screen.getByRole('article', { name: /semester gpa/i })).toBeInTheDocument();
    expect(screen.getByRole('table')).toBeInTheDocument();
  });
});
