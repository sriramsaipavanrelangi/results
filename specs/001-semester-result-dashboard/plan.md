# Implementation Plan: UC001 - Student Semester Result Dashboard

**Feature ID**: UC001  
**Branch**: `001-semester-result-dashboard`  
**Date**: 2026-05-12  
**Spec**: [spec.md](spec.md)  

---

## Executive Summary

This document outlines the technical approach for implementing the Student Semester Result Dashboard—a React-based feature enabling students to view semester-wise academic results with responsive, accessible UI. The implementation leverages React 18, TypeScript strict mode, Tailwind CSS, Redux Toolkit for state management, and a mock API layer for frontend development decoupled from backend readiness.

**Key Deliverables**:
- 10 reusable React components
- Redux slice for results management
- 5 custom hooks for data fetching/filtering
- API service layer with mock implementation
- 25+ unit/integration tests
- E2E test suite (3 critical flows)
- Accessibility audit (WCAG 2.1 AA)
- Responsive design (mobile-first)
- Dark mode support

---

## Technical Context

### Stack & Versions

| Component | Details |
|-----------|---------|
| **Framework** | React 18.2+ |
| **Language** | TypeScript 5.0+ (strict mode enabled) |
| **Styling** | Tailwind CSS 3.3+ with CSS Modules for component-specific styles |
| **Routing** | React Router v6+ (BrowserRouter, Routes, useParams, useNavigate) |
| **HTTP Client** | Axios 1.6+ with request/response interceptors |
| **State Management** | Redux Toolkit 1.9+ with Redux Thunk for async operations |
| **Build Tool** | Vite 4.3+ (HMR support, fast bundling) |
| **Testing** | Jest 29+, React Testing Library 14+, Cypress 13+ |
| **Linting** | ESLint 8+ (typescript-eslint), Prettier 3+ |
| **Accessibility** | jest-axe 8+, axe DevTools |
| **Package Manager** | npm 9+ or yarn 3+ |

### Performance Targets

- **Lighthouse**: Performance ≥85, Accessibility ≥95
- **Core Web Vitals**: LCP ≤2.5s, CLS ≤0.1, FID ≤100ms
- **Bundle Size**: ≤50KB (gzipped, feature-specific)
- **Test Coverage**: ≥80% (unit + integration combined)

### Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari 14+, Chrome Android 90+)

---

## Architecture Decisions

### 1. Component Architecture (Component-First)

**Decision**: Build feature as a collection of small, reusable, independently testable components following the Constitution's Component-First principle.

**Rationale**:
- Each component has single responsibility (SRP)
- Components are testable in isolation
- Promotes reusability across features
- Enables parallel development

**Implementation**:
```
Core Dashboard Container (ResultDashboard.tsx)
├── Sidebar/Header
│   └── SemesterSelector.tsx         # Dropdown for semester selection
├── Summary Section
│   ├── GpaCard.tsx                 # Semester GPA display
│   ├── CgpaCard.tsx                # Cumulative GPA display
│   └── OverallStatusCard.tsx        # Pass/Fail status
└── Results Section
    └── SubjectMarksTable.tsx         # Sortable marks table with skeleton/error states
        ├── TableHeader.tsx           # Column headers with sort indicators
        ├── TableRow.tsx              # Individual subject row
        ├── TableSkeleton.tsx         # Loading placeholder
        └── EmptyState.tsx            # No results message
```

### 2. State Management (Redux Toolkit)

**Decision**: Use Redux Toolkit with slices, selectors, and Thunks for predictable state management.

**Rationale**:
- Centralized state enforces consistency
- Redux DevTools enable time-travel debugging
- Selectors provide memoized derived state
- Thunks handle async API calls with loading/error/success states

**Store Structure**:
```typescript
{
  results: {
    // Current semester selection
    selectedSemesterId: string | null,
    
    // Fetched data
    semesters: Semester[],
    currentResults: Result | null,
    
    // Loading & error states
    isLoading: boolean,
    error: string | null,
    
    // Cache metadata
    cacheTimestamp: number,
    lastFetchedSemesterId: string | null,
  }
}
```

### 3. API Integration (Service Layer + Mock)

**Decision**: Create a service layer (`src/services/api/`) that abstracts HTTP client details; implement mock API for frontend development.

**Rationale**:
- Decouples UI from HTTP client implementation
- Easy to swap Axios with Fetch API later
- Mock API allows parallel frontend/backend development
- Service layer facilitates testing (mock dependencies)

**Implementation**:
```
src/services/api/
├── client.ts                        # Axios instance with interceptors
├── resultsApi.ts                    # Results API endpoints
├── mockData.ts                      # Mock student data
├── mockService.ts                   # Mock API implementation (returns promises)
└── types.ts                         # API request/response types (Zod schemas)
```

### 4. Routing Structure

**Decision**: Single route for the results dashboard; semester selection is stored in the `?semester=<semesterId>` query param and mirrored into Redux state.

**Rationale**:
- Simplifies routing; semester is route state, not a separate page
- Enables bookmarking and browser back/forward behavior (e.g., `/dashboard?semester=3`)
- Avoids nested routes; one component owns data fetching

**Routes**:
```typescript
<Routes>
  <Route path="/dashboard" element={<ResultDashboard />} />
  {/* Nested routes for future features (export, appeals, etc.) */}
</Routes>
```

### 5. Styling Approach (Tailwind + CSS Modules)

**Decision**: Utility-first Tailwind CSS for spacing, typography, colors; CSS Modules for component-specific styles to avoid global CSS conflicts.

**Rationale**:
- Tailwind accelerates development with no custom CSS needed
- CSS Modules ensure component isolation (no naming conflicts)
- Consistent design tokens via Tailwind config
- Dark mode support via `dark:` prefix

**Example**:
```jsx
// Component.tsx
import styles from './Component.module.scss';

export const Component = () => (
  <div className="p-4 bg-white dark:bg-slate-900">
    <table className={styles.resultsTable}>
      {/* Tailwind for layout, modules for specifics */}
    </table>
  </div>
);
```

### 6. Data Fetching & Caching (Redux Toolkit)

**Decision**: Use Redux Toolkit and Redux Thunk for all async data fetching; implement cache with 10-minute TTL and event-based invalidation.

**Rationale**:
- Redux holds the single source of truth for selected semester, results, loading/error state, cache metadata, and GPA/CGPA derived values
- 10-minute cache reduces API calls; students don't expect real-time updates
- Manual refresh button invalidates cache immediately
- API errors don't clear cached data (stale-while-error pattern)
- No separate query-cache library is used so the implementation remains aligned with the project constitution.

**Cache Strategy**:
```
Fetch triggered by:
  1. Component mount (if not cached)
  2. Semester selection change
  3. Manual refresh button
  4. Session expiry/re-authentication (force refresh)

Cache invalidation:
  - Time-based: 10 minutes
  - Event-based: On logout, on user settings change
  - Manual: Refresh button, semester change

Offline support:
  - Service Worker caches static assets and the last successful results response
  - Offline mode shows cached results with an offline indicator when available
  - If no cached results exist, show "Offline - Please check your connection."
```

