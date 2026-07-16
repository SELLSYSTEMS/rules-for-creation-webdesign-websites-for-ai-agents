
## Recipe: state-contract regression

Use recipes/playwright/state-contract-regression.spec.ts when a release includes conversion UI, query-selected states, analytics, or responsive changes.

Configure:

- BASE_URL for the target environment.
- STATE_MATRIX_JSON for route and state definitions.
- GOOGLE_TAG_ID only for an approved existing identifier.
- CAPTURE_APPROVAL=1 to retain screenshots.

The recipe checks five release widths, HTTP status, document overflow, generic ARIA misuse, fake tab stops, one visible skip link, forbidden class pairs, axe violations, serious or critical axe incomplete results, console errors, and optional Google tag loader and config counts.

Extend it with project-specific geometry, attribution-field, consent-order, conversion-event, and non-destructive endpoint assertions. Do not weaken the generic gate to accommodate a known defect; document a time-bounded waiver instead.
