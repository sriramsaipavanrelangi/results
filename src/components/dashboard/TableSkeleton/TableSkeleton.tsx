import styles from './TableSkeleton.module.scss';

export interface TableSkeletonProps {
  rows?: number;
}

export function TableSkeleton({ rows = 5 }: TableSkeletonProps) {
  return (
    <div aria-label="Loading results table" aria-busy="true" className={styles.skeleton}>
      {Array.from({ length: rows }).map((_, index) => (
        <div className={styles.row} key={index}>
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}