---

## Route Structure

```
/
├── /dashboard                       # Main results dashboard
│   └── ?semester=<semesterId>      # Selected semester query param
├── /                                # Home/landing (auth redirect)
└── /error                           # Error boundary fallback
```

**Navigation Flow**:
```
Login → Home → /dashboard (auto-select latest semester)
                  ↓
              [Semester Dropdown]
                  ↓
          [Fetch & Display Results]
```

---

## Component Breakdown

### Core Components

#### 1. **ResultDashboard** (Container Component)
- **Responsibility**: Orchestrate data fetching, error handling, semester selection
- **Props**: None (route component)
- **State**: Semester selection from `?semester=<semesterId>`, mirrored into Redux for selectors and cache lookup
- **Renders**: SemesterSelector, summary cards, results table with state management
- **Size**: ~150 lines (mostly JSX)

```typescript
interface Props extends React.HTMLAttributes<HTMLDivElement> {}

export const ResultDashboard: React.FC<Props> = () => {
  const dispatch = useDispatch();
  const selectedSemesterId = useSelector(selectSelectedSemesterId);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);
  const results = useSelector(selectCurrentResults);

  useEffect(() => {
    if (!selectedSemesterId) {
      // Load default semester
      dispatch(setSelectedSemester(defaultSemesterId));
    }
  }, [selectedSemesterId, dispatch]);

  const handleSemesterChange = (semesterId: string) => {
    dispatch(setSelectedSemester(semesterId));
    dispatch(fetchResults(semesterId));
  };

  const handleRetry = () => {
    dispatch(fetchResults(selectedSemesterId!));
  };

  return (
    <main className="min-h-screen bg-white dark:bg-slate-900">
      <SemesterSelector 
        onSemesterChange={handleSemesterChange} 
      />
      
      {isLoading && !results ? (
        <SkeletonLoader />
      ) : error ? (
        <ErrorState onRetry={handleRetry} />
      ) : results ? (
        <ResultsContent results={results} />
      ) : (
        <EmptyState />
      )}
    </main>
  );
};
```

#### 2. **SemesterSelector** (Controlled Input Component)
- **Responsibility**: Allow semester selection via dropdown
- **Props**: `onSemesterChange: (semesterId: string) => void`
- **State**: Current selection (controlled by parent)
- **Features**: Keyboard accessible, visual focus indicator
- **Size**: ~100 lines

```typescript
interface Props extends React.HTMLAttributes<HTMLSelectElement> {
  onSemesterChange: (semesterId: string) => void;
  value?: string;
  disabled?: boolean;
}

export const SemesterSelector: React.FC<Props> = ({
  onSemesterChange,
  value,
  disabled = false,
  className,
  ...rest
}) => {
  const semesters = useSelector(selectSemesters);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSemesterChange(e.target.value);
  };

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="semester-select" className="font-semibold">
        Select Semester:
      </label>
      <select
        id="semester-select"
        value={value || ''}
        onChange={handleChange}
        disabled={disabled}
        aria-label="Select semester to view results"
        className={`px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
        {...rest}
      >
        <option value="">-- Choose Semester --</option>
        {semesters.map((sem) => (
          <option key={sem.semesterId} value={sem.semesterId}>
            {sem.semesterLabel} ({sem.academicYear})
          </option>
        ))}
      </select>
    </div>
  );
};
```

#### 3. **SubjectMarksTable** (Data Presentation Component)
- **Responsibility**: Display marks, grades, pass/fail status in sortable table
- **Props**: `results: Result, onSortChange: (column: string) => void`
- **State**: Sort column & direction (controlled by parent or local)
- **Features**: Semantic `<table>`, `aria-sort`, keyboard navigation
- **Size**: ~200 lines

```typescript
interface Props extends React.HTMLAttributes<HTMLTableElement> {
  subjects: Subject[];
  sortBy?: 'name' | 'code' | 'totalMarks' | 'grade';
  sortOrder?: 'asc' | 'desc';
  onSort?: (column: string, order: 'asc' | 'desc') => void;
}

