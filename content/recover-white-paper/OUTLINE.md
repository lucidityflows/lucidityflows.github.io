> **Superseded:** the drafts in `drafts/` are now the source. Section numbers below are the original plan's: 1A became 2, 2 became 3, 3 became 4, 4 became 6, 5 became 8, 6 became 9, 7 became 10; sections 5 (front ends) and 7 (reading the code) were added.

# Recover — White Paper Outline (Draft v0.1)

**Working title:** *Recover: Design of a Multi-Tenant Debt Recovery Platform*
**Subtitle:** *An earlier Verichron Inc. project, built and not taken to market*
**Byline:** Robert Torres · Architecture retrospective · Draft v0.1 · describes `lucidityflows/verichron-recover` at commit `796a595`
**Target length:** 2,500–3,500 words (the Verichron White Paper is about 6,150)
**Voice:** the Verichron papers' voice: short, plain sentences, every result stated with its limit, no superlatives, no unmeasured numbers.

---

## Style rules for this paper (from the review)

1. A number appears only if it was measured, and the method is stated. Otherwise it's labeled a **design target** or left out.
2. No legal conclusions. Write "designed to support an evidentiary record", not "court-admissible".
3. Say where each control is enforced (server, UI, database) and what it doesn't cover.
4. Every claim in sections 3–4 has a row in the status table (section 5) that points to code at the pinned commit.
5. Banned words: *Iron Rules, Brain/Bouncer, Guardian, Vertical AI, agentic, hardware locking, physically, impossible, sub-5ms* (unless measured), *court-admissible, near-release*.
   Domain terms like "Pure Debt" may stay **once**, defined, in quotes.

---

## Front matter

### Abstract (~120 words)
One paragraph covering:
- What Recover is: a multi-tenant SaaS for agencies that collect consumer debt, with a self-service portal for the consumers themselves.
- The three design problems it was built around.
- What state it reached: the core contexts (identity, ledger, debtors, payments, communications, collector operations) were approaching a state fit for a pilot; voice and audit, the last two contexts started, were early. Never in production.
- What this paper does: explains five decisions, states what was built, and says what I would change.

### About this paper (~200 words)
- Who it's for: engineers and hiring reviewers who want to know how the system was reasoned about before reading code.
- What it is not: not a product, not a compliance opinion, not legal advice. Regulations are cited as design inputs, not as certified outcomes.
- Terms: the paper says "consumer"; the code says "debtor" (`api-debtors`, `DEBTOR_USER`). Say so once.
- Provenance: built under Verichron Inc. before the company focused on Verichron (forensics). Repo name keeps the `verichron-` prefix; the product name here is **Recover**.
- How to read it alongside the code: section 5 maps every claim to files at commit `796a595`.
- A short "What Recover is, and what it is not" list, in the Verichron paper's format:
  - *Multi-tenant, with one exception by design.* Agencies are isolated from each other; a consumer may see their own debts across agencies.
  - *Prevents, rather than reports, for email and SMS.* Those are checked server-side at the moment of dispatch. Voice calls and letters are not yet gated (R-37, R-38), and nothing covers contact made outside the platform.
  - *Records, not verdicts.* The audit log is tamper-evident against partial edits; it is not a legal determination.
  - *Close to a pilot, not to a launch.* It ran in a staging environment on Cloud Run with seeded data and never served a customer.

---

## 1. The problem (~350 words)
Three problems, stated plainly with no unsourced statistics:
1. **Compliance is usually checked after the fact.** Contact-frequency and calling-hour rules (FDCPA §1692c, Reg F 12 CFR 1006.14) are typically reviewed in reports, after the call was made.
2. **Operational churn lands on the financial record.** When queue assignment, priority and dial counts live on the debt row, every morning's redistribution rewrites the ledger table.
3. **A consumer's debts are spread across agencies.** Agencies must be isolated from each other, yet a consumer should be able to see and settle their own accounts in one place.

## 1A. How the architecture got here (~350 words)
*Drafted in full prose: see `drafts/01A-how-it-got-here.md`. Use it as the tone sample for the rest.*
- Four shapes: NestJS monolith → distributed monolith (PNPM workspace) → microservices split by technical concern (when the target became many agencies) → bounded contexts with DDD.
- The turning point: starting communications after the first five services, and finding it was several systems at once.
- The data growth that would not scale: debt history grows faster than debts; communications would swell.
- The choice: restructure around the domain, with the events between contexts as the source of the audit log.

## 2. Constraints (~250 words)
The handful that actually drove the decisions:
- Agencies must never see each other's data (tenant isolation as a hard invariant).
- A consumer's identity spans tenants; an agency user's does not.
- Contact rules must be enforceable at the moment of contact, not later.
- Audit records must outlive the users and staff they describe (multi-year retention).
- One engineer, so contracts between parts must be checked by the compiler, not by memory.

## 3. Five decisions (~1,500 words total, ~300 each)
Each is written as **Context → Decision → Alternatives rejected → Consequences (good and bad)**.

### 3.1 Service boundaries and a ledger kept apart from operations
- 12 services, each with its own database; the debt ledger (`api-debts`, `api-transactions`) holds no queue/assignment state; collector operations live in `api-collectors`; rules (`api-workflows`) are split from execution (`api-automations`).
- Alternative: a modular monolith with schema-per-module.
- Consequence: clean ownership, but cross-service reads needed an event orchestrator; see 6.

### 3.2 Three kinds of identity and a read model for the consumer view
- Platform, organization and debtor token contexts; org tokens are scoped to a single organization; debtor tokens span the organizations that hold the consumer's debts.
- Redis read model projected from events so the consumer portal doesn't fan out to services per request.
- Performance: **design target** only, unless benchmarked (open decision, see below).

