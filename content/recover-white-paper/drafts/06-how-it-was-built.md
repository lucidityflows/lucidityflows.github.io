## 6. How it was built

Recover is a single repository managed as a PNPM workspace. It holds:

- **12 back-end services** in NestJS and TypeScript, one per context.
- **6 front ends** in React and Vite: sign-in, and one for each of the five audiences in section 5.
- **Shared packages** for event contracts, authentication guards, request signing, the orchestrator, message publishing and subscribing, shared types and error handling.

**Data.** Ten of the twelve services own a PostgreSQL database, and none reads another's (R-02). The analytics and automations services hold no data of their own. They work by asking other contexts. Communications also keeps its message log in MongoDB (R-11). Redis holds the consumer read model, the collectors' assignment registry and the shared state behind Socket.IO, which pushes live updates to the front ends (R-10).

**Contracts.** Each event has a TypeScript type in a shared package, and each subscriber validates incoming messages against a class-validator schema of its own (R-04). Each service but one generates an OpenAPI description. Five of the six front ends call the services through clients generated from those descriptions with Orval, so a change to an endpoint becomes a compile error in the front end that uses it (R-03). This answered constraint 5 better than anything else in the design.

**Messaging.** Events travel over Google Cloud Pub/Sub (R-05). The orchestrator sends a request over Pub/Sub with a correlation identifier and waits up to 30 seconds for the reply. The service that answers gathers its data from other contexts over internal HTTP calls signed with HMAC-SHA256 (R-08, R-09). This machinery worked: events published by one context were received, validated and acted on by others in the staging deployment, and journey tests check that they arrive. Messages carry no ordering keys and there are no dead-letter topics (R-06). Only the audit context discards duplicate events (R-07). Routes fall into four classes: public, tenant and consumer, platform operations, and internal. Only the first three were reachable through the load balancer. The move to this scheme was the last work done on Recover and was not finished: some callers, including three front ends, still called internal routes without signing, so those routes were left open to keep them working (K-01).

**Integrations.** Card payments use the Stripe SDK, with idempotency keys and verified webhooks (R-25). Voice uses Twilio for browser calling and click-to-call; it was early (R-38, R-39). Email goes through SendGrid. Creditor matching uses Vertex AI, with a deterministic fallback (R-59, R-61).

**Testing.** The main test strategy was end to end. Continuous integration builds and type-checks the whole workspace, runs lint and the unit tests of six services, then starts the full stack in Docker (PostgreSQL, Redis, MongoDB, a Pub/Sub emulator and every service) and runs 29 journey tests through the public APIs (R-12). They cover sign-in and token refresh, rejected and missing tokens, roles and permissions, agency onboarding, isolation of each agency's data, injection attempts, context switching, a consumer signing in across agencies, event propagation, and a dunning sequence that stops when it should. Unit tests are thinner: about 46 files, concentrated in identity, organizations, debts and debtors. Four services have none, and the front ends have no automated tests (R-13, R-14).

**Developer tools.** Two command-line tools made the stack workable for one person. `e2e/cli.ts` sets up, migrates, seeds and tests the full stack. `scripts/vops.js` drives deployment, databases, seeding, secrets, and scaling every service to zero when it was not in use (R-75).

**Deployment.** Services ran on Google Cloud Run in a staging project, with Cloud SQL, Memorystore and Secret Manager, and the front ends were served from Cloud Storage (R-15). There is no production configuration.

---

*Notes for review (delete before publishing):*
- *About 480 words. Lines of code are deliberately left out: the front-end totals include generated clients and would mislead.*
- *Checked in code: SendGrid (`apps/api-communications/src/gateways/providers/sendgrid/`) and Memorystore (staging scripts).*
