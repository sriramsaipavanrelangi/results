import { RotateCw } from 'lucide-react';
import { Button } from '../../common';
import { getUserErrorMessage } from '../../../utils/errorMessages';
import styles from './ErrorState.module.scss';

export interface ErrorStateProps {
  error: string | null;
  onRetry: () => void;
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div aria-live="polite" className={styles.error} role="alert">
      <h2>Failed to Load Results</h2>
      <p>{getUserErrorMessage(error)}</p>
      <Button icon={<RotateCw aria-hidden="true" size={18} />} onClick={onRetry} variant="danger">
        Retry
      </Button>
    </div>
  );
}

