# Frontend Student Results Management System Constitution

> **Status**: Production-Grade Frontend Standards | **Scope**: Frontend Engineering, UI/UX, Accessibility, Performance | **Audience**: Frontend Engineers, Product Managers, QA, Design Systems Team

## Core Frontend Principles

### I. Component-First Architecture (MANDATORY)
All UI elements MUST be built as reusable, self-contained React components. Each component:
- Has a single, well-defined responsibility (Single Responsibility Principle)
- Exports TypeScript interfaces for all props, state, and callback signatures
- Includes comprehensive JSDoc comments describing purpose, props, and usage examples
- Is independently testable with unit and integration tests
- Lives in `src/components/` with a dedicated folder containing `.tsx`, `.test.tsx`, `.module.scss`/`.css`, and `index.ts`

**Rationale**: Component reusability reduces code duplication, improves maintainability, accelerates feature development, and ensures consistent UI patterns across the student results ecosystem.

### II. Type-Safe Development (NON-NEGOTIABLE)
TypeScript MUST be used with strict mode enabled (`"strict": true` in `tsconfig.json`). All:
- React components MUST explicitly type props using `interface Props extends React.HTMLAttributes<HTMLElement>`
- API responses MUST be defined as TypeScript interfaces matching backend contracts
- Redux actions, reducers, and selectors MUST be fully typed with generics
- Event handlers MUST be typed (e.g., `React.FormEvent<HTMLFormElement>`)
- No `any` type usage allowed except in exceptional cases with explicit `// @ts-ignore` comments and PR justification

**Rationale**: Type safety eliminates entire classes of runtime errors, enables superior IDE support, and documents API contracts as executable code. This is critical for managing student data integrity and preventing data display bugs.

### III. Accessibility-First (WCAG 2.1 Level AA MANDATORY)
Every page, component, and form MUST meet WCAG 2.1 Level AA standards. Requirements:
- All interactive elements MUST be keyboard navigable with visible focus indicators
- Images MUST have descriptive `alt` text; icons with semantic meaning use `aria-label`
- Forms MUST have associated `<label>` elements; errors announce via `aria-live="polite"`
- Color MUST NOT be the only indicator of status (use icons, text, patterns)
- Semantic HTML (`<main>`, `<nav>`, `<header>`, `<article>`) is mandatory, not `<div>` wrappers
- Results dashboards MUST use tables (`<table>`, `<thead>`, `<tbody>`, `<th>`) for tabular data; `aria-sort` for sortable columns
- Dark mode support MUST respect `prefers-color-scheme` media query
- Contrast ratios MUST be 4.5:1 for normal text, 3:1 for large text

**Rationale**: Accessible UIs serve all students including those with disabilities, comply with legal standards, and improve usability for everyone. Results data is critical—accessibility is non-negotiable.

### IV. Mobile-First Responsive Design (MANDATORY)
Frontend MUST be designed mobile-first, progressively enhancing for larger screens. Constraints:
- Base layout designed for 320px viewport (iPhone SE)
- Breakpoints: `xs: 320px`, `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`
- All components responsive without horizontal scroll on any viewport
- Touch targets MUST be ≥44x44px for student and faculty touch interactions
- Flexbox and CSS Grid primary layout approaches; no fixed widths except content containers
- Mobile navigation uses hamburger menu or bottom tabs; desktop uses full header navigation
- Results tables are scrollable or use tabbed/collapsed views on mobile

**Rationale**: Students access results from diverse devices (phones during commute, tablets in libraries, desktops in labs). Mobile-first ensures accessibility and performance on low-bandwidth networks common in educational institutions.

### V. State Management Consistency (MANDATORY)
Redux is the single source of truth for application state. Constraints:
- Redux store structure mirrors domain entities: `results`, `students`, `authentication`, `ui`, `filters`, `cache`
- Actions follow `domain/ACTION_TYPE` naming (e.g., `results/FETCH_RESULTS`, `students/UPDATE_GPA`)
- All async operations use Redux Thunk; API calls isolated in `src/services/api/` folder
- Selectors (memoized with `reselect`) compute derived state; components never manipulate Redux directly
- DevTools extensions enabled for time-travel debugging in development
- State shape documented in `src/store/README.md` with entity relationships
- No nested object mutations; use spread operators or immer for immutability

**Rationale**: Predictable, centralized state management prevents bugs in result data flow, enables reproducible testing, and simplifies debugging complex data transformations across student/faculty workflows.

