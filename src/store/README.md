# Redux State

The frontend uses Redux Toolkit as the single source of truth for dashboard state.

## Domains

- `results`: semesters, selected semester, fetched results, cache timestamps, loading/error state, table sorting, and offline fallback state.
- `ui`: dark-mode preference and other presentation settings.

## Result Cache

`results.resultsBySemester` stores successful responses by `semesterId`.
`results.cacheTimestamp` stores the fetch time for each semester. The dashboard treats a cache entry as fresh for 10 minutes.
`results.lastSuccessfulResults` preserves stale data for the offline and stale-while-error user experience.

## Data Flow

User action dispatches a Redux action or thunk. The reducer updates state. Memoized selectors derive table sorting, failed subjects, GPA, and CGPA. Components read only through typed selectors.

