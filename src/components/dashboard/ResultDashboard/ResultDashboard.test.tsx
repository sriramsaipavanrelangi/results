import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { store } from '../../../store';
import { ResultDashboard } from './ResultDashboard';

describe('ResultDashboard', () => {
  it('loads semesters and displays results', async () => {
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/dashboard?semester=sem-3']}>
          <ResultDashboard />
        </MemoryRouter>
      </Provider>
    );

    expect(await screen.findByRole('heading', { name: /student results/i })).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole('table')).toBeInTheDocument());
    expect(screen.getByText('Data Structures')).toBeInTheDocument();
  });

  it('updates the displayed semester when selection changes', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/dashboard?semester=sem-3']}>
          <ResultDashboard />
        </MemoryRouter>
      </Provider>
    );

    const select = await screen.findByLabelText(/select semester/i);
    await user.selectOptions(select, 'sem-2');
    await waitFor(() => expect(screen.getByText('Applied Physics')).toBeInTheDocument());
  });
});