export const SubjectMarksTable: React.FC<Props> = ({
  subjects,
  sortBy = 'code',
  sortOrder = 'asc',
  onSort,
  className,
  ...rest
}) => {
  const handleHeaderClick = (column: string) => {
    const newOrder = sortBy === column && sortOrder === 'asc' ? 'desc' : 'asc';
    onSort?.(column, newOrder);
  };

  const sortedSubjects = [...subjects].sort((a, b) => {
    // Sorting logic
    return 0;
  });

  return (
    <div className="overflow-x-auto border rounded-lg">
      <table 
        className={`w-full border-collapse ${className}`}
        role="grid"
        aria-label="Student marks and grades"
        {...rest}
      >
        <thead className="bg-slate-100 dark:bg-slate-800">
          <tr>
            <th 
              scope="col"
              className="px-4 py-2 text-left font-semibold cursor-pointer hover:bg-slate-200"
              onClick={() => handleHeaderClick('code')}
              aria-sort={sortBy === 'code' ? sortOrder : 'none'}
            >
              Subject Code
              {sortBy === 'code' && (
                <span className="ml-1">
                  {sortOrder === 'asc' ? '▲' : '▼'}
                </span>
              )}
            </th>
            <th scope="col" className="px-4 py-2 text-left">Subject Name</th>
            <th scope="col" className="px-4 py-2 text-right">Internal</th>
            <th scope="col" className="px-4 py-2 text-right">External</th>
            <th scope="col" className="px-4 py-2 text-right">Total</th>
            <th scope="col" className="px-4 py-2 text-center">Grade</th>
            <th scope="col" className="px-4 py-2 text-center">Status</th>
          </tr>
        </thead>
        <tbody>
          {sortedSubjects.map((subject) => (
            <TableRow key={subject.subjectCode} subject={subject} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

interface TableRowProps {
  subject: Subject;
}

const TableRow: React.FC<TableRowProps> = ({ subject }) => {
  const statusClass = subject.status === 'Pass' 
    ? 'bg-green-50 dark:bg-green-900/20'
    : 'bg-red-50 dark:bg-red-900/20';

  return (
    <tr className={statusClass}>
      <td className="px-4 py-2 font-mono text-sm">{subject.subjectCode}</td>
      <td className="px-4 py-2">{subject.subjectName}</td>
      <td className="px-4 py-2 text-right">{subject.internalMarks}</td>
      <td className="px-4 py-2 text-right">{subject.externalMarks}</td>
      <td className="px-4 py-2 text-right font-semibold">{subject.totalMarks}</td>
      <td className="px-4 py-2 text-center font-semibold">{subject.grade}</td>
      <td className="px-4 py-2 text-center">
        <span 
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            subject.status === 'Pass'
              ? 'bg-green-200 dark:bg-green-700 text-green-900 dark:text-green-100'
              : 'bg-red-200 dark:bg-red-700 text-red-900 dark:text-red-100'
          }`}
          aria-label={`Subject status: ${subject.status}`}
        >
          {subject.status}
        </span>
      </td>
    </tr>
  );
};
```

#### 4. **GpaCard** (Display Component)
- **Responsibility**: Display semester GPA with visual design
- **Props**: `gpa: number, maxGpa?: number, label?: string`
- **Size**: ~80 lines

```typescript
interface Props extends React.HTMLAttributes<HTMLDivElement> {
  gpa: number;
  maxGpa?: number;
  label?: string;
  isPending?: boolean;
}

export const GpaCard: React.FC<Props> = ({
  gpa,
  maxGpa = 4.0,
  label = 'Semester GPA',
  isPending = false,
  className,
  ...rest
}) => {
  const percentage = (gpa / maxGpa) * 100;
  const statusColor = gpa >= 3.0 ? 'text-green-600' : gpa >= 2.0 ? 'text-yellow-600' : 'text-red-600';

  return (
    <div 
      className={`bg-white dark:bg-slate-800 rounded-lg shadow p-6 ${className}`}
      role="region"
      aria-label={label}
      {...rest}
    >
      <h3 className="text-lg font-semibold mb-4 text-slate-700 dark:text-slate-200">
        {label}
      </h3>
      
      {isPending ? (
        <div className="flex items-center justify-center h-32">
          <span className="text-slate-500">Calculating...</span>
        </div>
      ) : (
        <>
          <div className="text-center mb-4">
            <div className={`text-4xl font-bold ${statusColor}`}>
              {gpa.toFixed(2)}
            </div>
            <div className="text-sm text-slate-500">out of {maxGpa}</div>
          </div>
          
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all ${
                percentage >= 75 ? 'bg-green-500' : percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
              aria-valuenow={Math.round(percentage)}
              aria-valuemin={0}
              aria-valuemax={100}
              role="progressbar"
            />
          </div>
          
          <p className="text-xs text-slate-500 mt-2">
            Performance: {percentage.toFixed(1)}%
          </p>
        </>
      )}
    </div>
  );
};
```

#### 5. **OverallStatusCard** (Display Component)
- **Responsibility**: Display overall pass/fail status with visual indicators
- **Props**: `status: 'Pass' | 'Fail' | 'In Progress', failedSubjects?: Subject[]`
- **Size**: ~100 lines

#### 6. **TableSkeleton** (Loading State)
- **Responsibility**: Placeholder while data is loading
- **Props**: `rows?: number`
- **Size**: ~60 lines

```typescript
export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="animate-pulse">
        {[...Array(rows)].map((_, i) => (
          <div key={i} className="flex gap-4 p-4 border-b bg-slate-50 dark:bg-slate-800">
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded flex-1" />
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16" />
          </div>
        ))}
      </div>
    </div>
  );
};
```

#### 7. **ErrorState** (Error Handling Component)
- **Responsibility**: Display error message with retry button
- **Props**: `error: string, onRetry: () => void`
- **Size**: ~80 lines

#### 8. **EmptyState** (Empty State Component)
- **Responsibility**: Display message when no results available
- **Props**: `message?: string, semesters?: Semester[]`
- **Size**: ~80 lines

#### 9-10. **ResultsContent** & **SkeletonLoader** (Composite Components)
- Layout and composition of summary cards + table
- Responsive grid on mobile/desktop

---

## Folder Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Card/
│   │   │   ├── Card.tsx
│   │   │   ├── Card.module.scss
│   │   │   └── index.ts
│   │   ├── Button/
│   │   ├── Input/
│   │   └── Table/
│   │       ├── Table.tsx
│   │       ├── Table.module.scss
│   │       └── index.ts
│   │
│   └── dashboard/
│       ├── ResultDashboard/
│       │   ├── ResultDashboard.tsx
│       │   ├── ResultDashboard.test.tsx
│       │   ├── ResultDashboard.module.scss
│       │   └── index.ts
│       ├── SemesterSelector/
│       ├── SubjectMarksTable/
│       ├── GpaCard/
│       ├── CgpaCard/
│       ├── OverallStatusCard/
│       ├── TableSkeleton/
│       ├── ErrorState/
│       ├── EmptyState/
│       ├── ResultsContent/
│       ├── SkeletonLoader/
│       └── index.ts
│
├── store/
│   ├── index.ts                     # Configure store
│   ├── hooks.ts                     # Custom hooks (useAppDispatch, useAppSelector)
│   ├── README.md                    # State shape and entity relationships
│   └── slices/
│       ├── resultsSlice.ts          # Results reducer, actions, thunks
│       ├── authSlice.ts             # (from existing project)
│       └── uiSlice.ts               # Dark mode toggle, etc.
│
├── services/
│   └── api/
│       ├── client.ts                # Axios instance with interceptors
│       ├── resultsApi.ts            # Results endpoints
│       ├── mockData.ts              # Mock student data
│       ├── mockService.ts           # Mock API implementation
│       ├── types.ts                 # API request/response schemas (Zod)
│       └── index.ts                 # Export public API
│
├── hooks/
│   ├── useResults.ts                # Fetch results, handle loading/error
│   ├── useSemesters.ts              # Fetch available semesters
│   ├── useLocalStorage.ts           # Persist dark mode preference
│   └── useDebounce.ts               # Debounce semester selection
│
├── types/
│   ├── student.ts                   # Student entity types
│   ├── result.ts                    # Result entity types
│   └── index.ts                     # Re-export all types
│
├── utils/
│   ├── formatting.ts                # Format GPA, marks, dates
│   ├── validation.ts                # Validate marks, GPA ranges
│   ├── gpaCalculation.ts            # Calculate semester GPA, CGPA
│   └── mock.ts                      # Generate mock data
│
├── styles/
│   ├── globals.scss                 # Global styles, CSS resets
│   ├── variables.scss               # Design tokens (colors, spacing)
│   ├── theme.ts                     # Tailwind dark mode config
│   └── responsive.scss              # Media query breakpoints
│
├── pages/
│   └── Dashboard.tsx                # Route component (wraps ResultDashboard)
│
├── App.tsx                          # Root component with routes
├── main.tsx                         # Vite entry point
└── vite-env.d.ts                    # Vite type definitions
```

---

**Component folder convention**: Every component in `src/components/` MUST be implemented as a dedicated folder, even where the tree is abbreviated. For example, `src/components/dashboard/GpaCard/` contains `GpaCard.tsx`, `GpaCard.test.tsx`, `GpaCard.module.scss`, and `index.ts`. Shared components follow the same pattern under `src/components/common/<ComponentName>/`.

**State documentation**: `src/store/README.md` documents Redux domains, state shape, cache metadata, selector responsibilities, and entity relationships before implementation begins.

## API Integration Approach

### 1. Service Layer Architecture

**Goal**: Decouple UI from HTTP client; enable mock API for frontend development.

**File: `src/services/api/types.ts`**

```typescript
import { z } from 'zod';

// Request schemas
export const FetchResultsRequestSchema = z.object({
  studentId: z.string(),
  semesterId: z.string(),
});

// Response schemas
export const SubjectSchema = z.object({
  subjectCode: z.string(),
  subjectName: z.string(),
  internalMarks: z.number().min(0).max(100),
  externalMarks: z.number().min(0).max(100),
  totalMarks: z.number().min(0).max(200),
  grade: z.enum(['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F']),
  creditHours: z.number().positive(),
  status: z.enum(['Pass', 'Fail']),
});

export const ResultSchema = z.object({
  resultId: z.string(),
  studentId: z.string(),
  semesterId: z.string(),
  semesterNumber: z.number(),
  academicYear: z.string(),
  subjects: z.array(SubjectSchema),
  semesterGpa: z.number().min(0).max(4.0),
  cumulativeGpa: z.number().min(0).max(4.0),
  status: z.enum(['Pass', 'Fail', 'In Progress']),
  createdAt: z.string().datetime(),
});

export const SemesterSchema = z.object({
  semesterId: z.string(),
  semesterNumber: z.number(),
  semesterLabel: z.string(),
  academicYear: z.string(),
  startDate: z.string().date(),
  endDate: z.string().date(),
});

export type Subject = z.infer<typeof SubjectSchema>;
export type Result = z.infer<typeof ResultSchema>;
export type Semester = z.infer<typeof SemesterSchema>;
```

**File: `src/services/api/mockData.ts`**

```typescript
import { Result, Semester } from './types';

export const mockSemesters: Semester[] = [
  {
    semesterId: 'sem-1',
    semesterNumber: 1,
    semesterLabel: 'Semester 1',
    academicYear: '2023-2024',
    startDate: '2023-08-01',
    endDate: '2023-12-15',
  },
  {
    semesterId: 'sem-2',
    semesterNumber: 2,
    semesterLabel: 'Semester 2',
    academicYear: '2023-2024',
    startDate: '2024-01-15',
    endDate: '2024-05-30',
  },
  // More semesters...
];

export const mockResults: Record<string, Result> = {
  'sem-2': {
    resultId: 'result-sem-2',
    studentId: 'student-001',
    semesterId: 'sem-2',
    semesterNumber: 2,
    academicYear: '2023-2024',
    subjects: [
      {
        subjectCode: 'CS201',
        subjectName: 'Data Structures',
        internalMarks: 35,
        externalMarks: 65,
        totalMarks: 100,
        grade: 'A',
        creditHours: 4,
        status: 'Pass',
      },
      {
        subjectCode: 'CS202',
        subjectName: 'Database Systems',
        internalMarks: 28,
        externalMarks: 58,
        totalMarks: 86,
        grade: 'B+',
        creditHours: 4,
        status: 'Pass',
      },
      {
        subjectCode: 'CS203',
        subjectName: 'Operating Systems',
        internalMarks: 32,
        externalMarks: 35,
        totalMarks: 67,
        grade: 'C+',
        creditHours: 3,
        status: 'Pass',
      },
      // More subjects...
    ],
    semesterGpa: 3.45,
    cumulativeGpa: 3.42,
    status: 'Pass',
    createdAt: '2024-06-15T10:00:00Z',
  },
};
```

**File: `src/services/api/client.ts`**

```typescript
import axios, { AxiosError, AxiosResponse } from 'axios';

const API_URL = import.meta.env.REACT_APP_API_URL || 'http://localhost:3000/api';

export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 5000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: credentials are sent via secure httpOnly cookies.
apiClient.interceptors.request.use((config) => {
  return config;
});

// Response interceptor: Handle errors globally
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Session expired; redirect to login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```

**File: `src/services/api/resultsApi.ts`**

```typescript
import apiClient from './client';
import { ResultSchema, SemesterSchema, Result, Semester } from './types';

export const resultsApi = {
  /**
   * Fetch results for a specific student and semester
   */
  async fetchResults(studentId: string, semesterId: string): Promise<Result> {
    const response = await apiClient.get(`/results/${studentId}/${semesterId}`);
    const validated = ResultSchema.parse(response.data);
    return validated;
  },

  /**
   * Fetch all semesters for a student
   */
  async fetchSemesters(studentId: string): Promise<Semester[]> {
    const response = await apiClient.get(`/students/${studentId}/semesters`);
    const validated = response.data.map((s: unknown) => SemesterSchema.parse(s));
    return validated;
  },

  /**
   * Fetch current student ID (from auth context)
   */
  async fetchCurrentStudentId(): Promise<string> {
    const response = await apiClient.get('/auth/me');
    return response.data.studentId;
  },
};
```

**File: `src/services/api/mockService.ts`** (Replaces real API during development)

```typescript
import { mockResults, mockSemesters } from './mockData';
import { Result, Semester, ResultSchema } from './types';

/**
 * Mock API service - simulates backend responses
 * Swap this with real API in resultsApi.ts by toggling USE_MOCK_API env var
 */
export const mockService = {
  async fetchResults(studentId: string, semesterId: string): Promise<Result> {
    // Simulate network latency (500-1500ms)
    await new Promise((resolve) => setTimeout(resolve, Math.random() * 1000 + 500));

    // Simulate occasional failures (1/20 chance)
    if (Math.random() < 0.05) {
      throw new Error('Failed to fetch results. Please try again.');
    }

    const result = mockResults[semesterId];
    if (!result) {
      throw new Error('No results available for this semester');
    }

    return ResultSchema.parse(result);
  },

  async fetchSemesters(studentId: string): Promise<Semester[]> {
    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 300));
    return mockSemesters;
  },

  async fetchCurrentStudentId(): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return 'student-001';
  },
};
```

### 2. Using Mock vs Real API

**File: `src/services/api/index.ts`**

```typescript
import { resultsApi } from './resultsApi';
import { mockService } from './mockService';

// Toggle between mock and real API via environment variable.
// Vite is configured with envPrefix: 'REACT_APP_' to match constitution naming.
const USE_MOCK_API = import.meta.env.REACT_APP_USE_MOCK_API === 'true';

export const apiService = USE_MOCK_API ? mockService : resultsApi;
export * from './types';
```

**.env.development**
```
REACT_APP_API_URL=http://localhost:3000/api
REACT_APP_USE_MOCK_API=true
```

**.env.production**
```
REACT_APP_API_URL=https://api.production.com
REACT_APP_USE_MOCK_API=false
```

---

## State Management Approach (Redux Toolkit)

### 1. Results Slice

**File: `src/store/slices/resultsSlice.ts`**

```typescript
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { apiService, Result, Semester } from '../../services/api';
import { ResultSchema } from '../../services/api/types';

type SortColumn = 'code' | 'name' | 'totalMarks' | 'grade';

interface ResultsState {
  // Semesters
  semesters: Semester[];
  selectedSemesterId: string | null;
  
  // Results
  currentResults: Result | null;
  previousResults: Record<string, Result>;
  
  // Loading states
  isLoading: boolean;
  isSemestersLoading: boolean;
  
  // Error handling
  error: string | null;
  isOffline: boolean;
  
  // Caching
  cacheTimestamp: Record<string, number>;
  lastFetchedSemesterId: string | null;
  lastSuccessfulResults: Record<string, Result>;
  
  // UI
  sortBy: SortColumn;
  sortOrder: 'asc' | 'desc';
}

const initialState: ResultsState = {
  semesters: [],
  selectedSemesterId: null,
  currentResults: null,
  previousResults: {},
  isLoading: false,
  isSemestersLoading: false,
  error: null,
  isOffline: false,
  cacheTimestamp: {},
  lastFetchedSemesterId: null,
  lastSuccessfulResults: {},
  sortBy: 'code',
  sortOrder: 'asc',
};

// Async thunks
export const fetchSemesters = createAsyncThunk(
  'results/fetchSemesters',
  async (studentId: string, { rejectWithValue }) => {
    try {
      const semesters = await apiService.fetchSemesters(studentId);
      return semesters;
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

export const fetchResults = createAsyncThunk(
  'results/fetchResults',
  async (
    { studentId, semesterId }: { studentId: string; semesterId: string },
    { rejectWithValue }
  ) => {
    try {
      const result = await apiService.fetchResults(studentId, semesterId);
      return result;
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

// Slice
const resultsSlice = createSlice({
  name: 'results',
  initialState,
  reducers: {
    setSelectedSemester: (state, action: PayloadAction<string>) => {
      state.selectedSemesterId = action.payload;
      state.error = null; // Clear error when changing semester
    },
    clearError: (state) => {
      state.error = null;
    },
    setSortBy: (state, action: PayloadAction<{ sortBy: SortColumn; sortOrder: 'asc' | 'desc' }>) => {
      state.sortBy = action.payload.sortBy;
      state.sortOrder = action.payload.sortOrder;
    },
    invalidateCache: (state, action: PayloadAction<string>) => {
      delete state.cacheTimestamp[action.payload];
    },
  },
  extraReducers: (builder) => {
    // Fetch Semesters
    builder
      .addCase(fetchSemesters.pending, (state) => {
        state.isSemestersLoading = true;
      })
      .addCase(fetchSemesters.fulfilled, (state, action) => {
        state.isSemestersLoading = false;
        state.semesters = action.payload;
        
        // Auto-select latest semester if none selected
        if (!state.selectedSemesterId && action.payload.length > 0) {
          state.selectedSemesterId = action.payload[0].semesterId;
        }
      })
      .addCase(fetchSemesters.rejected, (state, action) => {
        state.isSemestersLoading = false;
        state.error = action.payload as string;
      });

    // Fetch Results
    builder
      .addCase(fetchResults.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchResults.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentResults = action.payload;
        state.lastFetchedSemesterId = action.payload.semesterId;
        state.cacheTimestamp[action.payload.semesterId] = Date.now();
        
        // Store in cache
        state.previousResults[action.payload.semesterId] = action.payload;
      })
      .addCase(fetchResults.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        // Keep previously loaded data (stale-while-error)
      });
  },
});

export const { setSelectedSemester, clearError, setSortBy, invalidateCache } = resultsSlice.actions;
export default resultsSlice.reducer;
```

### 2. Selectors

**File: `src/store/selectors.ts`**

```typescript
import { RootState } from './index';
import { createSelector } from '@reduxjs/toolkit';
import { calculateSemesterGpa, calculateCumulativeGpa } from '../utils/gpaCalculation';

// Simple selectors
export const selectSemesters = (state: RootState) => state.results.semesters;
export const selectSelectedSemesterId = (state: RootState) => state.results.selectedSemesterId;
export const selectCurrentResults = (state: RootState) => state.results.currentResults;
export const selectIsLoading = (state: RootState) => state.results.isLoading;
export const selectError = (state: RootState) => state.results.error;
export const selectSortBy = (state: RootState) => state.results.sortBy;
export const selectSortOrder = (state: RootState) => state.results.sortOrder;

// Memoized selectors (recompute only if dependencies change)
export const selectSortedSubjects = createSelector(
  [selectCurrentResults, selectSortBy, selectSortOrder],
  (results, sortBy, sortOrder) => {
    if (!results) return [];

    const sorted = [...results.subjects].sort((a, b) => {
      let aVal: string | number = a.subjectCode;
      let bVal: string | number = b.subjectCode;

      switch (sortBy) {
        case 'name':
          aVal = a.subjectName;
          bVal = b.subjectName;
          break;
        case 'totalMarks':
          aVal = a.totalMarks;
          bVal = b.totalMarks;
          break;
        case 'grade':
          aVal = a.grade;
          bVal = b.grade;
          break;
      }

      const comparison =
        typeof aVal === 'number' && typeof bVal === 'number'
          ? aVal - bVal
          : String(aVal).localeCompare(String(bVal));

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }
);

export const selectFailedSubjects = createSelector(
  [selectCurrentResults],
  (results) => results?.subjects.filter((s) => s.status === 'Fail') || []
);

export const selectSemesterGpa = createSelector(
  [selectCurrentResults],
  (results) => (results ? calculateSemesterGpa(results.subjects) : null)
);

export const selectCumulativeGpa = createSelector(
  [selectSemesters],
  (semesters) => calculateCumulativeGpa(semesters)
);
```

### 3. Store Configuration

**File: `src/store/index.ts`**

```typescript
import { configureStore } from '@reduxjs/toolkit';
import resultsReducer from './slices/resultsSlice';
import authReducer from './slices/authSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    results: resultsReducer,
    auth: authReducer,
    ui: uiReducer,
  },
  devTools: import.meta.env.DEV, // Enable Redux DevTools in development
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

**File: `src/store/hooks.ts`**

```typescript
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from './index';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

---

## Custom Hooks

### 1. **useResults** - Fetch and manage results

**File: `src/hooks/useResults.ts`**

```typescript
import { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchResults, fetchSemesters, invalidateCache } from '../store/slices/resultsSlice';
import { selectIsLoading, selectError, selectCurrentResults } from '../store/selectors';

const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

export const useResults = (studentId: string, semesterId: string) => {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectIsLoading);
  const error = useAppSelector(selectError);
  const results = useAppSelector(selectCurrentResults);
  const cacheTimestamp = useAppSelector((state) => state.results.cacheTimestamp);

  const isCacheValid = () => {
    const cached = cacheTimestamp[semesterId];
    if (!cached) return false;
    return Date.now() - cached < CACHE_DURATION;
  };

  useEffect(() => {
    if (!semesterId) return;

    // Only fetch if not cached
    if (!isCacheValid()) {
      dispatch(fetchResults({ studentId, semesterId }));
    }
  }, [semesterId, studentId, dispatch]);

  const refresh = useCallback(() => {
    dispatch(invalidateCache(semesterId));
    dispatch(fetchResults({ studentId, semesterId }));
  }, [dispatch, studentId, semesterId]);

  return { results, isLoading, error, refresh };
};
```

### 2. **useSemesters** - Fetch available semesters

```typescript
export const useSemesters = (studentId: string) => {
  const dispatch = useAppDispatch();
  const semesters = useAppSelector(selectSemesters);
  const isLoading = useAppSelector((state) => state.results.isSemestersLoading);

  useEffect(() => {
    if (semesters.length === 0 && !isLoading) {
      dispatch(fetchSemesters(studentId));
    }
  }, [studentId, dispatch, semesters.length, isLoading]);

  return { semesters, isLoading };
};
```

### 3. **useDebounce** - Debounce semester selection

```typescript
export const useDebounce = <T>(value: T, delayMs: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => clearTimeout(handler);
  }, [value, delayMs]);

  return debouncedValue;
};
```

---

## UI/UX Implementation Plan

### 1. Design System Integration

**File: `tailwind.config.js`**

```javascript
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          // ...
          600: '#0284c7',
          // ...
        },
        success: {
          50: '#f0fdf4',
          // ...
          600: '#16a34a',
        },
        error: {
          50: '#fef2f2',
          // ...
          600: '#dc2626',
        },
      },
      spacing: {
        // Enforce 4px baseline spacing
        0: '0',
        1: '0.25rem', // 4px
        2: '0.5rem',
        3: '0.75rem',
        4: '1rem',
        // ...
      },
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'), // Better form styling
  ],
  darkMode: 'class', // Enable dark mode
};
```

### 2. Color Palette (Light & Dark)

| Element | Light | Dark |
|---------|-------|------|
| Background | `bg-white` | `dark:bg-slate-900` |
| Text | `text-slate-900` | `dark:text-slate-100` |
| Card | `bg-slate-50` | `dark:bg-slate-800` |
| Border | `border-slate-200` | `dark:border-slate-700` |
| Pass | `bg-green-100` `text-green-900` | `dark:bg-green-900/20 dark:text-green-100` |
| Fail | `bg-red-100` `text-red-900` | `dark:bg-red-900/20 dark:text-red-100` |
| Focus | `ring-blue-500` | `ring-blue-400` |

### 3. Typography

| Element | Size | Weight | LineHeight |
|---------|------|--------|-----------|
| H1 (Page Title) | 2.25rem | 700 | 1.3 |
| H2 (Section) | 1.875rem | 700 | 1.4 |
| H3 (Subsection) | 1.5rem | 600 | 1.5 |
| Body | 1rem | 400 | 1.5 |
| Small | 0.875rem | 400 | 1.5 |

### 4. Spacing Grid

- **Gutters**: 1rem (16px)
- **Section Padding**: 1.5rem (24px)
- **Card Padding**: 1.5rem (24px)
- **Gap Between Cards**: 1.5rem (24px)

### 5. Visual Hierarchy

**Page Layout**:
```
┌─────────────────────────────────────┐
│  Header (sticky)                     │
│  ├─ Title: "Student Results"        │
│  └─ SemesterSelector (dropdown)      │
├─────────────────────────────────────┤
│  Summary Cards (3-column on desktop) │
│  ├─ GpaCard                          │
│  ├─ CgpaCard                         │
│  └─ OverallStatusCard                │
├─────────────────────────────────────┤
│  Results Table                       │
│  ├─ Sortable headers                 │
│  ├─ Subject rows                     │
│  └─ Pagination (if needed)           │
└─────────────────────────────────────┘
```

---

## Accessibility Plan (WCAG 2.1 Level AA)

### 1. Semantic HTML Requirements

```typescript
// ✅ DO: Use semantic HTML
<main className="...">
  <header className="...">...</header>
  <section>
    <h1>Student Results</h1>
    <nav aria-label="Semester selection">...</nav>
  </section>
  <section>
    <h2>Results</h2>
    <table role="grid" aria-labelledby="results-table-caption">
      <caption id="results-table-caption">
        Student marks and grades for the selected semester
      </caption>
      <thead>
        <tr>
          <th scope="col">Subject Code</th>
          {/* ... */}
        </tr>
      </thead>
      <tbody>...</tbody>
    </table>
  </section>
</main>

// ❌ DON'T: Use only div tags
<div>
  <div class="header">...</div>
  <div class="table">...</div>
</div>
```

### 2. Keyboard Navigation

- **Tab Order**: Logical left-to-right, top-to-bottom
- **Focus Indicator**: 2px blue outline (`focus:ring-2 focus:ring-blue-500`)
- **Skip Link**: First element allows skipping to main content
- **Dropdowns**: Arrow keys navigate options, Escape closes

### 3. Screen Reader Support

| Element | ARIA | Purpose |
|---------|------|---------|
| Semester Dropdown | `aria-label="Select semester"` | Describe control purpose |
| GPA Card | `role="region" aria-label="Semester GPA"` | Announce region |
| Table Headers | `scope="col"` / `scope="row"` | Associate headers |
| Table Caption | `<caption>` + `aria-labelledby` | Provide table context |
| Sort Indicator | `aria-sort="ascending"` | Communicate sort state |
| Status Badge | `aria-label="Pass"` | Describe visual-only status |
| Loading Spinner | `aria-label="Loading results"` | Announce loading state |
| Error Message | `role="alert" aria-live="polite"` | Announce errors immediately |

### 4. Color & Contrast

- **Text**: 4.5:1 contrast ratio (normal text)
- **Large Text**: 3:1 contrast (≥18pt or ≥14pt bold)
- **Status Indicators**: Never rely on color alone; use text, icons, patterns
  - Pass: Green badge + checkmark icon + "Pass" text
  - Fail: Red badge + X icon + "Fail" text

### 5. Form Accessibility

```typescript
<div className="mb-4">
  <label htmlFor="semester-select" className="block font-semibold mb-2">
    Select Semester:
  </label>
  <select
    id="semester-select"
    aria-label="Select semester to view results"
    aria-describedby="semester-help"
    className="px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
  >
    {/* Options */}
  </select>
  <p id="semester-help" className="text-sm text-slate-500 mt-1">
    Choose a semester to view your results
  </p>
</div>
```

### 6. Testing Tools & Process

**Automated**:
- jest-axe (unit tests)
- Lighthouse (every build)
- axe DevTools (manual verification)

**Manual**:
- Keyboard navigation (Tab, Enter, Arrow, Escape)
- Screen reader testing (NVDA/JAWS on Windows; VoiceOver on Mac)
- Color contrast verification

---

## Responsive Design Strategy

### Breakpoints

```scss
// Mobile-first approach
$breakpoint-xs: 320px;    // Base (iPhone SE)
$breakpoint-sm: 640px;    // Small tablets
$breakpoint-md: 768px;    // Tablets
$breakpoint-lg: 1024px;   // Desktops
$breakpoint-xl: 1280px;   // Large desktops
$breakpoint-2xl: 1536px;  // Extra large desktops
```

### Layout Strategy

**Mobile (320px)**:
- Single column layout
- Semester dropdown full-width
- Cards stack vertically
- Results table may scroll horizontally inside its own container with key columns always visible; the page itself must not create horizontal scroll or layout breaks
- Touch targets ≥44x44px

**Tablet (768px)**:
- 2-column grid for summary cards
- Table readable without scroll
- Dropdown sized for touch

**Desktop (1024px+)**:
- 3-column grid for summary cards
- Full table with comfortable spacing
- Sidebar (if needed) added

### Implementation

```typescript
// Tailwind responsive classes
<div className="
  grid grid-cols-1        // Mobile: 1 column
  sm:grid-cols-2          // Small: 2 columns
  lg:grid-cols-3          // Desktop: 3 columns
  gap-4 lg:gap-6
">
  {/* Cards */}
</div>

// Mobile-first table: contained table overflow is allowed; page overflow is not.
<div className="overflow-x-auto md:overflow-visible">
  <table className="w-full text-sm md:text-base">
    {/* Table content */}
  </table>
</div>
```

### Touch-Friendly Design

- Buttons & interactive elements: ≥44x44px
- Spacing between clickable items: ≥8px
- Dropdown: Full-width on mobile, normal width on desktop
- Forms: Large input fields on mobile

---

## Loading, Empty, and Error State Handling

### 1. Loading State

**Skeleton Loader**:
```typescript
<div className="space-y-4 animate-pulse">
  <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
  <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-2/3" />
  <div className="space-y-2">
    {[...Array(5)].map((_, i) => (
      <div key={i} className="h-12 bg-slate-200 dark:bg-slate-700 rounded" />
    ))}
  </div>
</div>
```

**Accessibility**: `aria-busy="true" aria-label="Loading results"`

### 2. Empty State

```typescript
<div className="text-center py-12">
  <div className="text-4xl mb-4">📚</div>
  <h3 className="font-semibold mb-2">No Results Available</h3>
  <p className="text-slate-600 dark:text-slate-400 mb-4">
    No results have been published for this semester yet.
  </p>
  <p className="text-sm text-slate-500">
    Available semesters: {semesters.map(s => s.label).join(', ')}
  </p>
</div>
```

### 3. Error State

```typescript
<div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded p-4">
  <h3 className="font-semibold text-red-900 dark:text-red-100 mb-2">
    Failed to Load Results
  </h3>
  <p className="text-red-700 dark:text-red-200 mb-4">
    {error || 'An unexpected error occurred'}
  </p>
  <button
    onClick={onRetry}
    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
  >
    Try Again
  </button>
</div>
```

**Accessibility**: `role="alert" aria-live="polite"`

---

## Testing Strategy

### 1. Unit Tests (Jest + React Testing Library)

**Coverage Target**: ≥80%

**Test Files**:
```
src/components/dashboard/ResultDashboard/ResultDashboard.test.tsx
src/components/dashboard/SemesterSelector/SemesterSelector.test.tsx
src/components/dashboard/SubjectMarksTable/SubjectMarksTable.test.tsx
src/components/dashboard/GpaCard/GpaCard.test.tsx
src/utils/gpaCalculation.test.ts

src/store/__tests__/
├── resultsSlice.test.ts
└── selectors.test.ts

src/services/api/__tests__/
└── resultsApi.test.ts
```

**Example Test**:
```typescript
describe('SubjectMarksTable', () => {
  it('renders subjects and sorts by column click', () => {
    const subjects = [
      { subjectCode: 'CS201', subjectName: 'Data Structures', ... },
      { subjectCode: 'CS202', subjectName: 'Database Systems', ... },
    ];

    const { getByRole } = render(
      <SubjectMarksTable subjects={subjects} />
    );

    // Click sort header
    fireEvent.click(getByRole('columnheader', { name: /subject code/i }));

    // Verify sort indicator
    expect(getByRole('columnheader', { name: /subject code/i }))
      .toHaveAttribute('aria-sort', 'ascending');
  });

  it('is accessible with jest-axe', async () => {
    const { container } = render(<SubjectMarksTable subjects={subjects} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
```

### 2. Integration Tests (React Testing Library)

**Focus**: Full feature flows

```typescript
describe('ResultDashboard - Full Flow', () => {
  it('loads semesters, selects one, and displays results', async () => {
    render(<ResultDashboard />);

    // Wait for semesters to load
    const dropdown = await screen.findByLabelText('Select semester');
    expect(dropdown).toBeInTheDocument();

    // Select a semester
    fireEvent.change(dropdown, { target: { value: 'sem-2' } });

    // Wait for results
    const table = await screen.findByLabelText('Student marks and grades');
    expect(table).toBeInTheDocument();

    // Verify table content
    expect(screen.getByText('CS201')).toBeInTheDocument();
    expect(screen.getByText('Data Structures')).toBeInTheDocument();
  });

  it('handles API errors gracefully', async () => {
    // Mock API to reject
    jest.mock('../services/api', () => ({
      fetchResults: jest.fn().mockRejectedValue(new Error('Network error')),
    }));

    render(<ResultDashboard />);

    // Verify error message appears
    const error = await screen.findByRole('alert');
    expect(error).toHaveTextContent('Failed to Load Results');
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();
  });
});
```

### 3. E2E Tests (Cypress)

**Critical Flows**:
```javascript
describe('Student Semester Result Dashboard - E2E', () => {
  beforeEach(() => {
    cy.visit('/dashboard');
  });

  it('loads and displays semester results', () => {
    cy.get('select[aria-label="Select semester"]').should('be.visible');
    cy.get('select[aria-label="Select semester"]').select('sem-2');
    cy.get('table[aria-label="Student marks and grades"]').should('be.visible');
    cy.get('table tbody tr').should('have.length.greaterThan', 0);
  });

  it('sorts table by clicking headers', () => {
    cy.get('th[aria-sort="none"]').first().click();
    cy.get('th[aria-sort="ascending"]').should('exist');
  });

  it('displays dark mode correctly', () => {
    cy.get('button[aria-label="Toggle dark mode"]').click();
    cy.get('main').should('have.class', 'dark');
  });

  it('shows error on API failure', () => {
    cy.intercept('GET', '/api/results/*/*', { statusCode: 500 });
    cy.visit('/dashboard');
    cy.get('div[role="alert"]').should('contain', 'Failed to Load Results');
  });
});
```

### 4. Accessibility Tests

```typescript
// jest-axe integration
it('meets WCAG 2.1 Level AA standards', async () => {
  const { container } = render(<ResultDashboard />);
  const results = await axe(container, {
    rules: {
      // Exclude vendor prefixes
      'image-alt': { enabled: true },
      'color-contrast': { enabled: true },
    },
  });
  expect(results).toHaveNoViolations();
});
```

---

## Implementation Phases

### Phase 1: Foundation & Setup (Week 1-2)

**Goals**: Project setup, mock API, Redux store, core components

**Tasks**:
1. Create project structure (folders, files, tsconfig)
2. Install & configure dependencies (React, Redux, Tailwind, Vite)
3. Create mock API service & data
4. Build Redux slice & selectors
5. Create base components (Card, Button, Input, Table)
6. Build SemesterSelector & ResultDashboard container
7. Implement error handling & loading states
8. Set up testing infrastructure (Jest, RTL, jest-axe)

**Deliverables**:
- Functional mock dashboard (can select semester, show mock data)
- Redux DevTools accessible
- 80%+ test coverage for reducers/selectors
- ESLint & Prettier passing

### Phase 2: Component Development (Week 3-4)

**Goals**: Build all UI components, wire Redux, implement styling

**Tasks**:
1. Build SubjectMarksTable with sorting
2. Build GpaCard, CgpaCard, OverallStatusCard
3. Build ErrorState, EmptyState, SkeletonLoader
4. Implement dark mode toggle & persistence
5. Add animations (skeleton pulsing, transitions)
6. Build custom hooks (useResults, useSemesters, useDebounce)
7. Test all components with RTL + jest-axe
8. Responsive design testing (mobile, tablet, desktop)

**Deliverables**:
- All 10 components built & tested
- Dark mode fully functional
- Mobile-responsive layout verified
- ≥80% component test coverage

### Phase 3: Integration & Polish (Week 5-6)

**Goals**: Full feature integration, performance optimization, E2E testing

**Tasks**:
1. Connect real API endpoints (swap mock for real service)
2. Implement result caching & invalidation
3. Add debouncing for semester selection
4. Performance optimization (lazy loading, code splitting)
5. Lighthouse audit & optimization
6. E2E test critical flows (Cypress)
7. Accessibility audit (manual + automated)
8. Documentation (README, JSDoc, Storybook)

**Deliverables**:
- Full feature working with real/mock API
- Lighthouse: Performance ≥85, Accessibility ≥95
- Core Web Vitals: LCP ≤2.5s, CLS ≤0.1
- 3+ E2E test scenarios passing
- WCAG 2.1 AA certification

### Phase 4: Deployment & Monitoring (Week 7+)

**Goals**: Production deployment, monitoring, maintenance

**Tasks**:
1. Build optimization (Vite build, bundle analysis)
2. Environment configuration (.env files)
3. CI/CD pipeline setup
4. Error tracking integration (Sentry/LogRocket)
5. Analytics integration
6. Deployment to staging/production
7. Monitor performance metrics
8. Gather user feedback

**Deliverables**:
- Deployed to production
- Error tracking & analytics enabled
- CI/CD pipeline passing all checks
- Performance monitoring dashboard

---

## Risks & Mitigations

### Risk 1: Backend API Delays

**Risk**: Backend API not ready when frontend is complete; feature blocked.

**Mitigation**:
- ✅ Use mock API service for frontend development
- ✅ Define API contracts upfront (Zod schemas)
- ✅ Swap mock ↔ real service via environment variable
- ✅ Document API expectations (requests, responses, error codes)

### Risk 2: Accessibility Compliance Issues

**Risk**: Feature not meeting WCAG 2.1 AA by deadline; requires rework.

**Mitigation**:
- ✅ Integrate jest-axe from day 1 (failing tests block commits)
- ✅ Weekly manual a11y audits (screen reader testing)
- ✅ Designer + QA review accessibility before sign-off
- ✅ Include accessibility checklist in PR template

### Risk 3: Performance Regression

**Risk**: Lighthouse scores drop below targets; feature too slow to load.

**Mitigation**:
- ✅ Lighthouse CI enabled in CI/CD pipeline
- ✅ Code splitting by route
- ✅ Lazy load images, defer non-critical CSS
- ✅ Monitor bundle size (reject PRs that increase bundle >5%)

### Risk 4: State Management Complexity

**Risk**: Redux store becomes hard to maintain; selectors cause performance issues.

**Mitigation**:
- ✅ Use Redux Toolkit (reduces boilerplate)
- ✅ Memoize selectors with `createSelector` from reselect
- ✅ Keep state shape flat & normalized
- ✅ Redux DevTools enable debugging time-travel

### Risk 5: Mobile Responsiveness Issues

**Risk**: Feature breaks on specific devices/browsers; UX poor on mobile.

**Mitigation**:
- ✅ Mobile-first design approach (start at 320px)
- ✅ Test on real devices (iPhone, Android) not just browser dev tools
- ✅ Responsive design testing automation (Percy, Chromatic)
- ✅ Touch-friendly interactions (44x44px min targets)

### Risk 6: Component Reusability Neglected

**Risk**: Components tightly coupled; difficult to reuse across features.

**Mitigation**:
- ✅ Design components as pure, stateless (if possible)
- ✅ Props-based customization (not Redux coupling in reusable components)
- ✅ Component library / Storybook for documentation
- ✅ Code review focused on component design

---

## File Checklist

- [ ] `src/components/dashboard/ResultDashboard/ResultDashboard.tsx` - Main container
- [ ] `src/components/dashboard/SemesterSelector/SemesterSelector.tsx` - Semester dropdown
- [ ] `src/components/dashboard/SubjectMarksTable/SubjectMarksTable.tsx` - Marks table with sorting
- [ ] `src/components/dashboard/GpaCard/GpaCard.tsx` - Semester GPA display
- [ ] `src/components/dashboard/CgpaCard/CgpaCard.tsx` - Cumulative GPA display
- [ ] `src/components/dashboard/OverallStatusCard/OverallStatusCard.tsx` - Pass/Fail status
- [ ] `src/components/dashboard/ErrorState/ErrorState.tsx` - Error message with retry
- [ ] `src/components/dashboard/EmptyState/EmptyState.tsx` - No results message
- [ ] `src/components/dashboard/SkeletonLoader/SkeletonLoader.tsx` - Loading placeholder
- [ ] `src/store/slices/resultsSlice.ts` - Redux reducer & thunks
- [ ] `src/store/selectors.ts` - Redux selectors (memoized)
- [ ] `src/store/hooks.ts` - useAppDispatch, useAppSelector
- [ ] `src/store/README.md` - Redux state shape and entity relationships
- [ ] `src/services/api/client.ts` - Axios instance
- [ ] `src/services/api/resultsApi.ts` - API endpoints
- [ ] `src/services/api/mockService.ts` - Mock API implementation
- [ ] `src/services/api/types.ts` - Zod schemas
- [ ] `src/services/api/mockData.ts` - Mock student data
- [ ] `src/hooks/useResults.ts` - Fetch & cache results
- [ ] `src/hooks/useSemesters.ts` - Fetch semesters
- [ ] `src/utils/gpaCalculation.ts` - GPA/CGPA math
- [ ] `src/utils/gpaCalculation.test.ts` - GPA/CGPA unit tests
- [ ] `src/utils/formatting.ts` - Format marks, grades
- [ ] `src/types/result.ts` - TypeScript types
- [ ] `src/types/student.ts` - TypeScript types
- [ ] `tailwind.config.js` - Tailwind configuration
- [ ] `.env.development` - Dev environment variables
- [ ] `.env.production` - Prod environment variables
- [ ] `tsconfig.json` - TypeScript configuration
- [ ] `vite.config.ts` - Vite configuration
- [ ] `jest.config.ts` - Jest configuration
- [ ] `cypress.config.ts` - Cypress configuration
- [ ] Unit tests for all components (`.test.tsx`)
- [ ] Integration tests for feature flows
- [ ] E2E tests for critical user journeys
- [ ] README.md with setup & development guide
- [ ] Storybook stories for all components
- [ ] Service Worker registration and offline cache tests

---

**Plan Version**: 1.0.0  
**Created**: 2026-05-12  
**Status**: Ready for Development
