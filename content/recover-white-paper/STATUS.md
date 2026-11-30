# Recover — Status register at commit `796a595` (Draft 0.1)

Every row was checked against the **source code** at `lucidityflows/verichron-recover@796a595`, not against `docs/` or `recent-docs/`. Paths are relative to the repo root. Line numbers are approximate (±2).

**Status key**
- **Implemented**: the code does what the row says.
- **Partial**: some of it is real; the note says what is missing.
- **Designed only**: described in the repo's docs, with no working code.
- **Not built**: neither code nor a working stub.

> Draft. Notes will be shortened for publication.

---

## A. Structure and infrastructure (paper §4.1, §6)

| ID | Claim | Status | Where | Note |
|---|---|---|---|---|
| R-01 | 12 NestJS services in one PNPM monorepo | Implemented | `apps/api-*`, `pnpm-workspace.yaml` | |
| R-02 | Each service owns its own Postgres database; none reads another's | Partial | `scripts/postgres-init.sh:15-28`; e.g. `apps/api-debts/src/app.module.ts:59-68` | 10 of 12 open a database. `api-analytics` and `api-automations` have none at runtime. No cross-database reads anywhere; cross-service data goes over HTTP `/internal/*` or Pub/Sub. |
| R-03 | OpenAPI spec per service, generating typed clients for the UIs (Orval) | Partial | `apps/*/src/generate-openapi.ts`; `apps/ui-managers/orval.config.ts` | 11 of 12 services (not `api-automations`). 5 of 6 UIs use generated clients; `ui-consumers` barely uses them. |
| R-04 | Shared event contracts, validated at runtime by subscribers | Partial | `packages/events/src/payloads/**`; `packages/event-subscriber/src/base-listener.abstract.ts:80-88` | Types live in `packages/events`; runtime validation uses about 215 per-app class-validator DTOs. Analytics orchestrator handlers and the realtime bridge skip validation. Invalid messages are logged and dropped. |
| R-05 | Event transport on GCP Pub/Sub | Implemented | `packages/event-publisher/src/event-publisher.service.ts`; `packages/event-subscriber/src/event-subscriber.service.ts` | Publisher retries 3 times with exponential backoff on transient errors. |
| R-06 | Ordering keys per entity; dead-letter topics | Not built | — | No `orderingKey` or dead-letter policy anywhere. |
| R-07 | Idempotent processing by `event_id` | Partial | `apps/api-audits/src/storage/services/audit-log-writer.service.ts:40-73` | Only in `api-audits` (advisory lock plus a dedup table). No generic dedup. |
| R-08 | Request/reply orchestration with correlation IDs and timeouts | Implemented | `packages/event-orchestrator/src/event-orchestrator.client.ts:95-137`; `base-orchestrator.abstract.ts:81-150` | Request/reply over Pub/Sub with a 30s timeout. The fan-out is signed HTTP to `/internal/*`, not Pub/Sub. Used by analytics (11 orchestrators), collectors and organizations. |
| R-09 | HMAC-SHA256 signing of internal service calls with a replay window | Partial | `packages/security/src/hmac-signer.ts:45-119`; `packages/auth/src/guards/jwt.guard.ts:25-67` | Signing and verification exist, and the orchestrator signs its calls, but 13 of 16 internal controllers are marked `@Public()`, which skips verification. See K-01. |
| R-10 | Real-time notifications over Socket.IO with a Redis adapter | Implemented | `apps/api-organizations/src/realtime/redis-io.adapter.ts:14-40`; `realtime.gateway.ts` | JWT handshake; per-org and per-user rooms. |
| R-11 | MongoDB for communication logs | Implemented | `apps/api-communications/src/logs/schemas/communication-log.schema.ts` | The 7-year TTL index is commented out (`:260`). |
| R-12 | CI: lint, build/typecheck, unit tests, API journey tests | Implemented | `.github/workflows/ci.yml` | Unit tests run for 6 of 12 services. 29 API journey tests run against a Docker stack. `eslint --fix` in CI auto-fixes rather than fails. |
| R-13 | Unit test coverage | Partial | `apps/api-*/src/**/*.spec.ts` | About 46 spec files: users 11, debtors 11, organizations 10, debts 8, audits 2, communications 2, automations 1, workflows 1. Analytics, collectors, transactions and voice have 0. UIs and packages have 0. |
| R-14 | UI end-to-end tests | Not built | `e2e/ui-journeys/auth.spec.ts` | One Playwright test (invalid login), not run in CI. 87 test-case specs exist as Markdown only. |
| R-15 | Staging deployment on Cloud Run | Implemented | `scripts/deploy-all-staging.sh`; `.github/workflows/cd-staging.yml` | No production configuration exists. The CD workflow has no test step and omits `api-audits` from its build matrix. |
| R-75 | Developer tooling for one person | Implemented | `e2e/cli.ts`; `scripts/vops.js` | Full-stack setup, migration, seeding and tests; a menu for deployment, databases, seeding, secrets and scaling services to zero. |
| R-76 | Analytics assembled across services | Implemented | `apps/api-analytics/src/dashboards/*/orchestrators/` | 14 orchestrators (dashboard summary, recovery trends, portfolio performance, geographic flows, leaderboards, debtor focus and others) build views from several contexts without cross-database queries. |