### VI. Form Validation Standards (MANDATORY)
All forms (authentication, result search, admin data entry) MUST use react-hook-form with Zod schema validation:
- All input fields validated at two levels: client-side (Zod) and server-side (API)
- Custom validators for domain-specific rules: GPA ranges, valid semester selections, date constraints
- Error messages user-friendly, not technical; localized for international students if applicable
- Real-time validation feedback without form submission; debounced API checks (e.g., username availability)
- Disabled submit buttons until all validations pass; loading state during submission
- Server errors presented via error toast or inline field error messages

**Rationale**: Robust form validation prevents invalid data submission, improves user experience with clear feedback, and reduces API calls/server strain during development and production.

## UI/UX Standards

### Design System Consistency (MANDATORY)
- All UI components use a shared design system (e.g., Tailwind CSS + custom component library)
- Color palette: Define primary, secondary, success, warning, error, and neutral (grayscale) with accessible contrast ratios
- Typography: Maximum 3 font sizes for headings (H1, H2, H3), 1–2 for body text; line-height ≥1.5 for readability
- Spacing: 4px base unit; all margins/paddings multiples of 4 (4, 8, 12, 16, 24, 32, 48, 64px)
- Shadows, borders, and rounded corners standardized: shallow shadows for elevation, consistent border radiuses
- Dark mode variants for all components; toggle accessible from user settings; preference persisted in localStorage
- Design tokens exported as CSS variables and Tailwind configuration
- Storybook used for component library documentation and visual regression testing

**Rationale**: Consistent design systems accelerate development, reduce cognitive load for users, and enable maintainable, scalable frontend codebases. Critical for multi-role interfaces (students, faculty, admins).

### Error Handling & User Feedback (MANDATORY)
- All async operations display loading states: spinners for data fetching, skeleton screens for content preview
- Failed operations display user-friendly error messages with recovery options: "Retry", "Go Back", "Contact Support"
- API errors logged to console (dev) and error tracking service (production); never exposed in UI
- Empty states handled gracefully: "No results found" with suggestions (e.g., adjust filters, search differently)
- Success feedback: toast notifications (auto-dismiss in 5 seconds) or inline success messages
- Network connectivity monitored; offline indicator displayed; queued actions synced when online
- Form submission errors prevent navigation; retain user input for correction

**Rationale**: Clear, actionable feedback prevents user frustration when accessing results, improves trust in the system, and guides users toward solutions.

## Accessibility Requirements (WCAG 2.1 Level AA)

### Semantic HTML & ARIA Usage (MANDATORY)
- Heading hierarchy: H1 for page title, H2 for sections, H3 for subsections; no skipped levels
- Native HTML elements preferred: `<button>` for actions, `<a>` for navigation, `<input>` for forms
- ARIA used only when semantics insufficient: `role`, `aria-label`, `aria-describedby`, `aria-live`, `aria-expanded`
- Landmarks: `<main>`, `<nav>`, `<header>`, `<footer>`, `<aside>` for page structure
- Skip link: First element on every page allows jumping to main content, keyboard-accessible

### Keyboard Navigation (MANDATORY)
- Tab order logical and visible: outline or focus ring on all interactive elements
- No keyboard traps; focus management intentional and documented
- Forms navigable entirely via Tab/Shift-Tab/Enter/Space without mouse
- Menus and dropdowns: arrow keys navigate, Escape closes, Enter selects
- Results tables: column headers sortable via keyboard; links within cells accessible

### Color & Contrast (MANDATORY)
- Text on background: 4.5:1 ratio for normal text, 3:1 for large text (≥18pt or ≥14pt bold)
- Colored buttons and form controls: 3:1 contrast with adjacent colors
- Status indicators (success, error) never rely on color alone; use icons, text, or patterns
- Hover/focus states distinct from normal state; not color-change only
- Tools used: axe DevTools, WAVE, Lighthouse for continuous accessibility audits

### Semantic Data Tables (MANDATORY for Results Display)
- Results dashboards use `<table>` with `<thead>`, `<tbody>`, `<tfoot>`
- Headers marked with `<th scope="col">` or `<th scope="row">` for screen reader context
- Sortable columns marked with `aria-sort="none|ascending|descending"`
- Complex tables include `<caption>` and ARIA `aria-labelledby` for context
- Large result sets implement virtual scrolling (react-window) for performance without losing semantics

## Frontend Performance Rules (MANDATORY)

