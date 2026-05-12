import { render, screen } from '@testing-library/react';
import { OverallStatusCard } from './OverallStatusCard';

describe('OverallStatusCard', () => {
  it('shows failed subjects', () => {
    render(
      <OverallStatusCard
        failedSubjects={[
          {
            subjectCode: 'PH201',
            subjectName: 'Applied Physics',
            internalMarks: 18,
            externalMarks: 21,
            totalMarks: 39,
            grade: 'F',
            creditHours: 3,
            status: 'Fail',
          },
        ]}
        status="Failed"
      />
    );
    expect(screen.getByText(/PH201/)).toBeInTheDocument();
  });
});

