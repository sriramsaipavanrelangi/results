import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import resultsReducer from '../../../store/slices/resultsSlice';
import uiReducer from '../../../store/slices/uiSlice';
import type { ResultsState } from '../../../store/slices/resultsSlice';
import type { UiState } from '../../../store/slices/uiSlice';
import { SemesterSelector } from './SemesterSelector';
import { mockSemesters } from '../../../services/api/mockData';

function renderWithStore(onSemesterChange = jest.fn()) {
  const resultsState: ResultsState = {
    semesters: mockSemesters,
    selectedSemesterId: 'sem-4',
    currentResults: null,
    resultsBySemester: {},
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

  render(
    <Provider store={store}>
      <SemesterSelector onSemesterChange={onSemesterChange} value="sem-4" />
    </Provider>
  );
}

describe('SemesterSelector', () => {
  it('renders semester options and fires change', () => {
    const onSemesterChange = jest.fn();
    renderWithStore(onSemesterChange);
    fireEvent.change(screen.getByLabelText(/select semester/i), { target: { value: 'sem-3' } });
    expect(onSemesterChange).toHaveBeenCalledWith('sem-3');
  });
});
