# Runbook

## Local Verification

1. `npm run type-check`
2. `npm run lint`
3. `npm run test`
4. `npm run build`

## Rollback

The dashboard is route-isolated at `/dashboard`. Roll back by reverting the feature branch deployment or disabling the route from the host app router.

## Common Issues

- Empty page: verify `REACT_APP_USE_MOCK_API=true` for local work.
- Unauthorized: verify backend session cookie is valid.
- Offline fallback missing: load a result successfully once before testing offline mode.

