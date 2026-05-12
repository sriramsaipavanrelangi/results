import { render, screen } from '@testing-library/react';
import { Input } from './Input';

describe('Input', () => {
  it('associates label and error text', () => {
    render(<Input error="Required" label="Student name" />);
    expect(screen.getByLabelText(/student name/i)).toHaveAccessibleDescription('Required');
  });
});

