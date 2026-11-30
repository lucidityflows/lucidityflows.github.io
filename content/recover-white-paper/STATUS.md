# Recover — Status register

Statuses describe the final code in the private repository, as of 9 March 2026. Paths refer to the public copy at commit `796a595`, which was cleaned of deployment details before publication; where the public copy differs from the final code, the row says so.

Every row was checked against the **source code** at `lucidityflows/verichron-recover@796a595`, not against `docs/` or `recent-docs/`. Paths are relative to the repo root. Line numbers are approximate (±2).

**Status key**
- **Implemented**: the code does what the row says.
- **Partial**: some of it is real; the note says what is missing.
- **Designed only**: described in the repo's docs, with no working code.
- **Not built**: neither code nor a working stub.
- **Not measured**: a quantity no one has measured.

IDs are stable keys assigned in the order claims were added. Rows are grouped by area, so IDs within a group are not always in sequence.

Status records whether the behavior exists in the final code. It is not a measure of production readiness, security assurance, performance or customer validation.

**Context** is the author's account of where each unfinished item stood in the development plan. Unlike the status, it cannot be checked against the code.

- **Deferred**: planned for after the pilot.
- **In progress**: in the pilot's scope, or under way, when development stopped.
- **By design**: the limit is deliberate.
- **Defect**: an error in what was built.
- **Not stated**: the register does not say where this item stood in the plan; the code alone does not show it.


---

## A. Structure and infrastructure (paper §4.1, §6)