## B. Ledger, operations and automation (paper §4.1)

| ID | Claim | Status | Where | Note |
|---|---|---|---|---|
| R-16 | The debt ledger holds no collector, queue or dial-attempt state | Implemented | `apps/api-debts/src/debts/entities/debt.entity.ts` | Confirmed: financial, status, dispute, date and creditor fields only. Nothing in collectors or automations writes to it. |
| R-17 | Ledger balances update from payment and contact events | Not built | `apps/api-debts/src/debts/listeners/` | `currentBalance`, `lastPaymentDate` and `lastContactDate` are never updated by events, though the entity comments say they are. |
| R-18 | Collector work queues kept apart from the ledger | Implemented | `apps/api-collectors/src/work-queue/entities/work-queue-item.entity.ts`; `assignments/assignment-registry.service.ts` | Queue items live in Postgres, keyed by **debtor**. Redis holds an assignment registry and a 24h "sticky collector" key. |
| R-19 | Single "Debtor 360" view for the collector | Implemented | `apps/api-analytics/src/dashboards/collectors/orchestrators/debtor-focus.orchestrator.ts` | Assembled by `api-analytics` from debtors, debts, transactions and communications, not by `api-collectors`. |
| R-20 | Rules (what/when) separated from execution (how) | Implemented | `apps/api-workflows/src/engine/engine.service.ts`; `scheduler/scheduler.service.ts`; `apps/api-automations/src/auto-assignment/auto-assignment-executor.service.ts` | BullMQ delayed jobs in workflows. Only 4 trigger listeners exist; seeded templates reference more trigger types. |
| R-21 | Assignment by skill, territory and workload | Partial | `apps/api-automations/src/auto-assignment/auto-assignment-executor.service.ts:268-457` | Strategies are written out, but the orchestrator calls `/internal/collectors/{workload,skills,territories}` while the controller serves `/internal/collectors/profiles/...`. **Every strategy likely falls back to round-robin.** |
| R-22 | Statute-of-limitations calculator for 50 states and DC | Partial | `apps/api-debts/src/statute-of-limitations/statute-calculator.service.ts` | All 51 jurisdictions' data is present, but the service is **never registered or called**; the SOL fields are never written. |
| R-23 | Settlement offers between agency and consumer | Partial | `apps/api-transactions/src/settlement-offers/` | Multiple offers per debt with approve/reject. No round number or counter-offer link, and no HTTP endpoint to create an offer. |
| R-24 | Bankruptcy filings (Chapters 7, 11, 13) stop contact | Partial (model only) | `apps/api-transactions/src/bankruptcy-filings/` | Entity, enum and event exist. No controller, no caller, and **no service subscribes to the event**; nothing blocks contact. |
| R-25 | Card payments and installment plans through Stripe | Implemented | `apps/api-transactions/src/gateways/stripe/stripe.service.ts`; `payment-plans/payment-plan.service.ts` | Real Stripe SDK with idempotency keys and webhook verification. Installments are triggered via an internal endpoint (scheduler not included). `paymentsCompleted` is incremented when a payment is queued, before Stripe confirms it. |

## C. Identity and the consumer view (paper §4.2)

