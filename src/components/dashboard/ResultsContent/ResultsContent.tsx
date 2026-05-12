import type { Result } from '../../../types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  selectCumulativeGpa,
  selectFailedSubjects,
  selectSemesterGpa,
  selectSortedSubjects,
  selectSortBy,
  selectSortOrder,
} from '../../../store/selectors';
import { setSortBy } from '../../../store/slices/resultsSlice';
import { CgpaCard } from '../CgpaCard';
import { GpaCard } from '../GpaCard';
import { OverallStatusCard } from '../OverallStatusCard';
import { SubjectMarksTable } from '../SubjectMarksTable';
import styles from './ResultsContent.module.scss';

export interface ResultsContentProps {
  results: Result;
}

export function ResultsContent({ results }: ResultsContentProps) {
  const dispatch = useAppDispatch();
  const subjects = useAppSelector(selectSortedSubjects);
  const failedSubjects = useAppSelector(selectFailedSubjects);
  const semesterGpa = useAppSelector(selectSemesterGpa) ?? results.semesterGpa;
  const cumulativeGpa = useAppSelector(selectCumulativeGpa) ?? results.cumulativeGpa;
  const sortBy = useAppSelector(selectSortBy);
  const sortOrder = useAppSelector(selectSortOrder);

  return (
    <div className={styles.content}>
      {results.warnings.length > 0 ? (
        <div className={styles.warning} role="status">
          {results.warnings.map((warning) => warning.message).join(' ')}
        </div>
      ) : null}
      <section aria-label="Result summary" className={styles.cards}>
        <GpaCard gpa={semesterGpa} isPending={semesterGpa === null} />
        <CgpaCard gpa={cumulativeGpa} isPending={cumulativeGpa === null} />
        <OverallStatusCard failedSubjects={failedSubjects} status={results.status} />
      </section>
      <section aria-labelledby="results-section-title" className={styles.tableSection}>
        <h2 id="results-section-title">Subject Results</h2>
        <SubjectMarksTable
          onSort={(column, order) => dispatch(setSortBy({ sortBy: column, sortOrder: order }))}
          sortBy={sortBy}
          sortOrder={sortOrder}
          subjects={subjects}
        />
      </section>
    </div>
  );
}