| ID | Claim | Status | Context | Where | Note |
|---|---|---|---|---|---|
| R-01 | 12 NestJS services in one PNPM monorepo | Implemented | — | `apps/api-*`, `pnpm-workspace.yaml` | |
| R-02 | Each service owns its own Postgres database; none reads another's | Partial | By design | `scripts/postgres-init.sh:15-28`; e.g. `apps/api-debts/src/app.module.ts:59-68` | 10 of 12 open a database. `api-analytics` and `api-automations` have none at runtime. No cross-database reads anywhere; cross-service data goes over HTTP `/internal/*` or Pub/Sub. In staging these were separate logical databases on one Cloud SQL instance; separate instances were planned after the pilot. |
| R-03 | OpenAPI spec per service, generating typed clients for the UIs (Orval) | Partial | Deferred | `apps/*/src/generate-openapi.ts`; `apps/ui-managers/orval.config.ts` | 11 of 12 services (not `api-automations`). 5 of 6 UIs use generated clients; `ui-consumers` barely uses them. |
| R-04 | Shared event contracts, validated at runtime by subscribers | Partial | Defect | `packages/events/src/payloads/**`; `packages/event-subscriber/src/base-listener.abstract.ts:80-88` | Types live in `packages/events`; runtime validation uses about 215 per-app class-validator DTOs. Analytics orchestrator handlers and the realtime bridge skip validation. Invalid messages are logged and dropped. |
| R-05 | Event transport on GCP Pub/Sub | Implemented | — | `packages/event-publisher/src/event-publisher.service.ts`; `packages/event-subscriber/src/event-subscriber.service.ts` | Publisher retries 3 times with exponential backoff on transient errors. |
| R-06 | Ordering keys per entity; dead-letter topics | Not built | Not stated | — | No `orderingKey` or dead-letter policy anywhere. |
| R-07 | Idempotent processing by `event_id` | Partial | Not stated | `apps/api-audits/src/storage/services/audit-log-writer.service.ts:40-73` | Only in `api-audits` (advisory lock plus a dedup table). No generic dedup. |
| R-08 | Request/reply orchestration with correlation IDs and timeouts | Implemented | — | `packages/event-orchestrator/src/event-orchestrator.client.ts:95-137`; `base-orchestrator.abstract.ts:81-150` | Request/reply over Pub/Sub with a 30s timeout. The fan-out is signed HTTP to `/internal/*`, not Pub/Sub. Used by analytics (11 orchestrators), collectors and organizations. |
| R-09 | HMAC-SHA256 signing of internal service calls with a replay window | Partial | By design | `packages/security/src/hmac-signer.ts:45-119`; `packages/auth/src/guards/jwt.guard.ts:25-67` | Signing and verification exist, and the orchestrator signs its calls, but 13 of 16 internal controllers are marked `@Public()`, which skips it; access to internal routes was left to GCP's controls. See K-01. |
| R-10 | Real-time notifications over Socket.IO with a Redis adapter | Implemented | — | `apps/api-organizations/src/realtime/redis-io.adapter.ts:14-40`; `realtime.gateway.ts` | JWT handshake; per-org and per-user rooms. |
| R-11 | MongoDB for communication logs | Implemented | In progress | `apps/api-communications/src/logs/schemas/communication-log.schema.ts` | The 7-year TTL index is commented out (`:260`). |
| R-12 | CI: lint, build/typecheck, unit tests, API journey tests | Implemented | — | `.github/workflows/ci.yml` | Unit tests run for 6 of 12 services. 29 API journey-test files run against a Docker stack. They were written before the March 2026 route refactor and were not migrated with it; they were moved to the new routes in the publication update, where CI runs 160 cases: 156 pass, 1 is skipped (the full consumer lifecycle) and 3 are marked to-do (dunning stop-work). `eslint --fix` in CI auto-fixes rather than fails. |
| R-13 | Unit test coverage | Partial | — | `apps/api-*/src/**/*.spec.ts` | About 46 spec files: users 11, debtors 11, organizations 10, debts 8, audits 2, communications 2, automations 1, workflows 1. Analytics, collectors, transactions and voice have 0. UIs and packages have 0. |
| R-14 | UI end-to-end tests | Not built | — | `e2e/ui-journeys/auth.spec.ts` | One Playwright test (invalid login), not run in CI. 87 test-case specs exist as Markdown only. |
| R-15 | Staging deployment on Cloud Run | Implemented | — | `scripts/deploy-all-staging.sh`; `.github/workflows/cd-staging.yml` | Staging deployed on 13 January 2026; continuous deployment from 20 January. No production configuration exists. The CD workflow has no test step and omits `api-audits` from its build matrix. |
| R-79 | Voice and payments run on each agency's own Twilio and Stripe accounts | Partial | In progress | `apps/api-voice/src/twilio-config/`; `apps/api-organizations/src/settings/dto/full-settings.dto.ts:156-182` | Per-agency Twilio configuration is stored by the voice context, and each agency's settings hold Stripe and Twilio keys. The Stripe gateway still uses one platform key (`apps/api-transactions/src/gateways/stripe/stripe.service.ts:31`). |
| R-75 | Developer tooling for one person | Implemented | — | `e2e/cli.ts`; `scripts/vops.js` | Full-stack setup, migration, seeding and tests; a menu for deployment, databases, seeding, secrets and scaling services to zero. |
| R-76 | Analytics assembled across services | Implemented | — | `apps/api-analytics/src/dashboards/*/orchestrators/` | 14 orchestrators (dashboard summary, recovery trends, portfolio performance, geographic flows, leaderboards, debtor focus and others) build views from several contexts without cross-database queries. |

## B. Ledger, operations and automation (paper §4.1)