| ID | Claim | Status | Where | Note |
|---|---|---|---|---|
| R-26 | Three token contexts: platform, organization, debtor | Implemented | `apps/api-users/src/auth/auth.service.ts:246-287`; `packages/auth/src/guards/org-context.guard.ts:97-183` | Org tokens are scoped to one organization; debtor tokens cover every organization holding that person's debts. |
| R-27 | One person can switch between org-staff and debtor contexts | Implemented | `apps/api-users/src/auth/auth.controller.ts:98-120` | Single-use exchange token, then a new token for the target context. Old tokens are not revoked. |
| R-28 | Short-lived access tokens with refresh | Partial | `apps/api-users/src/auth/auth.service.ts:398-522` | Refresh tokens travel in the JSON body, not an HttpOnly cookie, and are not rotated. |
| R-29 | MFA | Designed only | `apps/api-organizations/src/settings/dto/full-settings.dto.ts:196` | Stored as an org setting with UI toggles; nothing enforces it. |
| R-30 | Passwordless magic links; SSO | Not built | `packages/enums/src/auth/login-method.enum.ts` | Enum values only. Debtors receive an activation link that sets a password. |
| R-31 | Debtor-to-user linking across agencies | Implemented | `apps/api-debtors/src/identity/identity.service.ts:183-204` | `DEBTORS_USER_LINKED` is published and consumed by `api-debts`. |
| R-32 | Redis read model for the consumer's cross-agency debt list | Partial | `apps/api-debts/src/debts/redis-read-model/debt-index.service.ts` | Projected from 2 events (user linked, debt created). Updates and removals are never called. Reads fall back to Postgres. |
| R-33 | Read-model latency figure | Not measured | — | No benchmark or load test exists. The paper states a target or no number. |
| R-34 | Consumer PII held in its own service; SSNs encrypted | Partial | `apps/api-debtors/src/identity/entities/debtor-identity.entity.ts` | AES-256-GCM, key from an environment variable with a hard-coded development fallback. Not Cloud KMS, though a comment says KMS. See K-05. |
| R-35 | Skip-tracing through an external provider | Designed only | `apps/api-debtors/src/verifications/providers/skip-trace.provider.ts` | Stub with a random hit rate. |

## D. Contact rules (paper §4.3)

| ID | Claim | Status | Where | Note |
|---|---|---|---|---|
| R-36 | Email and SMS are checked at the moment of dispatch, server-side | Implemented | `apps/api-communications/src/dispatch/dispatch.service.ts:49-85` | Blocked sends are logged and publish `COMMUNICATION_BLOCKED`. Two transactional user emails (account creation, password reset) bypass the check by design. |
| R-37 | Letters checked at dispatch | Not built | `apps/api-communications/src/dispatch/dispatch.service.ts:220` | Letters are not implemented. |
| R-38 | Voice calls checked before dialing | Not built | `apps/api-voice/src/calls/calls.service.ts` | `api-voice` does not call the compliance service. |
| R-39 | Do-not-call enforcement on voice | Designed only | `apps/api-voice/src/shared/services/communications.service.ts:14-18` | Stub that always returns false. |
| R-40 | Pre-flight check endpoint (`POST /compliance/check`) | Implemented | `apps/api-communications/src/compliance/compliance.service.ts:22-50` | Same rules as dispatch. |
| R-41 | Rule: 08:00–21:00 in the consumer's local time | Partial | `apps/api-communications/src/compliance/rules/time-of-day.rule.ts` | Time zone comes from a hand-set debtor preference; it **defaults to UTC** if unset. |
| R-42 | Rule: Reg F 7-calls-in-7-days | Partial | `.../rules/frequency-limit.rule.ts` | Counts every logged contact on every channel per debtor, not calls per debt. Also a daily cap (default 3). |
| R-43 | Rule: cease-and-desist / opt-out by channel | Partial | `.../rules/opt-out.rule.ts` | A generic do-not-contact flag plus per-channel opt-out. No C&D record and no affirmative consent check. |
| R-44 | Rule: state-specific limits | Partial | `.../rules/state-restriction.rule.ts:19-35` | Massachusetts only. |
| R-45 | Rule: bankruptcy stay | Not built | — | See R-24. |
| R-46 | Agency can set stricter-than-legal limits | Partial | `apps/api-organizations/src/settings/dto/full-settings.dto.ts:55-154` | Stored and editable in the UI, but **the compliance rules never read them**. |
| R-47 | Collector UI disables call/SMS controls ahead of the rule | Not built | `apps/ui-managers/src/shared/hooks/useComplianceCheck.ts` | The hook is in `ui-managers`, nothing imports it, and it disables nothing. `ui-collectors` listens for `COMPLIANCE_BLOCKED` events instead. |

