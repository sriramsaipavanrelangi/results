import { render, screen } from '@testing-library/react';
import { EmptyState } from './EmptyState';
import { mockSemesters } from '../../../services/api/mockData';

describe('EmptyState', () => {
  it('shows available semesters', () => {
    render(<EmptyState semesters={mockSemesters.slice(0, 2)} />);
    expect(screen.getByText(/semester 4/i)).toBeInTheDocument();
  });
});