### Bundle & Loading Performance
- Lighthouse score: Core Web Vitals ≥90, Performance ≥85
- Largest Contentful Paint (LCP): ≤2.5 seconds
- Cumulative Layout Shift (CLS): ≤0.1
- First Input Delay (FID): ≤100ms
- JavaScript bundle: ≤200KB gzipped (initial); code-split by route using React.lazy
- Unused CSS purged; PurgeCSS integrated into build process
- Images optimized: WebP with JPEG fallback; responsive images using `srcset`; lazy-loaded below fold

### Runtime Performance
- Memoize expensive component renders with `React.memo`, `useMemo`, `useCallback`
- Virtual scrolling (react-window) for tables with 100+ rows (results lists with many students)
- Debounced search and filter inputs (300ms delay)
- Pagination preferred over infinite scroll for result sets; default page size 20, max 100
- Redux selectors memoized; avoid re-computing derived state on every render
- DevTools Profiler used to identify and eliminate bottlenecks
- No inline function definitions in render; use arrow functions as class properties

### Caching Strategy
- API responses cached using Redux with cache invalidation (TTL-based, event-based)
- Student profile data cached for 5 minutes; result data cached for 10 minutes
- Service Worker caches static assets and API responses for offline access
- `Cache-Control` headers set by API; frontend respects cache directives

## Component Architecture Standards

### Folder Structure (MANDATORY)
```
src/
├── components/                    # Reusable UI components
│   ├── common/                   # Shared components (Button, Input, Table, Modal)
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.test.tsx
│   │   │   ├── Button.module.scss
│   │   │   └── index.ts
│   │   └── ...
│   ├── dashboard/                # Domain-specific components (Results, GPA, Semester Views)
│   │   ├── ResultDashboard/
│   │   ├── GpaCard/
│   │   └── ...
│   └── layout/                   # Layout components (Header, Sidebar, Footer)
├── pages/                        # Next.js pages or route containers
│   ├── dashboard.tsx
│   ├── [studentId].tsx
│   └── ...
├── store/                        # Redux setup
│   ├── index.ts
│   ├── slices/
│   │   ├── resultsSlice.ts
│   │   ├── authSlice.ts
│   │   └── ...
│   └── selectors.ts
├── services/
│   ├── api/                      # API client & endpoints
│   │   ├── client.ts
│   │   ├── endpoints.ts
│   │   └── resultsApi.ts
│   ├── auth/                     # Authentication logic
│   └── ...
├── hooks/                        # Custom React hooks
│   ├── useResults.ts
│   ├── useAuth.ts
│   └── ...
├── utils/                        # Helper functions
│   ├── formatting.ts
│   ├── validation.ts
│   └── ...
├── styles/                       # Global styles & design tokens
│   ├── globals.scss
│   ├── variables.scss
│   └── theme.ts
├── types/                        # TypeScript interfaces & types
│   ├── student.ts
│   ├── result.ts
│   └── api.ts
└── App.tsx / _app.tsx           # Root component
```

### Naming Conventions (MANDATORY)
- **Components**: PascalCase (e.g., `ResultDashboard.tsx`, `GpaCard.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useResults`, `usePagination`)
- **Constants**: SCREAMING_SNAKE_CASE (e.g., `MAX_PAGE_SIZE = 100`, `API_TIMEOUT = 5000`)
- **Functions/Utils**: camelCase (e.g., `formatGpa()`, `calculateCgpa()`)
- **Interfaces/Types**: PascalCase (e.g., `StudentResult`, `SemesterFilter`)
- **CSS Classes**: kebab-case (e.g., `.result-table`, `.gpa-card`)
- **Files**: Match export (e.g., `ResultDashboard.tsx` exports `ResultDashboard` component)

### Styling Approach (MANDATORY)
- **CSS Methodology**: Tailwind CSS for utility-first styling; SCSS modules for component-specific styles
- **CSS Modules**: `[ComponentName].module.scss` co-located with component; import as `styles` object
- **Tailwind**: `tailwind.config.js` defines design tokens; custom components in `@layer components`
- **Dark Mode**: `class` strategy (`dark:` prefix); toggle stored in Redux and localStorage
- **Responsive**: Tailwind breakpoints (`sm:`, `md:`, `lg:`); mobile-first breakpoint order
- **No Global Styles in Components**: Global styles in `styles/globals.scss`; component styles in SCSS modules
- **Performance**: PurgeCSS removes unused Tailwind classes; bundle inspected with `npx webpack-bundle-analyzer`

