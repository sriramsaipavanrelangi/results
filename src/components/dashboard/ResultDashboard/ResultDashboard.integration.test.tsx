import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { store } from '../../../store';
import { ResultDashboard } from './ResultDashboard';

describe('ResultDashboard integration', () => {
  it('fetches semesters, reads query state, and displays selected results', async () => {
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/dashboard?semester=sem-1']}>
          <ResultDashboard />
        </MemoryRouter>
      </Provider>
    );

    await waitFor(() => expect(screen.getByText('Programming Fundamentals')).toBeInTheDocument());
  });
});