| ID | Claim | Status | Context | Where | Note |
|---|---|---|---|---|---|
| R-16 | The debt ledger holds no collector, queue or dial-attempt state | Implemented | — | `apps/api-debts/src/debts/entities/debt.entity.ts` | Confirmed: financial, status, dispute, date and creditor fields only. Nothing in collectors or automations writes to it. |
| R-17 | Ledger balances update from payment and contact events | Not built | In progress | `apps/api-debts/src/debts/listeners/` | `currentBalance`, `lastPaymentDate` and `lastContactDate` are never updated by events, though the entity comments say they are. |
| R-18 | Collector work queues kept apart from the ledger | Implemented | — | `apps/api-collectors/src/work-queue/entities/work-queue-item.entity.ts`; `assignments/assignment-registry.service.ts` | Queue items live in Postgres, keyed by **debtor**. Redis holds an assignment registry and a 24h "sticky collector" key. |
| R-19 | Single "Debtor 360" view for the collector | Implemented | — | `apps/api-analytics/src/dashboards/collectors/orchestrators/debtor-focus.orchestrator.ts` | Assembled by `api-analytics` from debtors, debts, transactions and communications, not by `api-collectors`. |
| R-20 | Rules (what/when) separated from execution (how) | Implemented | — | `apps/api-workflows/src/engine/engine.service.ts`; `scheduler/scheduler.service.ts`; `apps/api-automations/src/auto-assignment/auto-assignment-executor.service.ts` | BullMQ delayed jobs in workflows. Only 4 trigger listeners exist; seeded templates reference more trigger types. |
| R-21 | Assignment by skill, territory and workload | Partial | Defect | `apps/api-automations/src/auto-assignment/auto-assignment-executor.service.ts:268-457` | Strategies are written out, but the orchestrator calls `/internal/collectors/{workload,skills,territories}` while the controller serves `/internal/collectors/profiles/...`. **Every strategy likely falls back to round-robin.** |
| R-22 | Statute-of-limitations calculator for 50 states and DC | Partial | Not stated | `apps/api-debts/src/statute-of-limitations/statute-calculator.service.ts` | All 51 jurisdictions' data is present, but the service is **never registered or called**; the SOL fields are never written. |
| R-23 | Settlement offers between agency and consumer | Partial | Not stated | `apps/api-transactions/src/settlement-offers/` | Multiple offers per debt with approve/reject. No round number or counter-offer link, and no HTTP endpoint to create an offer. |
| R-24 | Bankruptcy filings (Chapters 7, 11, 13) stop contact | Partial (model only) | In progress | `apps/api-transactions/src/bankruptcy-filings/` | Entity, enum and event exist. No controller, no caller, and **no service subscribes to the event**; nothing blocks contact. |
| R-25 | Card payments and installment plans through Stripe | Implemented | In progress | `apps/api-transactions/src/gateways/stripe/stripe.service.ts`; `payment-plans/payment-plan.service.ts` | Real Stripe SDK with idempotency keys and webhook verification. Installments are triggered via an internal endpoint (scheduler not included). `paymentsCompleted` is incremented when a payment is queued, before Stripe confirms it. |

## C. Identity and the consumer view (paper §4.2)

| ID | Claim | Status | Context | Where | Note |
|---|---|---|---|---|---|
| R-26 | Three token contexts: platform, organization, debtor | Implemented | — | `apps/api-users/src/auth/auth.service.ts:246-287`; `packages/auth/src/guards/org-context.guard.ts:97-183` | Org tokens are scoped to one organization; debtor tokens cover every organization holding that person's debts. |
| R-27 | One person can switch between org-staff and debtor contexts | Implemented | — | `apps/api-users/src/auth/auth.controller.ts:98-120` | Single-use exchange token, then a new token for the target context. Old tokens are not revoked. |
| R-28 | Short-lived access tokens with refresh | Partial | Defect | `apps/api-users/src/auth/auth.service.ts:398-522` | Refresh tokens travel in the JSON body, not an HttpOnly cookie, and are not rotated. |
| R-29 | MFA | Designed only | Not stated | `apps/api-organizations/src/settings/dto/full-settings.dto.ts:196` | Stored as an org setting with UI toggles; nothing enforces it. |
| R-30 | Passwordless magic links; SSO | Not built | Not stated | `packages/enums/src/auth/login-method.enum.ts` | Enum values only. Debtors receive an activation link that sets a password. |
| R-31 | Debtor-to-user linking across agencies | Implemented | — | `apps/api-debtors/src/identity/identity.service.ts:183-204` | `DEBTORS_USER_LINKED` is published and consumed by `api-debts`. |
| R-32 | Redis read model for the consumer's cross-agency debt list | Partial | Deferred | `apps/api-debts/src/debts/redis-read-model/debt-index.service.ts` | Projected from 2 events (user linked, debt created). Updates and removals are never called. Reads fall back to Postgres. |
| R-33 | Read-model latency figure | Not measured | — | — | No benchmark or load test exists. The paper states a target or no number. |
| R-34 | Consumer PII held in its own service; SSNs encrypted | Partial | Defect | `apps/api-debtors/src/identity/entities/debtor-identity.entity.ts` | AES-256-GCM, key from an environment variable with a hard-coded development fallback. Not Cloud KMS, though a comment says KMS. See K-05. |
| R-35 | Skip-tracing through an external provider | Designed only | Not stated | `apps/api-debtors/src/verifications/providers/skip-trace.provider.ts` | Stub with a random hit rate. |