### Reusable Component API Design (MANDATORY)
```typescript
interface Props extends React.HTMLAttributes<HTMLDivElement> {
  // Explicitly typed props
  title: string;
  results: StudentResult[];
  isLoading: boolean;
  onRowClick: (id: string) => void;
  // Optional props with defaults
  pageSize?: number;
  sortBy?: 'name' | 'gpa' | 'semester';
}

export const ResultTable: React.FC<Props> = ({
  title,
  results,
  isLoading = false,
  pageSize = 20,
  sortBy = 'name',
  onRowClick,
  className,
  ...rest
}) => {
  // Implementation
};

ResultTable.defaultProps = {
  pageSize: 20,
  sortBy: 'name',
};
```

**Rationale**: Clear, documented component APIs enable scalable composition and reduce integration errors across the frontend.

## State Management Rules (MANDATORY)

### Redux Store Architecture
- Store organized by domain: `{ authentication, students, results, ui, filters }`
- Each domain has slice with actions, reducer, selectors
- Async thunks handle API calls; errors dispatched as `FAILED` actions
- No circular dependencies between slices
- Selectors export memoized functions; components use selectors, never raw state access

### Data Flow
```
User Interaction → Dispatch Redux Action → Reducer Updates State → Selectors Derive Data → React Re-renders
```

### Cache Invalidation Strategy
- Mutation actions (create, update, delete) invalidate affected cache entries
- Example: `updateResult` action triggers `invalidateResultCache` side effect
- Polling intervals defined for critical data (e.g., refresh results every 30 seconds if dashboard is active)
- Manual refresh button available; debounced to prevent spam

## Testing Standards (MANDATORY)

### Unit Testing (Jest + React Testing Library)
- All components have unit tests with ≥80% code coverage
- Test file co-located: `ComponentName.test.tsx`
- Tests verify: props, state transitions, event handling, error cases, accessibility
- Mock external dependencies (API, Redux store) using `jest.mock()`
- Assert user behavior, not implementation details

```typescript
describe('ResultTable', () => {
  it('renders results and calls onRowClick when clicked', () => {
    const handleClick = jest.fn();
    render(<ResultTable results={mockResults} onRowClick={handleClick} />);
    fireEvent.click(screen.getByText('John Doe'));
    expect(handleClick).toHaveBeenCalledWith('student-id');
  });
});
```

### Integration Testing
- Test page-level flows: authentication → dashboard → view results → filter/sort
- Redux store integration tested; API calls mocked with MSW (Mock Service Worker)
- Forms tested end-to-end: input → validation → submission → success/error state
- Accessibility tested with `jest-axe`; every page audited

### E2E Testing (Cypress or Playwright)
- Critical user journeys tested: login, view results, export results, admin actions
- Tests run in staging environment; production deployments validated
- Visual regression testing (Percy, Chromatic) for component library
- Performance testing: Lighthouse CI, WebPageTest for Core Web Vitals

### Test Execution Standards
- Tests run pre-commit via Husky; blocking if coverage < 80%
- CI/CD pipeline runs tests on all branches; merge blocked if tests fail
- Coverage reports generated; tracked over time; regressions flagged

## API Integration Standards (MANDATORY)

### API Client Architecture
```typescript
// src/services/api/client.ts
export const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  timeout: 5000,
});

// Interceptors
apiClient.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${getAuthToken()}`;
  return config;
});

