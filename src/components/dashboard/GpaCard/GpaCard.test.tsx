import { render, screen } from '@testing-library/react';
import { GpaCard } from './GpaCard';

describe('GpaCard', () => {
  it('displays GPA and progress', () => {
    render(<GpaCard gpa={3.52} />);
    expect(screen.getByText('3.52')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '88');
  });

  it('shows pending state', () => {
    render(<GpaCard gpa={null} />);
    expect(screen.getByText(/pending/i)).toBeInTheDocument();
  });
});