## E. Audit log (paper §4.4)

| ID | Claim | Status | Where | Note |
|---|---|---|---|---|
| R-48 | Per-entity SHA-256 hash chain | Implemented | `apps/api-audits/src/storage/services/audit-hash.service.ts:46-213` | Chained per (organization, target type, target id). Only `prev_hash` is stored; a record's own hash is recomputed. |
| R-49 | Chain verification endpoints | Implemented | `apps/api-audits/src/audits/audits.controller.ts:160` | Per entity and per organization (ops). |
| R-50 | Chain heads signed or anchored externally | Not built | — | No signing, no anchoring, and no database rule blocking UPDATE/DELETE. |
| R-51 | Actor snapshot instead of user foreign key | Implemented | `apps/api-audits/src/storage/entities/audit-log.entity.ts:40` | |
| R-52 | Minimal old/new change deltas | Partial | `apps/api-audits/src/ingestion/listeners/domain-events.listener.ts:70-73` | Often synthetic (e.g. `DEBT.UPDATED` always has `old: null`). |
| R-53 | Every service's events are audited | Partial | `apps/api-audits/src/ingestion/listeners/` | 19 of 181 event types. Not audited: auth, communications (including blocks), voice, debtors, collectors, workflows, automations. |
| R-54 | Monthly range partitions | Partial | `apps/api-audits/migrations/1769378196773-InitialSchema.ts:42-70` | Fixed partitions for Jan–Apr 2026 only; partition maintenance is a stub. |
| R-55 | Archive to Parquet in GCS after 90 days; BigQuery external tables | Designed only | `apps/api-audits/src/audits/audits.service.ts:374-428` | Simulated: writes metadata rows with a made-up object key and checksum. Nothing is uploaded or detached. |
| R-56 | 7-year retention | Designed only | — | Depends on R-55. |
| R-57 | Nightly AI compliance brief | Designed only | `apps/api-audits/src/audits/audits.service.ts:488-557` | A SQL count of `%FAILED%` / `%ERROR%` actions, triggered manually. No scheduler, BigQuery or LLM. |

## F. Creditor records (paper §4.5)

| ID | Claim | Status | Where | Note |
|---|---|---|---|---|
| R-58 | Platform-wide creditor list plus each agency's own records, with a conflict queue | Implemented | `apps/api-debts/src/creditors/entities/` | `GlobalCreditor`, `Creditor`, `CreditorConflict`. |
| R-59 | Import-time matching with Vertex AI | Implemented | `apps/api-debts/src/creditors/ai/vertex-ai-entity-matcher.service.ts` | Gemini returns 0–1, scaled to 100. An EIN exact match scores 100. |
| R-60 | Confidence bands, with humans deciding | Implemented | `apps/api-debts/src/creditors/creditor-resolution.service.ts:57-60` | 95+ high, 70–94 medium, 40–69 low: **all create a conflict for human review; nothing is auto-merged.** Below 40, a local creditor is created silently. |
| R-61 | Deterministic fallback when the model is unavailable | Implemented | `vertex-ai-entity-matcher.service.ts:259-277` | Levenshtein when Vertex is disabled, unconfigured or errors. |
| R-62 | Bulk approval UI for high-confidence matches | Designed only | `apps/ui-managers/src/features/inventory/components/RepairShopGrid.tsx:28-80` | Runs on hard-coded mock rows. |

## G. Management UI (paper §5)

| ID | Claim | Status | Where | Note |
|---|---|---|---|---|
| R-63 | Team management (add/remove members, roles) | Implemented | `apps/ui-managers/src/features/roster/` | |
| R-64 | Organization settings | Partial | `apps/ui-managers/src/features/rules/GlobalSettings.tsx` | Core fields wired; no logo or commission tiers. |
| R-65 | Compliance configuration UI | Partial | `apps/ui-managers/src/features/rules/ComplianceHub.tsx` | Calling window saves; "Weekly Attempt Cap" is wired to an unrelated field; hard rules are a static list. |
| R-66 | Collector goals stored server-side | Implemented | `apps/ui-collectors/src/shared/services/goalsService.ts` | `docs/MVP_GAPS.md` is out of date on this. |

---

## H. Front ends (paper §5)

