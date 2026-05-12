import { RefreshCw } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '../../common';
import { useDebounce } from '../../../hooks/useDebounce';
import { useResults } from '../../../hooks/useResults';
import { useSemesters } from '../../../hooks/useSemesters';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { setSelectedSemester } from '../../../store/slices/resultsSlice';
import {
  selectCurrentResults,
  selectError,
  selectIsLoading,
  selectIsOffline,
  selectSelectedSemesterId,
  selectSemesters,
} from '../../../store/selectors';
import { EmptyState } from '../EmptyState';
import { ErrorState } from '../ErrorState';
import { ResultsContent } from '../ResultsContent';
import { SemesterSelector } from '../SemesterSelector';
import { SkeletonLoader } from '../SkeletonLoader';
import styles from './ResultDashboard.module.scss';

const CURRENT_STUDENT_ID = 'student-001';

export function ResultDashboard() {
  const dispatch = useAppDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedSemesterId = useAppSelector(selectSelectedSemesterId);
  const semesters = useAppSelector(selectSemesters);
  const results = useAppSelector(selectCurrentResults);
  const isLoading = useAppSelector(selectIsLoading);
  const error = useAppSelector(selectError);
  const isOffline = useAppSelector(selectIsOffline);
  const semesterFromUrl = searchParams.get('semester');

  useSemesters(CURRENT_STUDENT_ID);

  const effectiveSemesterId = semesterFromUrl || selectedSemesterId || semesters[0]?.semesterId || null;
  const debouncedSemesterId = useDebounce(effectiveSemesterId, 300);
  const { refresh } = useResults(CURRENT_STUDENT_ID, debouncedSemesterId);

  useEffect(() => {
    if (!semesterFromUrl && semesters[0]?.semesterId) {
      setSearchParams({ semester: semesters[0].semesterId }, { replace: true });
    }
  }, [semesterFromUrl, semesters, setSearchParams]);

  useEffect(() => {
    if (effectiveSemesterId && effectiveSemesterId !== selectedSemesterId) {
      dispatch(setSelectedSemester(effectiveSemesterId));
    }
  }, [dispatch, effectiveSemesterId, selectedSemesterId]);

  const hasNoResults = useMemo(() => !isLoading && !error && !results, [error, isLoading, results]);

  const handleSemesterChange = (semesterId: string) => {
    if (!semesterId) return;
    setSearchParams({ semester: semesterId });
    dispatch(setSelectedSemester(semesterId));
  };

  return (
    <main className={styles.dashboard} id="main-content">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Academic results</p>
          <h1>Student Results</h1>
        </div>
        <div className={styles.actions}>
          <SemesterSelector
            disabled={semesters.length === 0}
            onSemesterChange={handleSemesterChange}
            value={effectiveSemesterId ?? ''}
          />
          <Button
            disabled={!effectiveSemesterId || isLoading}
            icon={<RefreshCw aria-hidden="true" size={18} />}
            onClick={refresh}
            variant="secondary"
          >
            Refresh
          </Button>
        </div>
      </header>

      {isOffline && results ? (
        <div className={styles.offline} role="status">
          Offline mode: showing the last cached result.
        </div>
      ) : null}

      {isLoading && !results ? <SkeletonLoader /> : null}
      {error && !results ? <ErrorState error={error} onRetry={refresh} /> : null}
      {results ? <ResultsContent results={results} /> : null}
      {hasNoResults ? <EmptyState semesters={semesters} /> : null}
    </main>
  );
}

