# Results API Contract

## GET `/api/results/:studentId/:semesterId`

Returns a single semester result.

```json
{
  "resultId": "result-sem-3",
  "studentId": "student-001",
  "semesterId": "sem-3",
  "subjects": [],
  "semesterGpa": 3.52,
  "cumulativeGpa": 3.46,
  "status": "Passed",
  "warnings": [],
  "createdAt": "2025-12-20T10:00:00Z"
}
```

## GET `/api/students/:studentId/semesters`

Returns semesters sorted latest-first by the frontend.

## Error Handling

Frontend maps network, timeout, offline, unauthorized, invalid data, and no-results failures to user-friendly messages. Invalid data is blocked before entering Redux by Zod validation.

