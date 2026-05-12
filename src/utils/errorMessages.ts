import type { ApiErrorCode } from '../types';

export function normalizeErrorCode(message: string | undefined): ApiErrorCode {
  const code = (message ?? '').toUpperCase();

  if (code.includes('TIMEOUT') || code.includes('ECONNABORTED')) return 'TIMEOUT';
  if (code.includes('OFFLINE')) return 'OFFLINE';
  if (code.includes('UNAUTHORIZED') || code.includes('401')) return 'UNAUTHORIZED';
  if (code.includes('INVALID_DATA') || code.includes('ZOD')) return 'INVALID_DATA';
  if (code.includes('NO_RESULTS')) return 'NO_RESULTS';
  if (code.includes('NETWORK')) return 'NETWORK';

  return 'UNKNOWN';
}

export function getUserErrorMessage(error: string | null | undefined): string {
  switch (normalizeErrorCode(error ?? undefined)) {
    case 'TIMEOUT':
      return 'The request timed out. Please try again.';
    case 'OFFLINE':
      return 'Offline - Please check your connection.';
    case 'UNAUTHORIZED':
      return 'Unauthorized - Access Denied.';
    case 'INVALID_DATA':
      return 'Data unavailable for this semester. Please contact support.';
    case 'NO_RESULTS':
      return 'No results available for this semester.';
    case 'NETWORK':
      return 'Unable to load results. Please check your connection and try again.';
    case 'UNKNOWN':
    default:
      return 'Unable to load results. Please try again.';
  }
}

