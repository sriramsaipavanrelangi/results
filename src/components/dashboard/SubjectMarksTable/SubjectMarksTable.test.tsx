import { fireEvent, render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { SubjectMarksTable } from './SubjectMarksTable';
import { mockResults } from '../../../services/api/mockData';

const subjects = mockResults['sem-3'].subjects;

describe('SubjectMarksTable', () => {
  it('renders subjects and sortable headers', () => {
    const onSort = jest.fn();
    render(<SubjectMarksTable onSort={onSort} sortBy="code" sortOrder="asc" subjects={subjects} />);
    fireEvent.click(screen.getByRole('button', { name: /subject code/i }));
    expect(onSort).toHaveBeenCalledWith('code', 'desc');
    expect(screen.getByRole('table')).toHaveAccessibleName(/student marks and grades/i);
  });

  it('has no serious accessibility violations', async () => {
    const { container } = render(
      <SubjectMarksTable onSort={jest.fn()} sortBy="code" sortOrder="asc" subjects={subjects} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

