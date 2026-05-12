import { fireEvent, render, screen } from '@testing-library/react';
import { ErrorState } from './ErrorState';

describe('ErrorState', () => {
  it('maps errors to user-friendly copy and retries', () => {
    const onRetry = jest.fn();
    render(<ErrorState error="UNAUTHORIZED" onRetry={onRetry} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Unauthorized - Access Denied.');
    fireEvent.click(screen.getByRole('button', { name: /retry/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

