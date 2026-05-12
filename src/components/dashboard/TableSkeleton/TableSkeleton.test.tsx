import { render, screen } from '@testing-library/react';
import { TableSkeleton } from './TableSkeleton';

describe('TableSkeleton', () => {
  it('announces loading state', () => {
    render(<TableSkeleton rows={3} />);
    expect(screen.getByLabelText(/loading results table/i)).toHaveAttribute('aria-busy', 'true');
  });
});

