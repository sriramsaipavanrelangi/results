import resultsReducer, {
  hydrateCachedResult,
  setSelectedSemester,
  setSortBy,
  type ResultsState,
} from '../slices/resultsSlice';
import { mockResults } from '../../services/api/mockData';

const initialState: ResultsState = {
  semesters: [],
  selectedSemesterId: null,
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

describe('resultsSlice', () => {
  it('sets selected semester and clears errors', () => {
    const state = resultsReducer({ ...initialState, error: 'NETWORK' }, setSelectedSemester('sem-3'));
    expect(state.selectedSemesterId).toBe('sem-3');
    expect(state.error).toBeNull();
  });

  it('updates sorting', () => {
    const state = resultsReducer(initialState, setSortBy({ sortBy: 'grade', sortOrder: 'desc' }));
    expect(state.sortBy).toBe('grade');
    expect(state.sortOrder).toBe('desc');
  });

  it('hydrates cached results', () => {
    const result = mockResults['sem-3'];
    const state = resultsReducer(initialState, hydrateCachedResult(result));
    expect(state.currentResults?.semesterId).toBe('sem-3');
    expect(state.lastSuccessfulResults['sem-3']).toEqual(result);
  });
});

