import { AlertTriangle, CheckCircle2, Clock3, XCircle } from 'lucide-react';
import type { HTMLAttributes } from 'react';
import type { SemesterStatus, Subject } from '../../../types';
import styles from './OverallStatusCard.module.scss';

export interface OverallStatusCardProps extends HTMLAttributes<HTMLDivElement> {
  status: SemesterStatus;
  failedSubjects?: Subject[];
}

export function OverallStatusCard({
  className = '',
  failedSubjects = [],
  status,
  ...rest
}: OverallStatusCardProps) {
  const isFailed = status === 'Failed';
  const isPassed = status === 'Passed';
  const Icon = isPassed ? CheckCircle2 : isFailed ? XCircle : Clock3;

  return (
    <article
      aria-label="Overall semester status"
      className={[styles.card, isPassed ? styles.pass : isFailed ? styles.fail : styles.pending, className].join(
        ' '
      )}
      {...rest}
    >
      <div className={styles.header}>
        <Icon aria-hidden="true" size={28} />
        <div>
          <h2>Overall Status</h2>
          <p>{status}</p>
        </div>
      </div>
      {isFailed && failedSubjects.length > 0 ? (
        <div className={styles.failed}>
          <AlertTriangle aria-hidden="true" size={18} />
          <span>Needs attention: {failedSubjects.map((subject) => subject.subjectCode).join(', ')}</span>
        </div>
      ) : null}
    </article>
  );
}

