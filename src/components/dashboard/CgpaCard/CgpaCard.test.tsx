import { render, screen } from '@testing-library/react';
import { CgpaCard } from './CgpaCard';

describe('CgpaCard', () => {
  it('uses the cumulative label', () => {
    render(<CgpaCard gpa={3.4} />);
    expect(screen.getByRole('article', { name: /cumulative gpa/i })).toBeInTheDocument();
  });
});

