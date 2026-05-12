# Monitoring

Track these production signals:

- API response time for `/api/results/:studentId/:semesterId`.
- Result fetch error rate by normalized error code.
- Retry success rate.
- Core Web Vitals: LCP, CLS, FID.
- Client-side invalid data validation failures.

Sensitive student identifiers must not be sent to analytics or error tracking.