| ID | Claim | Status | Where | Note |
|---|---|---|---|---|
| R-67 | Platform operations console: agency onboarding, roles, creditor list, communications sandbox, system health | Implemented | `apps/ui-ops/src/features/` | |
| R-68 | Agency managers console ("quiet power"): Pulse, Inventory, Rules, Roster, Strategy, Auditing | Partial | `apps/ui-managers/src/features/` | Most sections are connected to the services; some panels still use sample data (see R-62, R-65). |
| R-69 | Morning compliance brief from the previous day's audit records | Designed only | — | Depended on the audit archive (R-55) and the brief (R-57). |
| R-70 | Collector workbench: one consumer's debts, history, notes and negotiation in one view | Implemented | `apps/ui-collectors/src/routes/workbench/$debtorId.tsx`; `src/features/workbench/` | Data assembled by R-19. |
| R-71 | Collector flow state: calls in sequence, details shown as each call starts, countdown to the next | Partial | `apps/ui-collectors/src/routes/flow-state.tsx`; `src/features/flow-state/` | The interface is built; it relies on the voice context, which was early (R-38, R-39). |
| R-72 | Performance layer for collectors (gamification) | Partial | `apps/ui-collectors/src/features/performance/` | A daily progress ring, a streak counter and server-side goals (R-66); the rest was planned. |
| R-73 | Consumer portal: cross-agency view, contact preferences per agency, debt validation, negotiation, calm design | Partial | `apps/ui-consumers/src/features/` | Screens built (dashboard, journey map, validation vault, negotiation wizard); apart from sign-in, not yet connected to the services. |
| R-74 | Debt validation answered in minutes rather than weeks | Designed only | — | A design goal; never measured. |

## Summary counts

| Status | Rows |
|---|---|
| Implemented | 30 |
| Partial | 27 |
| Designed only | 9 |
| Not built | 9 |
| Not measured | 1 |
| **Total** | **76** |

*(Counts will be rechecked before publication.)*

---

## Known defects at commit `796a595`

Recover's environments were shut down in May 2026, and nothing described here is running. These are recorded so the code can be read accurately, not as open incidents.

| ID | Defect | Cause | What fixing it would take |
|---|---|---|---|
| K-01 | Internal routes skip request-signature checks. 13 of 16 `internal/*` controllers are `@Public()`, which makes the global guard return before verifying the HMAC signature. The staging load balancer did not route `/internal/*`, but services were deployed with `--allow-unauthenticated` and no ingress restriction, so their `*.run.app` URLs accepted those routes. Exposed routes included `POST /internal/users/provision-initial-admin` and `POST /internal/users/summaries`. No test exercises `/internal/*` routes. | The route refactor into public, tenant/consumer (`v1`), platform operations (`ops`) and internal classes was the last work done, and was not finished. The orchestrator signs its calls (`packages/event-orchestrator/src/base-orchestrator.abstract.ts:294`), but other callers do not (e.g. `apps/api-collectors/src/core/services/teams-client.service.ts`), and three front ends still call internal routes (`ui-ops` onboarding; `ui-collectors` and `ui-managers` communications analytics). `@Public()` kept them working. | Move the front-end calls to `v1` or `ops`; route the remaining service calls through the signing client; remove `@Public()` from internal controllers; deploy with `--ingress internal-and-cloud-load-balancing`. |
| K-02 | Audit partitions exist only for January–April 2026, with no default partition, and partition maintenance is a stub. A database built from the migrations would reject audit rows dated from 1 May 2026. | The partitions covered the life of the staging environment, which was shut down in May 2026. Automated partition creation was part of the unfinished archival work (R-55). | Add a default partition, or create partitions ahead in the maintenance job. |
| K-03 | The assignment orchestrator calls `/internal/collectors/{workload,skills,territories}`; the controller serves `/internal/collectors/profiles/...`. | Paths changed in the route refactor; this caller was not updated. | Update the three paths. Until then, skill, territory and workload strategies fall back to round-robin. |
| K-04 | Refresh tokens are returned in the response body, are not rotated or revocable, and the sign-in front end passes tokens to other front ends in the URL fragment. | The cross-front-end sign-in flow was built before the token design was finished. | HttpOnly refresh cookie, rotation on use, a revocation list, and a code exchange instead of tokens in the URL. |
| K-05 | The SSN encryption key falls back to a hard-coded development key when the environment variable is unset. | A development convenience never removed. | Fail at startup when the key is unset; use Cloud KMS. |

