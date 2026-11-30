## 6. How it was built

Recover is a single repository managed as a PNPM workspace. It holds:

- **12 back-end services** in NestJS and TypeScript, one per context.
- **6 front ends** in React and Vite: sign-in, and one for each of the five audiences in section 5.
- **Shared packages** for event contracts, authentication guards, request signing, the orchestrator, message publishing and subscribing, shared types and error handling.

**Data.** Ten of the twelve services own a PostgreSQL database, and none reads another's (R-02). In staging these were separate logical databases on one Cloud SQL instance (section 2). The analytics and automations services hold no data of their own. They work by asking other contexts. Communications also keeps its message log in MongoDB (R-11). Redis holds the consumer read model, the collectors' assignment registry and the shared state behind Socket.IO, which pushes live updates to the front ends (R-10).

**Contracts.** Each event has a TypeScript type in a shared package, and most subscribers validate incoming messages against a class-validator schema of their own; the analytics orchestrators and the real-time bridge do not (R-04). Each service but one generates an OpenAPI description. Five of the six front ends use clients generated from those descriptions with Orval, so a change to an endpoint becomes a compile error in the front end that uses it; the consumer portal, deferred past the pilot, barely does yet (R-03). This answered constraint 5 better than anything else in the design.

**Messaging.** Events travel over Google Cloud Pub/Sub (R-05). The orchestrator sends a request over Pub/Sub with a correlation identifier and waits up to 30 seconds for the reply. The service that answers gathers its data from other contexts over internal HTTP calls signed with HMAC-SHA256 (R-08, R-09). This machinery worked: events published by one context were received, validated and acted on by others in the staging deployment, and journey tests check that they arrive. Messages carry no ordering keys and there are no dead-letter topics (R-06). Only the audit context discards duplicate events (R-07).

```mermaid
flowchart LR
  Ctx["Each context publishes<br/>its domain events"] --> PS(("GCP Pub/Sub"))
  PS --> Au["audits<br/>hash-linked log"]
  PS --> Sub["subscribing contexts<br/>validate and act"]
  Col["collectors"] -->|"step 1: request + correlation ID"| PS
  PS -->|"step 2"| An["analytics orchestrator"]
  An -->|"step 3: signed internal HTTP"| Own["debtors, debts,<br/>transactions, communications"]
  An -->|"step 4: reply"| PS
  PS -->|"step 5: reply"| Col
```
*Figure 2. Events and request-and-reply. Contexts publish facts; the audit context and other subscribers act on them. A view that needs several contexts is requested over Pub/Sub and assembled by an analytics orchestrator.*

**Routes.** Routes fall into four classes: public, tenant and consumer, platform operations, and internal. The last work done on Recover was a refactor to this scheme: shorter routes built around the organization, with permissions in the route structure, platform operations kept apart from tenant routes, and routing automated through GCP so that it could be proven in staging and kept simple to maintain in production. It was done before any agency signed on, because routes are cheap to change before tenants depend on them and expensive afterwards. The load balancer serves only the first three classes. Access to internal routes moved with the refactor from the application to GCP's own controls (K-01).

**Integrations.** Card payments use the Stripe SDK, with idempotency keys and verified webhooks (R-25). Voice uses Twilio for browser calling and click-to-call (R-38, R-39). Both were designed to run on each agency's own account, so that payments would go straight to the agency and Recover would never hold its money. Each agency's settings hold its Stripe and Twilio keys, and the voice context stores its Twilio configuration per agency; the Stripe gateway still uses one platform key (R-79). Email goes through SendGrid. Creditor matching uses Vertex AI, with a deterministic fallback (R-59, R-61).

**Testing.** The main test strategy was end to end, and it was organized around requirements rather than code. The tests start from a written list of 63 system rules (`e2e/docs/system-rules.md`): what an agency would need, what compliance requires, and what the product promises. Each journey-test file is named for the rule it proves, and most run each case twice, on freshly created data and on pre-existing data. Continuous integration builds and type-checks the whole workspace, runs lint and the unit tests of six services, then starts the full stack in Docker (PostgreSQL, Redis, MongoDB, a Pub/Sub emulator and every service) and runs 29 journey-test files through the public APIs (R-12). They cover sign-in and token refresh, rejected and missing tokens, roles and permissions, agency onboarding, isolation of each agency's data, injection attempts, context switching, a consumer signing in across agencies, and event propagation. The journey tests were written before the March route refactor and were not migrated with it; they were moved to the new routes when the repository was published. On that update, CI runs 160 journey cases: 156 pass, 1 is skipped (the full consumer lifecycle, which waited on the deferred consumer portal), and 3 are marked to-do (the dunning sequence's stop-work cases, written but not enabled). Unit tests are thinner: about 46 files, concentrated in identity, organizations, debts and debtors. Four services have none, and the front ends have no automated tests (R-13, R-14).

**Developer tools.** Two command-line tools made the stack workable for one person. `e2e/cli.ts` sets up, migrates, seeds and tests the full stack. `scripts/vops.js` drives deployment, databases, seeding, secrets, and scaling every service to zero when it was not in use (R-75).

**Deployment.** Services ran on Google Cloud Run in a staging project, with Cloud SQL, Memorystore and Secret Manager, and the front ends were served from Cloud Storage (R-15). Staging went up on 13 January 2026, and continuous deployment followed from 20 January. A command in the operations tool scaled every service to zero between demonstrations. There is no production configuration.

**Security notes.** Three findings would have needed work before an agency's real data went in: internal routes relied on GCP's controls alone, with the application's own check bypassed (K-01); refresh tokens were not rotated or revocable (K-04); and the key that encrypts Social Security numbers fell back to a development key when unset (K-05).

---

*Notes for review (delete before publishing):*
- *About 480 words. Lines of code are deliberately left out: the front-end totals include generated clients and would mislead.*
- *Checked in code: SendGrid (`apps/api-communications/src/gateways/providers/sendgrid/`) and Memorystore (staging scripts).*
