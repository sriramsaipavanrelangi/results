import { render, screen } from '@testing-library/react';
import { SkeletonLoader } from './SkeletonLoader';

describe('SkeletonLoader', () => {
  it('renders a loading region', () => {
    render(<SkeletonLoader />);
    expect(screen.getByLabelText('Loading results')).toHaveAttribute('aria-busy', 'true');
  });
});
