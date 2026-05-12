import type { ReactElement } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import resultsReducer from './store/slices/resultsSlice';
import uiReducer from './store/slices/uiSlice';

export function createTestStore() {
  return configureStore({
    reducer: {
      results: resultsReducer,
      ui: uiReducer,
    },
  });
}

export function renderWithProviders(ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) {
  const store = createTestStore();

  return {
    store,
    ...render(ui, {
      wrapper: ({ children }) => (
        <Provider store={store}>
          <MemoryRouter>{children}</MemoryRouter>
        </Provider>
      ),
      ...options,
    }),
  };
}

