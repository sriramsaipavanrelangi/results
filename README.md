# Student Semester Result Dashboard

React, TypeScript, Redux Toolkit, and Tailwind implementation for the student semester result dashboard.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:5173/dashboard`.

## Environment

Use `REACT_APP_*` variables. Vite is configured with `envPrefix: 'REACT_APP_'`.

```env
REACT_APP_API_URL=http://localhost:3000/api
REACT_APP_USE_MOCK_API=true
REACT_APP_ENVIRONMENT=development
REACT_APP_LOG_LEVEL=debug
```

## Scripts

- `npm run dev`: start Vite.
- `npm run type-check`: run TypeScript strict checks.
- `npm run lint`: run ESLint.
- `npm run test`: run Jest with coverage.
- `npm run build`: type-check and build production assets.
- `npm run test:e2e`: run Cypress after the dev server is running.

## Architecture

- `src/services/api`: API schemas, real API wrapper, mock API wrapper.
- `src/store`: Redux slices, selectors, typed hooks, and state documentation.
- `src/components/dashboard`: feature components, each in a dedicated folder.
- `src/hooks`: cache-aware result loading, semester loading, local storage, debounce.
- `public/sw.js`: read-only offline fallback for static assets and result responses.

## Mock API Scenarios

Set `sessionStorage["mock-api-scenario"]` to one of:

- `network`
- `timeout`
- `offline`
- `unauthorized`
- `invalid-data`

Clear the value to return to normal mock responses.