## D. Contact rules (paper §4.3)

| ID | Claim | Status | Context | Where | Note |
|---|---|---|---|---|---|
| R-36 | Email and SMS are checked at the moment of dispatch, server-side | Implemented | — | `apps/api-communications/src/dispatch/dispatch.service.ts:49-85` | Blocked sends are logged and publish `COMMUNICATION_BLOCKED`. Two transactional user emails (account creation, password reset) bypass the check by design. |
| R-37 | Letters checked at dispatch | Not built | Deferred | `apps/api-communications/src/dispatch/dispatch.service.ts:220` | Letters are not implemented. |
| R-38 | Voice calls checked before dialing | Not built | In progress | `apps/api-voice/src/calls/calls.service.ts` | `api-voice` does not call the compliance service. |
| R-39 | Do-not-call enforcement on voice | Designed only | In progress | `apps/api-voice/src/shared/services/communications.service.ts:14-18` | Stub that always returns false. |
| R-40 | Pre-flight check endpoint (`POST /compliance/check`) | Implemented | — | `apps/api-communications/src/compliance/compliance.service.ts:22-50` | Same rules as dispatch. |
| R-41 | Rule: 08:00–21:00 in the consumer's local time | Partial | Defect | `apps/api-communications/src/compliance/rules/time-of-day.rule.ts` | Time zone comes from a hand-set debtor preference; it **defaults to UTC** if unset. |
| R-42 | Rule: Reg F 7-calls-in-7-days | Partial | By design | `.../rules/frequency-limit.rule.ts` | Counts every logged contact on every channel per debtor, not calls per debt. Also a daily cap (default 3). |
| R-43 | Rule: cease-and-desist / opt-out by channel | Partial | Not stated | `.../rules/opt-out.rule.ts` | A generic do-not-contact flag plus per-channel opt-out. No C&D record and no affirmative consent check. |
| R-44 | Rule: state-specific limits | Partial | Not stated | `.../rules/state-restriction.rule.ts:19-35` | Massachusetts only: two calls in seven days. 940 CMR 7.04(1)(f) also counts text and recorded messages, sets a 30-day limit for other numbers and applies per debt; only calls to a personal number are modeled, counted across all of a consumer's debts. |
| R-45 | Rule: bankruptcy stay | Not built | In progress | — | See R-24. |
| R-46 | Agency can set stricter-than-legal limits | Partial | Defect | `apps/api-organizations/src/settings/dto/full-settings.dto.ts:55-154` | Stored and editable in the UI, but **the compliance rules never read them**. |
| R-47 | Collector UI disables call/SMS controls ahead of the rule | Not built | Not stated | `apps/ui-managers/src/shared/hooks/useComplianceCheck.ts` | The hook is in `ui-managers`, nothing imports it, and it disables nothing. `ui-collectors` listens for `COMPLIANCE_BLOCKED` events instead. |

## E. Audit log (paper §4.4)