### 3.3 Contact rules checked at dispatch
- Rules evaluated in `api-communications` at dispatch for email and SMS (R-36); the same rules are exposed as a pre-flight endpoint (R-40).
- The design point worth making: the server is the enforcement point. A UI check can only warn, which is why the UI hook was never the control (R-47).
- What is built: calling window, a frequency cap counted across all channels, opt-out, Massachusetts (R-41 to R-44). What is not: voice gating, DNC, bankruptcy stay, agency-level overrides being read (R-38, R-39, R-45, R-46).
- Limits: time zone comes from a consumer preference and defaults to UTC (R-41), which is the first thing I would fix.

### 3.4 An audit log that outlives its subjects
- Actor snapshot instead of foreign key (staff who leave remain identifiable), minimal change deltas, per-entity SHA-256 hash chain, monthly partitions.
- Design choice from 1A: the events that pass between contexts are the audit source, so the audit log needs no write path of its own in each service. Consequence: audit coverage is exactly the set of events `api-audits` subscribes to, today 19 of 181 (R-53).
- Why per-entity chains: no global write contention, and verification matches how an auditor asks ("show me this account's history").
- Limits: the chain is unsigned and unanchored (R-50), so it detects a partial edit but not a full rewrite by someone with database write access; 19 of 181 event types are audited (R-53).
- Designed, not built: Parquet/GCS archival, BigQuery, 7-year retention, AI briefs (R-55 to R-57). Present these as the design, clearly labeled, in one short paragraph.

### 3.5 Shared creditor records with human review
- Platform-wide creditor list plus each agency's own list; imports matched by Vertex AI with an EIN exact-match shortcut (R-58, R-59).
- The code is more conservative than the old text: **nothing is auto-merged**. Every match of 40 or above becomes a conflict for a person to resolve; below 40 a local record is created (R-60). That is the better story: the model suggests, a person decides.
- Deterministic Levenshtein fallback when the model is off or fails (R-61). The bulk-approval UI is a mock (R-62).

## 4. How it was built (~300 words)
- PNPM monorepo; OpenAPI → Orval typed clients; shared event contracts; HMAC for internal calls; Pub/Sub; CI contents; e2e suite; staging on Cloud Run.
- Test depth stated honestly: about 46 unit spec files across 8 services, 29 API journey tests run in CI against a Docker stack, no UI tests (R-12 to R-14).

## 5. Status at commit 796a595 (table)
Implemented / Partial / Designed only / Not built, with file paths. *(See STATUS-TABLE.md.)*

## 6. What I would change (~500 words)
Expanded from the current retrospective:
0. **Validate before building out.** The build ran ahead of customer validation: voice, audit and AI features were started before any agency had used the core. A pilot with one agency on the earlier, smaller shape would have told me which contexts mattered.
1. **Bounded contexts are not microservices.** Let boundaries move cheaply before making them physical. The system went from distributed monolith to microservices to bounded contexts. Each move was expensive because every boundary was a network boundary and a database. A modular monolith with enforced module boundaries would have let the contexts settle first, then be split along the seams that proved real (ledger, communications, audit).
2. **Size a context by its responsibilities, not its name.** Communications looked like a utility and turned out to be the largest context (consumer messages under contact rules, staff invitations with per-member roles, verification and reset mail, collector-scheduled and internal messages, and its own log store). I would map a context's message types and consumers before giving it a boundary.
3. **Design storage around how each kind of data grows.** A debt changes little; its history grows without end. Separating the two early (as the ledger and audit split eventually did) is cheaper than discovering it at 10,000 debts per portfolio.
4. Merge `api-workflows` + `api-automations` for v1.
5. A shared Redis package from day one.
6. PNPM injected-workspace build ordering.
7. Sign or externally anchor audit chain heads.
8. Benchmarks before numbers: measure the read model before quoting latency.
9. **Documentation ran ahead of the code.** The design documents describe more than was built (archival, AI briefs, voice gating). Keeping a status register beside the design, as the Verichron papers now do, is the lesson I carried forward. *(This is the honest framing for the gap the status table shows, and it ties Recover to Verichron's method.)*
10. *(Add one or two of your own; this section matters most to reviewers.)*

## 7. Why it stopped (~200 words)
*From your account; no implication of imminent commercial success.*
- By the time voice and audit were being built, the real cost of running the system was clear:
  - keeping a live, demo-ready environment running;
  - the conference circuit needed to build real connections with collection agencies;
  - the long time needed to become a known presence, with a product still shifting to meet what prospective customers needed.
- It was close to ready for a pilot, but a pilot needed resources and connections it did not have.
- It was too large to hand to employees without a proven pilot, and I did not want to commit my life to that one product.
- So it stopped there, and Verichron Inc. turned to Verichron.
- Closing line candidate: *"What it left behind was a way of working: state each claim with its evidence, and state what was not built as plainly as what was."* (Ties to section 6, item 9.)

## References
FDCPA (15 U.S.C. §1692 et seq.); CFPB Regulation F (12 CFR Part 1006), incl. §1006.14 call-frequency presumption; FCRA §604; GDPR Art. 15; SOC 2 TSC CC6.1; plus links to repo docs.

## Declaration of AI assistance
Same form as the Verichron papers.

---

## Open decisions for you
0. ~~Known defects: fix or disclose.~~ Decided: described in `STATUS.md` as K-01 to K-05; environments were shut down in May 2026.
1. **Latency figures:** benchmark the Redis read model (docker-compose.test.yml has Redis) or drop numbers and say "design target".
2. **Section 6 additions:** anything you'd change that isn't in the repo's docs.
3. **Where it lives:** `docs/WHITE-PAPER.md` in `verichron-recover` (my recommendation), rendered on the portfolio in Phase 2.
