# Current request — live database schema documentation
- [x] Capture all live application schema objects and privileges as a rebuild-only SQL baseline.
- [x] Document every table’s RLS permissions and security-definer function; report broader access without changing it.
- [x] Verify baseline completeness against live catalogs (all nine fingerprint groups match after isolated PostgreSQL replay; negative control detects policy drift) and prepare the documentation commit.

# Integrated MVP delivery

## Current request — skill-level evidence
- [x] Update the extraction prompt and validation to duration/achievement evidence and exact quotes.
- [x] Test duration boundaries, self-descriptions, achievements, and quote preservation (11 tests in extraction.test.ts).

## Current request — CV validation and manual fallback
- [x] Lower the shared CV minimum to three Unicode characters and verify the supplied Arabic example (44 code points).
- [x] Add searchable multi-select skills fallback; automated tests verify selection, removal, confirmation, and empty-result fallback (76 tests pass).
- [ ] Verify the signed-in fallback in the browser: blocked because temporary test-account creation was declined; no existing account matches the requester.

- [x] Inspect the current foundation, database, matching boundary, and available team assets; establish baseline tests.
- [x] Approve the staged implementation plan.
- [ ] Complete outstanding foundation documentation and investigate the previously observed password-update failure.
- [x] Add validated, owner-isolated persistence and server-side orchestration through managed migrations.
- [x] Implement evidence-grounded AI extraction, manual entry, review, editing, and confirmation.
- [x] Implement job import and deterministic local matching behind the existing provider interface.
- [x] Connect opportunity results, independent learning recommendations, task progress, and historical score comparisons.
- [ ] Verify the signed-in journey, persistence, two-user isolation, mobile/desktop behavior, and automatic compiler results.
- [ ] Update architecture/database/testing documentation and deliver an evidence-based implementation report.

## External inputs
- [ ] Team opportunity dataset: no uploaded CSV/JSON or existing dataset found; await team upload before showing actual opportunities.
- [ ] Omaima contract and connection: no documentation, relevant connection, or credential found; await actual contract, then request credentials securely.

## Previous stabilization follow-through

- [ ] Document verified managed SQL migration workflow and generated-type alignment.
- [ ] Stabilize authentication errors, session lifecycle, redirects, callbacks, and password recovery.
- [ ] Consolidate and test role authorization without changing current role access.
- [ ] Apply evidence-based least-privilege corrections and verify database ownership isolation.
- [ ] Run regression tests, signed-in browser checks, and inspect automatic production build/type checks.
- [ ] Update architecture/database documentation and report actual verification results and blockers.

The earlier stabilization implementation is preserved. Prior signed-in and database checks are historical evidence, not current MVP acceptance. Baseline now: 56 tests passed; the opt-in live isolation suite skipped without disposable credentials. Successful external OAuth and email delivery remain separate verification gates.