| ID | Claim | Status | Context | Where | Note |
|---|---|---|---|---|---|
| R-48 | Per-entity SHA-256 hash chain | Implemented | — | `apps/api-audits/src/storage/services/audit-hash.service.ts:46-213` | Chained per (organization, target type, target id). Only `prev_hash` is stored; a record's own hash is recomputed. |
| R-49 | Chain verification endpoints | Implemented | — | `apps/api-audits/src/audits/audits.controller.ts:160` | Per entity and per organization (ops). |
| R-50 | Chain heads signed or anchored externally | Not built | In progress | — | No signing, no anchoring, and no database rule blocking UPDATE/DELETE. |
| R-51 | Actor snapshot instead of user foreign key | Implemented | — | `apps/api-audits/src/storage/entities/audit-log.entity.ts:40` | |
| R-52 | Minimal old/new change deltas | Partial | Defect | `apps/api-audits/src/ingestion/listeners/domain-events.listener.ts:70-73` | Often synthetic (e.g. `DEBT.UPDATED` always has `old: null`). |
| R-53 | Every service's events are audited | Partial | In progress | `apps/api-audits/src/ingestion/listeners/` | 19 of 181 event types. Not audited: auth, communications (including blocks), voice, debtors, collectors, workflows, automations. |
| R-54 | Monthly range partitions | Implemented | — | `apps/api-audits/migrations/1769378196773-InitialSchema.ts:42-70`; `apps/api-audits/src/audits/audits.service.ts` | Initial partitions for January–April 2026; a maintenance step creates partitions six months ahead, run on demand and by the archive lifecycle. Final code; the public copy was simplified on publication and is restored by the [publication update](https://github.com/lucidityflows/verichron-recover/pull/3). |
| R-55 | Archive after 90 days | Partial | In progress | `apps/api-audits/src/audits/audits.service.ts` | Each month older than 90 days is exported to a JSONL file with a SHA-256 checksum, recorded in an archive table and read back for queries beyond the live database. Cloud Storage, Parquet and BigQuery were not done. Final code; the public copy was simplified on publication and is restored by the [publication update](https://github.com/lucidityflows/verichron-recover/pull/3). |
| R-80 | Audit packages built in the background | Implemented | — | `apps/api-audits/src/audits/audits.service.ts` | A worker claims jobs from a PostgreSQL table with `FOR UPDATE SKIP LOCKED`, retries stalled ones up to three times after a timeout, and records a SHA-256 checksum for each package. Final code; added to the public copy by the [publication update](https://github.com/lucidityflows/verichron-recover/pull/3). |
| R-56 | 7-year retention | Designed only | In progress | — | Depends on R-55. |
| R-57 | Nightly AI compliance brief | Designed only | In progress | `apps/api-audits/src/audits/audits.service.ts:488-557` | A SQL count of `%FAILED%` / `%ERROR%` actions, triggered manually. No scheduler, BigQuery or LLM. |

## F. Creditor records (paper §4.5)

| ID | Claim | Status | Context | Where | Note |
|---|---|---|---|---|---|
| R-58 | Platform-wide creditor list plus each agency's own records, with a conflict queue | Implemented | — | `apps/api-debts/src/creditors/entities/` | `GlobalCreditor`, `Creditor`, `CreditorConflict`. |
| R-59 | Import-time matching with Vertex AI | Implemented | — | `apps/api-debts/src/creditors/ai/vertex-ai-entity-matcher.service.ts` | Gemini returns 0–1, scaled to 100. An EIN exact match scores 100. |
| R-60 | Match-score bands, with humans deciding | Implemented | — | `apps/api-debts/src/creditors/creditor-resolution.service.ts:57-60` | 95+ high, 70–94 medium, 40–69 low: **all create a conflict for human review; nothing is auto-merged.** Below 40, a local creditor is created silently. |
| R-61 | Deterministic fallback when the model is unavailable | Implemented | — | `vertex-ai-entity-matcher.service.ts:259-277` | Levenshtein when Vertex is disabled, unconfigured or errors. |
| R-62 | Bulk approval UI for high-scoring matches | Designed only | Not stated | `apps/ui-managers/src/features/inventory/components/RepairShopGrid.tsx:28-80` | Runs on hard-coded mock rows. |

## G. Management UI (paper §5)

| ID | Claim | Status | Context | Where | Note |
|---|---|---|---|---|---|
| R-63 | Team management (add/remove members, roles) | Implemented | — | `apps/ui-managers/src/features/roster/` | |
| R-64 | Organization settings | Partial | Not stated | `apps/ui-managers/src/features/rules/GlobalSettings.tsx` | Core fields wired; no logo or commission tiers. |
| R-65 | Compliance configuration UI | Partial | Defect | `apps/ui-managers/src/features/rules/ComplianceHub.tsx` | Calling window saves; "Weekly Attempt Cap" is wired to an unrelated field; hard rules are a static list. |
| R-66 | Collector goals stored server-side | Implemented | — | `apps/ui-collectors/src/shared/services/goalsService.ts` | `docs/MVP_GAPS.md` is out of date on this. |

---

## H. Front ends (paper §5)

| ID | Claim | Status | Context | Where | Note |
|---|---|---|---|---|---|
| R-67 | Platform operations console: agency onboarding, roles, creditor list, communications sandbox, system health | Implemented | — | `apps/ui-ops/src/features/` | |
| R-68 | Agency managers console ("quiet power"): Pulse, Inventory, Rules, Roster, Strategy, Auditing | Partial | In progress | `apps/ui-managers/src/features/` | Most sections are connected to the services; some panels still use sample data (see R-62, R-65). |
| R-69 | Morning compliance brief from the previous day's audit records | Designed only | In progress | — | Depended on the audit archive (R-55) and the brief (R-57). |
| R-70 | Collector workbench: one consumer's debts, history, notes and negotiation in one view | Implemented | — | `apps/ui-collectors/src/routes/workbench/$debtorId.tsx`; `src/features/workbench/` | Data assembled by R-19. |
| R-71 | Collector flow state: calls in sequence, details shown as each call starts, countdown to the next | Partial | In progress | `apps/ui-collectors/src/routes/flow-state.tsx`; `src/features/flow-state/` | The interface is built; it relies on the voice context, which was early (R-38, R-39). |
| R-72 | Performance layer for collectors (gamification) | Partial | In progress | `apps/ui-collectors/src/features/performance/` | A daily progress ring, a streak counter and server-side goals (R-66); the rest was planned. |
| R-73 | Consumer portal: cross-agency view, contact preferences per agency, debt validation, negotiation, calm design | Partial | Deferred | `apps/ui-consumers/src/features/` | Screens built (dashboard, journey map, validation vault, negotiation wizard); apart from sign-in, not yet connected to the services. |
| R-77 | Shared sign-in front end that hands each person to the right front end | Implemented | — | `apps/ui-auth/src/` | Hand-off passes tokens in the URL (K-04). |
| R-78 | Public product site | Implemented | — | `apps/ui-marketing/src/` | |
| R-81 | Audit screens: log search, pagination and CSV export (`ui-ops`); audit request center and reports (`ui-managers`) | Implemented | — | `apps/ui-ops/src/features/system/AuditLogPage.tsx`; `apps/ui-managers/src/features/auditing/` | Final code; the public copy had earlier versions, replaced by the [publication update](https://github.com/lucidityflows/verichron-recover/pull/3). |
| R-74 | Debt validation answered in minutes rather than weeks | Designed only | Deferred | — | A design goal; never measured. |

## Summary counts

| Status | Rows |
|---|---|
| Implemented | 35 |
| Partial | 28 |
| Designed only | 8 |
| Not built | 9 |
| Not measured | 1 |
| **Total** | **81** |

| Context of rows not implemented | Rows |
|---|---|
| In progress | 15 |
| Deferred | 5 |
| Defect | 8 |
| By design | 3 |
| Not stated | 12 |
| Not applicable | 3 |


---

## Known defects at commit `796a595`

Recover's environments were shut down in May 2026, and nothing described here is running. These are recorded so the code can be read accurately, not as open incidents.

| ID | Defect | Cause | What fixing it would take |
|---|---|---|---|
| K-01 | Internal routes rely on GCP's controls alone. The application's HMAC check exists but is skipped on 13 of 16 internal controllers, which are `@Public()`. The load balancer does not serve `/internal/*` routes. Access to the services themselves was set in GCP's configuration, which is not in the repository and is not verified here; the deploy scripts pass `--allow-unauthenticated` and do not set ingress, so the repository alone does not show that control. No test exercises `/internal/*` routes. | The route refactor moved access control for service-to-service calls from the application to GCP. Leftovers remain in the code: some service clients do not sign their calls (e.g. `apps/api-collectors/src/core/services/teams-client.service.ts`), and three front ends still contain calls to internal routes that the load balancer does not serve. | Keep the GCP controls and restore the application check as a second layer: send every service call through the signing client, remove `@Public()` from internal controllers, delete the leftover front-end calls, and record the ingress setting in the deploy scripts. |
| K-02 | The migrations create audit partitions only for January–April 2026, with no default partition. Later partitions are created by a maintenance step, not by a migration or a schedule, so a database built from the migrations alone rejects audit rows from 1 May 2026 until that step runs. | The initial partitions covered the life of the staging environment; the maintenance step was added with the archive work in March 2026. | Run the maintenance step on a schedule, or add a default partition. |
| K-03 | The March 2026 route refactor was not carried through every internal call. At 9 March, nine internal calls in five places used pre-refactor paths and received 404: collector workload, skills and territories (so assignment falls back to round-robin), the unassigned work-queue lookup, the team-overview analytics from transactions and communications, sticky assignment and team members in automations, and onboarding's final activation step. Documentation examples and unregistered duplicate orchestrators also carry old paths. | The route refactor was the last work done, and was unfinished (see K-01). | Update each call to its new route. Onboarding's activation call was **fixed** in the [publication update](https://github.com/lucidityflows/verichron-recover/pull/3), because the journey tests exercise it; the other eight remain as they were. |
| K-04 | Refresh tokens are returned in the response body, are not rotated or revocable, and the sign-in front end passes tokens to other front ends in the URL fragment. | The cross-front-end sign-in flow was built before the token design was finished. | HttpOnly refresh cookie, rotation on use, a revocation list, and a code exchange instead of tokens in the URL. |
| K-05 | The SSN encryption key falls back to a hard-coded development key when the environment variable is unset. | A development convenience never removed. | Fail at startup when the key is unset; use Cloud KMS. |
| K-06 | The audit request worker (R-80) starts with the service and claims jobs from `audit_requests`. A failed claim, such as a query made before migrations have run, was an unhandled promise rejection, and Node exited. | The worker's tick had `try`/`finally` but no `catch`. In staging, migrations ran before the services started, so it did not surface. | **Fixed** in the [publication update](https://github.com/lucidityflows/verichron-recover/pull/3) (commit `f5fc0eb`): a failed tick is logged and retried on the next interval, with a unit test that fails without the fix. |

---

## Changes since 9 March 2026

The register describes the code as it stood on 9 March 2026. When the repository was published in November 2026, the public copy was brought up to date so that its continuous integration passes, in one [publication update](https://github.com/lucidityflows/verichron-recover/pull/3). Each change is a separate commit there:

- The final audit work, simplified when the repository was cleaned, was restored (R-54, R-55, R-80, R-81).
- Docker images and CI moved from Node 20, past its end of life, to Node 22 LTS.
- The CI workflow was aligned with the repository's own setup: shared packages are linked after they are built, as the README describes, and the journey tests run after migrations and seeding, as the test CLI describes.
- Lint errors raised by the current version of the linter were fixed in the code.
- The journey tests, written before the March 2026 route refactor, were moved to the new routes. Client methods for endpoints that no longer exist, and that no test used, were removed.
- Two bugs were fixed: the audit worker crash (K-06), and onboarding's activation call, which still used its pre-refactor path (K-03).

With these changes, CI passes on the public repository: lint, build, 629 unit tests, migrations and seeding, and 156 of 160 journey cases, the rest skipped or marked to-do as described in R-12.

None of these changes alters a status above. Design and behavior are described as of 9 March 2026.
