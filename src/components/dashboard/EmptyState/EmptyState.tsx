import type { Semester } from '../../../types';
import styles from './EmptyState.module.scss';

export interface EmptyStateProps {
  message?: string;
  semesters?: Semester[];
}

export function EmptyState({
  message = 'No results available for this semester.',
  semesters = [],
}: EmptyStateProps) {
  return (
    <section className={styles.empty}>
      <h2>No Results Available</h2>
      <p>{message}</p>
      {semesters.length > 0 ? (
        <p className={styles.helper}>
          Available semesters: {semesters.map((semester) => semester.semesterLabel).join(', ')}
        </p>
      ) : null}
    </section>
  );
}

