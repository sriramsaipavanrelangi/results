import { useEffect } from 'react';
import { fetchSemesters } from '../store/slices/resultsSlice';
import { selectError, selectIsSemestersLoading, selectSemesters } from '../store/selectors';
import { useAppDispatch, useAppSelector } from '../store/hooks';

export function useSemesters(studentId: string) {
  const dispatch = useAppDispatch();
  const semesters = useAppSelector(selectSemesters);
  const isLoading = useAppSelector(selectIsSemestersLoading);
  const error = useAppSelector(selectError);

  useEffect(() => {
    if (studentId && semesters.length === 0 && !isLoading) {
      void dispatch(fetchSemesters(studentId));
    }
  }, [dispatch, isLoading, semesters.length, studentId]);

  return { semesters, isLoading, error };
}