apiClient.interceptors.response.use(null, (error) => {
  if (error.response?.status === 401) {
    dispatch(logoutAction());
  }
  return Promise.reject(error);
});
```

### API Response Typing
- All API responses defined as TypeScript interfaces in `src/types/api.ts`
- Zod used for runtime validation: `const StudentResultSchema = z.object(...)`
- Response data parsed/validated before storing in Redux
- API errors caught and transformed into user-friendly messages

### Request Handling
- All API calls wrapped in Redux thunks with loading/success/error states
- Network errors handled gracefully: retry logic, offline queue, timeout handling
- Request cancellation implemented for component unmount; AbortController used
- Debounced search/filter API calls; minimum 300ms between requests

## Environment Configuration (MANDATORY)

### Environment Variables
```
REACT_APP_API_URL=https://api.example.com
REACT_APP_AUTH_DOMAIN=auth.example.com
REACT_APP_ENVIRONMENT=development|staging|production
REACT_APP_LOG_LEVEL=debug|info|warn|error
```

- Never hardcode API URLs; use environment variables
- Secrets (tokens, API keys) stored in secure backend only; never in frontend code
- Environment files: `.env.local` (development), `.env.staging`, `.env.production`
- Build-time variables prefixed with `REACT_APP_` (Next.js convention)

## Frontend Security Best Practices (MANDATORY)

### Input Sanitization & XSS Prevention
- User inputs sanitized with DOMPurify before rendering; escape HTML entities
- Never use `dangerouslySetInnerHTML` except for trusted, sanitized content
- Content Security Policy (CSP) headers enforced by server

### Authentication & Authorization
- Tokens stored in httpOnly cookies, never localStorage
- CSRF protection: use SameSite cookies and CSRF tokens on state-changing requests
- JWT tokens validated; expiration checked; refresh tokens rotated
- Role-based access control (RBAC) enforced on frontend and backend; frontend hides unauthorized features

### Data Protection
- Sensitive data (SSNs, emails, GPA) masked in logs and error messages
- HTTPS required; no HTTP traffic in production
- API responses with sensitive data have cache headers: `no-store, no-cache`
- Error messages never leak backend details; generic message shown to users

## Linting, Formatting & Code Quality (MANDATORY)

### Tools
- **ESLint**: `eslint:recommended`, `plugin:react/recommended`, `plugin:@typescript-eslint/recommended`
- **Prettier**: Auto-format on save; config: `singleQuote: true`, `trailingComma: 'es5'`, `arrowParens: 'always'`
- **Husky**: Pre-commit hook runs `eslint --fix`, blocks commit if errors remain
- **SonarQube**: Code quality scanning; enforces code coverage, complexity limits
- **Lighthouse CI**: Core Web Vitals validated on every PR

### Code Review Standards
- All PRs require ≥2 approvals before merge
- Code review checklist: TypeScript strict compliance, accessibility standards, test coverage, performance impact, security issues
- Merge conflicts resolved and re-tested
- Commits squashed for cleanliness; meaningful commit messages following `<type>(<scope>): <subject>` format

## Governance Rules

### Constitution Precedence
This Constitution is the authoritative source for frontend engineering standards. All decisions, code reviews, architectural choices, and tool selections MUST comply with these principles. Deviations require documented exception with rationale and approval from the Frontend Lead.

### Amendment Process
1. **Proposal**: Submit issue to `.specify/` repository with proposed change
2. **Justification**: Explain business/technical impact and rationale
3. **Review**: Frontend Lead and Architecture team review; team discussion
4. **Vote**: Team votes; ≥80% agreement required for amendment
5. **Documentation**: Update constitution with new version and ratification date
6. **Rollout**: Migration plan documented; existing code refactored on schedule

### Compliance Verification
- Pull requests checked against Constitution via automated linters and manual code review
- Accessibility audits run on every deployment; Lighthouse scores tracked
- Performance metrics (Core Web Vitals) monitored; regressions trigger rollbacks
- Test coverage metrics monitored; drops below 80% trigger PR rejection
- Security audits (dependencies, input validation) run quarterly

### Non-Negotiable Constraints (Violations = PR Rejection)
- ❌ No `any` type in TypeScript without explicit justification
- ❌ No keyboard traps or inaccessible components (WCAG violations)
- ❌ No sensitive data in localStorage, cookies, or logs
- ❌ No network requests outside Redux Thunk architecture
- ❌ No global CSS affecting component isolation
- ❌ No test coverage below 80% (unit + integration combined)
- ❌ No Lighthouse scores below 85 on Performance or 90 on Accessibility
- ❌ No hardcoded URLs, API endpoints, or configuration values
- ❌ No mutations of Redux state; strict immutability required

### Success Criteria for Frontend Development
- ✅ All user interactions keyboard-accessible; WCAG 2.1 AA certified
- ✅ Results display accurate, real-time, with clear loading/error states
- ✅ Mobile experience identical to desktop (responsive, touch-friendly)
- ✅ Page load time ≤3 seconds; Core Web Vitals ≥90
- ✅ Accessibility testing automated in CI/CD; manual audits quarterly
- ✅ Code reviews focused on standards compliance, not style
- ✅ New features include unit tests, integration tests, E2E tests
- ✅ Dark mode functional and persistent across sessions
- ✅ API errors handled gracefully; no console errors in production
- ✅ Build size monitored; bundle analysis run on every PR

---

**Version**: 1.0.0 | **Ratified**: 2026-05-12 | **Last Amended**: 2026-05-12
