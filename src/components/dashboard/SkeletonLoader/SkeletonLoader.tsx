import { TableSkeleton } from '../TableSkeleton';
import styles from './SkeletonLoader.module.scss';

export function SkeletonLoader() {
  return (
    <div aria-busy="true" aria-label="Loading results" className={styles.wrapper}>
      <div className={styles.cards}>
        <span />
        <span />
        <span />
      </div>
      <TableSkeleton rows={5} />
    </div>
  );
}

