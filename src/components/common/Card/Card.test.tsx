import { render, screen } from '@testing-library/react';
import { Card } from './Card';

describe('Card', () => {
  it('renders title and content', () => {
    render(<Card title="Summary">Content</Card>);
    expect(screen.getByRole('heading', { name: /summary/i })).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });
});

