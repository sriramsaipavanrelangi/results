import type { HTMLAttributes } from 'react';
import { formatGpa, formatPercentage } from '../../../utils/formatting';
import styles from './GpaCard.module.scss';

export interface GpaCardProps extends HTMLAttributes<HTMLDivElement> {
  gpa: number | null;
  maxGpa?: number;
  label?: string;
  isPending?: boolean;
}

export function GpaCard({
  className = '',
  gpa,
  isPending = false,
  label = 'Semester GPA',
  maxGpa = 4,
  ...rest
}: GpaCardProps) {
  const percentage = gpa === null ? 0 : Math.min((gpa / maxGpa) * 100, 100);
  const tone = gpa === null ? styles.neutral : gpa >= 3 ? styles.good : gpa >= 2 ? styles.warn : styles.bad;

  return (
    <article aria-label={label} className={[styles.card, className].join(' ')} {...rest}>
      <h2 className={styles.label}>{label}</h2>
      {isPending || gpa === null ? (
        <p className={styles.pending}>Pending</p>
      ) : (
        <>
          <p className={[styles.value, tone].join(' ')}>
            {formatGpa(gpa)}
            <span>/{maxGpa.toFixed(1)}</span>
          </p>
          <div
            aria-label={`${label} performance`}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={Math.round(percentage)}
            className={styles.track}
            role="progressbar"
          >
            <span className={styles.bar} style={{ width: `${percentage}%` }} />
          </div>
          <p className={styles.helper}>Performance: {formatPercentage(percentage)}</p>
        </>
      )}
    </article>
  );
}

