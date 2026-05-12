import { useCallback, useEffect } from 'react';
import {
  fetchResults,
  hydrateCachedResult,
  invalidateCache,
  type ResultsState,
} from '../store/slices/resultsSlice';
import {
  selectCacheTimestamp,
  selectCurrentResults,
  selectError,
  selectIsLoading,
  selectResultsBySemester,
} from '../store/selectors';
import { useAppDispatch, useAppSelector } from '../store/hooks';

const CACHE_TTL_MS = 10 * 60 * 1000;

const isFresh = (timestamp: number | undefined): boolean =>
  typeof timestamp === 'number' && Date.now() - timestamp < CACHE_TTL_MS;

export function useResults(studentId: string, semesterId: string | null) {
  const dispatch = useAppDispatch();
  const results = useAppSelector(selectCurrentResults);
  const isLoading = useAppSelector(selectIsLoading);
  const error = useAppSelector(selectError);
  const cacheTimestamp = useAppSelector(selectCacheTimestamp);
  const resultsBySemester = useAppSelector(selectResultsBySemester);

  const load = useCallback(
    (force = false) => {
      if (!studentId || !semesterId) {
        return;
      }

      const cached = resultsBySemester[semesterId];
      if (!force && cached && isFresh(cacheTimestamp[semesterId])) {
        dispatch(hydrateCachedResult(cached));
        return;
      }

      void dispatch(fetchResults({ studentId, semesterId, force }));
    },
    [cacheTimestamp, dispatch, resultsBySemester, semesterId, studentId]
  );

  useEffect(() => {
    load(false);
  }, [load]);

  const refresh = useCallback(() => {
    if (semesterId) {
      dispatch(invalidateCache(semesterId));
      load(true);
    }
  }, [dispatch, load, semesterId]);

  return { results, isLoading, error, refresh };
}

export type UseResultsState = Pick<ResultsState, 'currentResults' | 'isLoading' | 'error'>;

