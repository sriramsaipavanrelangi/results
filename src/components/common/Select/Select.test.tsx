import { fireEvent, render, screen } from '@testing-library/react';
import { Select } from './Select';

describe('Select', () => {
  it('renders options and fires change', () => {
    const onChange = jest.fn();
    render(
      <Select
        label="Semester"
        onChange={onChange}
        options={[
          { label: 'Semester 1', value: 'sem-1' },
          { label: 'Semester 2', value: 'sem-2' },
        ]}
      />
    );
    fireEvent.change(screen.getByLabelText(/semester/i), { target: { value: 'sem-2' } });
    expect(onChange).toHaveBeenCalled();
  });
});

