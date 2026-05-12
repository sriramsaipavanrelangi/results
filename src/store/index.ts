import { configureStore } from '@reduxjs/toolkit';
import resultsReducer from './slices/resultsSlice';
import uiReducer from './slices/uiSlice';
import { isDevEnvironment } from '../utils/env';

export const store = configureStore({
  reducer: {
    results: resultsReducer,
    ui: uiReducer,
  },
  devTools: isDevEnvironment(),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
