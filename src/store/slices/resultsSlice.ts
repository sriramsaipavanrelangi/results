import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { ZodError } from 'zod';
import { apiService, type Result, type Semester } from '../../services/api';
import { normalizeErrorCode } from '../../utils/errorMessages';

export type SortColumn = 'code' | 'name' | 'totalMarks' | 'grade';
export type SortOrder = 'asc' | 'desc';

export interface ResultsState {
  semesters: Semester[];
  selectedSemesterId: string | null;
  currentResults: Result | null;
  resultsBySemester: Record<string, Result>;
  lastSuccessfulResults: Record<string, Result>;
  isLoading: boolean;
  isSemestersLoading: boolean;
  error: string | null;
  isOffline: boolean;
  cacheTimestamp: Record<string, number>;
  lastFetchedSemesterId: string | null;
  sortBy: SortColumn;
  sortOrder: SortOrder;
}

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

export const fetchSemesters = createAsyncThunk<
  Semester[],
  string,
  { rejectValue: string }
>('results/fetchSemesters', async (studentId, { rejectWithValue }) => {
  try {
    return await apiService.fetchSemesters(studentId);
  } catch (error) {
    return rejectWithValue(error instanceof Error ? error.message : 'UNKNOWN');
  }
});

export const fetchResults = createAsyncThunk<
  Result,
  { studentId: string; semesterId: string; force?: boolean },
  { rejectValue: string }
>('results/fetchResults', async ({ studentId, semesterId }, { rejectWithValue }) => {
  try {
    return await apiService.fetchResults(studentId, semesterId);
  } catch (error) {
    if (error instanceof ZodError) {
      return rejectWithValue('INVALID_DATA');
    }
    return rejectWithValue(error instanceof Error ? error.message : 'UNKNOWN');
  }
});

const resultsSlice = createSlice({
  name: 'results',
  initialState,
  reducers: {
    setSelectedSemester: (state, action: PayloadAction<string | null>) => {
      state.selectedSemesterId = action.payload;
      state.error = null;
      state.currentResults = action.payload ? state.resultsBySemester[action.payload] ?? null : null;
    },
    clearError: (state) => {
      state.error = null;
    },
    setSortBy: (state, action: PayloadAction<{ sortBy: SortColumn; sortOrder: SortOrder }>) => {
      state.sortBy = action.payload.sortBy;
      state.sortOrder = action.payload.sortOrder;
    },
    invalidateCache: (state, action: PayloadAction<string | undefined>) => {
      if (action.payload) {
        delete state.cacheTimestamp[action.payload];
        return;
      }
      state.cacheTimestamp = {};
    },
    hydrateCachedResult: (state, action: PayloadAction<Result>) => {
      state.currentResults = action.payload;
      state.resultsBySemester[action.payload.semesterId] = action.payload;
      state.lastSuccessfulResults[action.payload.semesterId] = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSemesters.pending, (state) => {
        state.isSemestersLoading = true;
      })
      .addCase(fetchSemesters.fulfilled, (state, action) => {
        state.semesters = [...action.payload].sort((a, b) => b.semesterNumber - a.semesterNumber);
        state.isSemestersLoading = false;
        if (!state.selectedSemesterId && state.semesters.length > 0) {
          state.selectedSemesterId = state.semesters[0].semesterId;
        }
      })
      .addCase(fetchSemesters.rejected, (state, action) => {
        state.isSemestersLoading = false;
        state.error = action.payload ?? 'UNKNOWN';
      })
      .addCase(fetchResults.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
        state.isOffline = false;
        state.lastFetchedSemesterId = action.meta.arg.semesterId;
      })
      .addCase(fetchResults.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentResults = action.payload;
        state.resultsBySemester[action.payload.semesterId] = action.payload;
        state.lastSuccessfulResults[action.payload.semesterId] = action.payload;
        state.cacheTimestamp[action.payload.semesterId] = Date.now();
        state.isOffline = false;
      })
      .addCase(fetchResults.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'UNKNOWN';
        state.isOffline = normalizeErrorCode(action.payload) === 'OFFLINE';

        const semesterId = action.meta.arg.semesterId;
        const cachedResult = state.lastSuccessfulResults[semesterId] ?? state.resultsBySemester[semesterId];
        if (cachedResult) {
          state.currentResults = cachedResult;
        }
      });
  },
});

export const {
  clearError,
  hydrateCachedResult,
  invalidateCache,
  setSelectedSemester,
  setSortBy,
} = resultsSlice.actions;

export default resultsSlice.reducer;

