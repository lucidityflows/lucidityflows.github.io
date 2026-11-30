## 7. Reading the code

Recover is large, and most of it is ordinary. These are the places where its design is easiest to see, in the order I would read them. Paths are relative to the repository root.

1. **Three kinds of identity.** `apps/api-users/src/auth/auth.service.ts` issues the three token contexts; `packages/auth/src/guards/org-context.guard.ts` enforces them on every request (section 4.2).
2. **Agencies kept apart, and proven so.** `e2e/journeys/TC-SEC-002-org-data-isolation.e2e.spec.ts`, then `TC-USR-AUTH-003-context-switching` and `TC-USR-AUTH-011-debtor-multi-org-login` in the same folder. They run against the whole stack in Docker.
3. **Contact rules at the moment of sending.** `apps/api-communications/src/dispatch/dispatch.service.ts`, then the rules beside it in `src/compliance/rules/` (section 4.3).
4. **Events between contexts.** `packages/event-subscriber/src/subscriber-discovery.service.ts` and `base-listener.abstract.ts` for how a context subscribes and validates; `packages/event-orchestrator/src/base-orchestrator.abstract.ts` for request and reply across contexts.
5. **Analytics across services.** `apps/api-analytics/src/dashboards/collectors/orchestrators/debtor-focus.orchestrator.ts` builds the collector's view of one consumer from four contexts without a single cross-database query.
6. **The audit chain.** `apps/api-audits/src/storage/services/audit-hash.service.ts` (section 4.4).
7. **A model that proposes, and a person who decides.** `apps/api-debts/src/creditors/creditor-resolution.service.ts` and `ai/vertex-ai-entity-matcher.service.ts` (section 4.5).
8. **Two ways of collecting.** `apps/ui-collectors/src/routes/workbench/$debtorId.tsx` and `routes/flow-state.tsx` (section 5.3).
9. **Tools for one developer.** `e2e/cli.ts` sets up, migrates, seeds and tests the full stack in four commands; `scripts/vops.js` is a menu for deployment, databases, seeding, secrets and scaling every service to zero when it was not in use (R-75).
