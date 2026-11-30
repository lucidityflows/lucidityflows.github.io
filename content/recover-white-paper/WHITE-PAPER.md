# Recover: Design of a Multi-Tenant Debt Recovery Platform

*An earlier Verichron Inc. project, built and not taken to market*

Robert Torres · Architecture retrospective · Draft 0.1 · ⟦TBD: date⟧
Describes [`lucidityflows/verichron-recover`](https://github.com/lucidityflows/verichron-recover) at commit `796a595`

---

## Abstract

Recover is a multi-tenant platform for agencies that collect consumer debt, with a self-service portal for the consumers themselves. It was built around three problems: contact rules that are usually checked after the contact has been made, operational work that is written onto the financial record, and a consumer's debts that are spread across agencies which must not see each other's data. Its answer was a set of bounded contexts, each owning its own data and learning about the others through events, with contact rules checked at the moment of dispatch and the same events kept as a hash-chained audit log. The core contexts reached a state close to a pilot. Voice and audit, the last two started, were early, and Recover never served a customer. This paper explains five design decisions, lists what was built and what was not, and says what I would do differently.

## About this paper

This paper is for engineers and reviewers who want to understand how a system was reasoned about before they read its code. It describes Recover as it stands in its public repository, at the commit named above, and states each part's limit beside it.

It is not a product description, and it is not a compliance opinion. Regulations are cited as inputs to the design. Nothing here says that Recover, or any part of it, satisfies a regulation. That would be a finding for a regulator or a court, and Recover was never examined by either.

Recover began as software for a collection agency of my own, planned from February 2025; the software moved from design to development in June 2025. When its design turned to serving many agencies, I founded Verichron Inc. in January 2026 to bring it to market as a software product, and then decided not to (section 7). Verichron Inc.'s product today is Verichron, a forensic tool begun in July 2026. The repository keeps the `verichron-` prefix; this paper calls the system Recover. The paper says "consumer" for the person who owes a debt. The code says "debtor" (`api-debtors`, `DEBTOR_USER`), which is the industry's term.

Section 5 summarizes what was built. Every claim in this paper has a row in the status register that accompanies it, [`STATUS.md`](STATUS.md), with the files that show it. A claim with no row there is not made.

**What Recover is, and what it is not:**

- **Multi-tenant, with one deliberate exception.** Agencies cannot see each other's data. A consumer can see their own debts across every agency that holds one.
- **Prevents, rather than reports, for email and SMS.** Those are checked on the server at the moment they are sent. Voice calls and letters are not yet checked, and nothing covers contact made outside the platform.
- **A record, not a verdict.** The audit log shows whether part of an entity's history was changed. Whether that history is evidence of anything is for someone else to decide.
- **Close to a pilot, not to a launch.** It ran in a staging environment on Google Cloud Run with seeded data until May 2026, when its environments were shut down. It never served a customer.

## 1. The problem

Recover was built around three problems. Each is familiar to anyone who has worked inside a collection agency, and each became sharper once the platform had to serve many agencies at once.

### 1.1 Contact rules are checked after the contact

US collection law limits when and how often a consumer may be contacted. The Fair Debt Collection Practices Act treats contact before 8 a.m. or after 9 p.m. at the consumer's location as presumptively inconvenient (15 U.S.C. §1692c(a)(1)). Regulation F presumes that more than seven calls about a debt within seven days is harassment (12 CFR 1006.14(b)(2)). A consumer can ask an agency to stop contacting them, or to stop using a particular channel. Some states add their own limits.

In much collection software these rules are checked in reports, after the call was placed or the message sent. A report can show that a rule was broken. It cannot stop it being broken.

### 1.2 Daily work lands on the financial record

A debt is a financial record: its principal, interest, fees, payments and legal status. In many systems the same row also carries the work done on it: which collector holds it, its place in a queue, how many times it was dialled, when to follow up.

Those two kinds of data change at very different rates. The financial record changes when money moves or the law intervenes. The work changes every day, and often for every account at once, when queues are rebuilt each morning. Keeping both on one row means the busiest writes in the system land on its most important table.

### 1.3 A consumer's debts are spread across agencies

On a platform that serves many agencies, the first rule is that no agency sees another's data. But one consumer can owe debts held by several of those agencies. Recover set out to let that consumer sign in once and see, and settle, every debt they owe on the platform, without any agency gaining sight of the others.

Those two requirements pull in opposite directions. One needs every query fenced to a single agency. The other needs one query that crosses agencies, for one person only.

## 1A. How the architecture got here

Recover did not begin as a platform. It began as a proof of concept: software to automate a collection agency of my own, a separate company in the financial domain, written as a single NestJS application. The agency was planned from February 2025, and development began in June 2025.

It took four shapes on the way to the code described in this paper:

1. **A monolith.** One NestJS application, one database.
2. **A distributed monolith.** The same code split into packages in a PNPM workspace and deployed as separate services, which still shared models and assumptions.
3. **Microservices, split by technical concern.** This shape came when the goal changed from one agency, my own, to many agencies on one platform. That also changed what kind of business Recover was: a software product sold to collection agencies, kept apart from the agency itself so that the software company would not be a collection business. Multi-tenancy forced the split, but the lines were drawn around technical layers, not around the business.
4. **Bounded contexts.** Services redrawn around the domain, in the sense used by domain-driven design: each context owns its data, and contexts learn about each other through events.

The last change came after the first five services were built (users, organizations, debts, transactions and debtors) and I began communications. Communications turned out to be several systems, not one:

- messages to consumers, each of which had to pass the contact rules before it was sent;
- onboarding for an agency, in which one administrator invites each member with their own roles and permissions;
- verification and password-reset mail;
- messages a collector schedules, and messages between staff inside an agency;
- a high-volume log of every message, kept unnormalized in MongoDB, beside the relational records in PostgreSQL.

Each needed its own sequence of events, and several needed an interface of their own: separate front ends for sign-in, for consumers, and in time for managers and for collectors, because collectors needed onboarding of their own.

At the same time, the data model showed where it would not hold up. The problem was not volume: a portfolio could hold around 10,000 debts and an agency many portfolios (planning figures, not measurements), which one PostgreSQL database handles well. The problem was shape. A debt changes little, but its history grows with every contact, payment and status change, and the daily work of collectors was being written onto the same rows as the financial record. Communications would also keep growing until rules and execution had to be split apart, which became workflows and automations.

Whether Recover was to grow or be scaled back, it needed to be restructured. I chose to restructure around the domain: data normalized within each context, contexts kept apart, and the events that pass between them used as the source of the audit log.

I also chose to give each context its own service and its own database. Bounded contexts do not require that; they can live as modules inside one application. Separate services were partly a deliberate exploration of event-driven design at full scale, and they were not the shortest path to a pilot. Section 3 describes the result. Section 6 says what that choice cost and what I would do differently.

## 2. Constraints

Five constraints shaped the decisions in section 3. They are listed here because each decision is easier to judge against the constraint it served.

1. **No agency may see another's data.** This was treated as an invariant, checked on every request, not as a feature of particular screens.
2. **A consumer's identity crosses agencies; a staff member's does not.** A collector or manager works for one agency at a time. A consumer may owe debts to several. The same person may be both.
3. **A contact rule must be checked when the contact is made.** A check that runs later, or only in the user interface, does not prevent anything.
4. **Audit records must outlive the people they describe.** Staff leave, accounts are closed and records are corrected. Collection records may need to be kept for years, and must still say who did what.
5. **One engineer.** Every contract between parts of the system had to be checked by a compiler or a test, not by memory.

The fifth constraint is the one the design served least well. Section 6 returns to it.

## 3. Five decisions

Each decision below is set out the same way: the context, what was decided, what was considered instead, and what followed from it, good and bad. Identifiers in brackets, such as (R-16), are rows of the status register.

### 3.1 A ledger kept apart from the daily work

**Context.** Section 1.2: the financial record and the work done on it change at different rates, and one row carrying both puts the busiest writes on the most important table.

**Decision.** The debt record holds financial and legal state only: amounts, payments, status, disputes, dates and the creditor. It has no column for a collector, a queue position or a dial count (R-16). Money movement, settlements and bankruptcy filings belong to a separate transactions context. The daily work lives in a collectors context, in its own database, with a work queue keyed by consumer rather than by debt (R-18). Rules about what to automate, and when, sit in a workflows context. The work of carrying them out, such as assigning accounts to collectors, sits in an automations context (R-20).

**Considered instead.** One debts table with the operational columns on it, partitioned or indexed for the morning rebuild. This is simpler, and for a single agency it would have been enough.

**What followed.** The ledger is never written by queue changes; reassigning every account touches only the collectors context. The cost is that any screen needing both, such as a collector's view of one consumer, has to gather data from several contexts. Recover does this with a request-and-reply orchestrator over its message bus (R-08, R-19), which is a real piece of machinery to build and to reason about. The split also left a gap: the ledger does not yet update its own balance and last-payment fields from payment events (R-17).

### 3.2 Three kinds of identity, and a read model for the consumer

**Context.** Section 1.3: agencies must be fenced off from each other, while one consumer needs one view across them.

**Decision.** Every token carries one of three contexts (R-26):

- a **platform** user, who operates Recover itself;
- an **organization** user, a staff member, whose token is scoped to exactly one agency;
- a **consumer**, whose token covers every agency that holds one of their debts.

A shared guard checks the agency named in each request against the token. A person who is both a staff member and a consumer switches context explicitly. They receive a single-use exchange token, held for five minutes in an HttpOnly cookie, and trade it for a token in the other context (R-27).

The consumer's cross-agency list is served from a Redis read model in the debts context. It keeps a sorted set of debt identifiers for each consumer and agency, and a summary of each debt. It is updated from events when a consumer's identity is linked to a user and when a debt is created (R-31, R-32).

**Considered instead.** Querying each agency's data on every request, through the services that own it. This keeps one source of truth, at the cost of a fan-out on every page load of the consumer portal.

**What followed.** The cross-agency view is a product decision, not a legal requirement, and it is the one place where the system deliberately reads across agencies. Keeping it in a projection, built only for the consumer and only from events, means no agency-facing query ever crosses that line. The read model is incomplete: updates and removals are written but not called, and reads fall back to PostgreSQL (R-32). No latency figure is claimed. ⟦TBD: either a measured result, with method, or "it was not benchmarked" (R-33).⟧ Refresh tokens are returned in the response body and are not rotated (R-28); section 6 returns to this.

### 3.3 Contact rules checked at the moment of sending

**Context.** Section 1.1: a rule checked afterwards does not prevent anything. Constraint 3: the check must run when the contact is made.

**Decision.** The communications context checks every outbound email and SMS against the contact rules on the server, immediately before it is sent. A blocked message is logged, and an event records the block (R-36). The same rules are offered as a separate check that a user interface can call in advance, so that a screen can warn a collector before they try (R-40).

The rules that run today are:

- **Calling hours:** 8:00 to 21:00 in the consumer's time zone (R-41).
- **Frequency:** no more than seven contacts in seven days, and a daily limit that defaults to three (R-42). This counts contacts on every channel, across all of a consumer's debts, which is stricter than Regulation F's presumption.
- **Stop requests:** a general do-not-contact flag, and opt-out by channel (R-43).
- **State limits:** Massachusetts, which allows two calls in seven days (R-44).

**Considered instead.** Checking in the collector's interface: disabling the call or send button when a rule would be broken. That is useful as a warning, but it is not a control. Anything that reaches the server by another path skips it.

**What followed.** For email and SMS, a message that breaks one of these rules is not sent, whatever path it came from. The limits are as important as the rule:

- **Voice is not checked.** The voice context does not call the rules, and its do-not-call check is a placeholder (R-38, R-39). Voice was one of the last two contexts started. Providing phone numbers to agencies carried its own compliance and cost requirements, so the design had each agency bring its own VoIP numbers; the work stopped before that was wired in.
- **Letters are not built** (R-37).
- **Bankruptcy does not stop contact.** Filings are modelled, but nothing acts on them (R-24, R-45).
- **An agency's stricter settings are stored but not applied** (R-46).
- **The time zone is the weakest input.** It comes from a preference on the consumer's record and defaults to UTC when that is empty (R-41). A missing time zone should block contact, not assume one. It is the first thing I would change.

### 3.4 An audit log built from events, that outlives its subjects

**Context.** Constraint 4: audit records must outlive the people they describe. Section 1A: by the time the contexts were redrawn, the events passing between them already described most of what happened in the system.

**Decision.** The audit context records the events that other contexts publish, so no context needs its own audit write path. Each record keeps:

- a **snapshot of the actor** (identifier, name, role) rather than a reference to a user row, so a record still says who acted after that person's account is gone (R-51);
- the **change** as a small before-and-after delta (R-52);
- a **SHA-256 link to the previous record about the same entity** (R-48).

The chain runs per entity (agency, entity type, entity identifier), not across the whole log. Each record's hash covers its own content and the previous link. Endpoints recompute a chain and report where it breaks (R-49). Records are written into monthly range partitions (R-54).

**Considered instead.** One global chain, which proves the order of everything but makes every write wait on the one before it. Or a trigger-based audit table in each context's database, which records rows rather than meaning.

**What followed.** Per-entity chains have no global write contention, and they match how an auditor asks: show me this account's history. Three limits follow from the design:

- **Coverage is exactly the set of events the audit context subscribes to.** Today that is 19 of 181 event types. Sign-in, communications (including blocked messages), voice, collectors and automation are not yet recorded (R-53).
- **The chain shows a partial edit, not a complete rewrite.** Nothing signs a chain head or anchors it outside the database, and no database rule forbids updates (R-50). Someone with write access to the audit database could rewrite an entity's history and recompute its chain.
- **Some deltas are not real deltas.** Several events carry only the new value (R-52).

Archival was designed and not built. The plan was to move partitions older than 90 days to Parquet files in Cloud Storage, read them through BigQuery, and keep them for seven years. The code records what such an archive would contain, but nothing is uploaded (R-55, R-56). This part could not be finished in a staging project alone. It needed Cloud Storage and BigQuery resources provisioned automatically for each agency, it depended on real Pub/Sub event delivery, and an immutable archive had to be tested end to end in separate QA and staging environments before any agency's records went into it. A nightly summary by a language model was also designed; the code in its place counts failed and errored actions (R-57). The partitions themselves run from January to April 2026, the life of the staging environment; creating them ahead of time was part of the unfinished archival work (K-02).

### 3.5 Shared creditor records, with a person deciding

**Context.** Agencies import debts in spreadsheets, and the same creditor arrives under many names: a bank's trading name, its legal name, a misspelling. Each agency kept its own list, so the same creditor was cleaned up again and again.

**Decision.** A platform-wide list of creditors sits beside each agency's own creditor records, and a conflict queue sits between them (R-58). On import, each creditor name is compared with the platform list:

- an exact match on the employer identification number (EIN) scores 100;
- otherwise Vertex AI is asked to score the match (R-59).

Scores of 40 and above, in three bands (95 and above, 70 to 94, 40 to 69), create a conflict for a person to resolve. Below 40, the name is treated as new to that agency (R-60). Nothing is merged automatically, at any score. When the model is switched off, not configured or fails, a Levenshtein string distance is used instead, so an import never depends on the model being available (R-61).

**Considered instead.** Automatic merging above a high score. This saves work, but it lets a model change financial records without a person seeing it.

**What followed.** The model only proposes, and a person decides. The bands decide how a conflict is presented, not whether a person sees it. The screen for bulk-approving high-confidence matches was designed, but runs on sample data (R-62).

## 4. How it was built

Recover is a single repository managed as a PNPM workspace. It holds:

- **12 back-end services** in NestJS and TypeScript, one per context.
- **6 front ends** in React and Vite, one per audience: sign-in, consumers, managers, collectors, platform operations and a public site.
- **Shared packages** for event contracts, authentication guards, request signing, the orchestrator, message publishing and subscribing, shared types and error handling.

**Data.** Ten of the twelve services own a PostgreSQL database, and none reads another's (R-02). The analytics and automations services hold no data of their own. They work by asking other contexts. Communications also keeps its message log in MongoDB (R-11). Redis holds the consumer read model, the collectors' assignment registry and the shared state behind Socket.IO, which pushes live updates to the front ends (R-10).

**Contracts.** Each event has a TypeScript type in a shared package, and each subscriber validates incoming messages against a class-validator schema of its own (R-04). Each service but one generates an OpenAPI description. Five of the six front ends call the services through clients generated from those descriptions with Orval, so a change to an endpoint becomes a compile error in the front end that uses it (R-03). This answered constraint 5 better than anything else in the design.

**Messaging.** Events travel over Google Cloud Pub/Sub (R-05). The orchestrator sends a request over Pub/Sub with a correlation identifier and waits up to 30 seconds for the reply. The service that answers gathers its data from other contexts over internal HTTP calls signed with HMAC-SHA256 (R-08, R-09). Messages carry no ordering keys and there are no dead-letter topics (R-06). Only the audit context discards duplicate events (R-07). Routes fall into four classes: public, tenant and consumer, platform operations, and internal. Only the first three were reachable through the load balancer. The move to this scheme was the last work done on Recover and was not finished: some callers, including three front ends, still called internal routes without signing, so those routes were left open to keep them working (K-01).

**Integrations.** Card payments use the Stripe SDK, with idempotency keys and verified webhooks (R-25). Voice uses Twilio for browser calling and click-to-call; it was early (R-38, R-39). Email goes through SendGrid. Creditor matching uses Vertex AI, with a deterministic fallback (R-59, R-61).

**Testing.** Continuous integration builds and type-checks the whole workspace, runs lint, runs the unit tests of six services, and then starts the full stack in Docker (PostgreSQL, Redis, MongoDB, a Pub/Sub emulator and every service) to run 29 journey tests through the public APIs (R-12). These cover sign-in, permissions, agency onboarding, isolation between agencies, event propagation and the consumer's lifecycle. There are about 46 unit test files, concentrated in identity, organizations, debts and debtors. Four services have none, and the front ends have no automated tests (R-13, R-14).

**Deployment.** Services ran on Google Cloud Run in a staging project, with Cloud SQL, Memorystore and Secret Manager, and the front ends were served from Cloud Storage (R-15). There is no production configuration.

## 5. What was built

The status register, [`STATUS.md`](STATUS.md), lists 66 claims about Recover, each with its status and the files that show it. It was checked against the source code at commit `796a595`, not against the design documents in the repository, which in places describe more than was built.

The register uses five statuses:

- **Implemented:** the code does what the row says.
- **Partial:** some of it is real, and the row says what is missing.
- **Designed only:** described in the design documents, with no working code.
- **Not built:** neither.
- **Not measured:** a quantity no one has measured.

| Area | Implemented | Partial | Designed only | Not built | Not measured |
|---|---|---|---|---|---|
| Structure and infrastructure | 7 | 6 | – | 2 | – |
| Ledger, operations and automation | 5 | 4 | – | 1 | – |
| Identity and the consumer view | 3 | 3 | 2 | 1 | 1 |
| Contact rules | 2 | 5 | 1 | 4 | – |
| Audit log | 3 | 3 | 3 | 1 | – |
| Creditor records | 4 | – | 1 | – | – |
| Management interface | 2 | 2 | – | – | – |
| **Total** | **26** | **23** | **7** | **9** | **1** |

The pattern follows the order of the work. Identity, the ledger, consumers, payments, email and SMS dispatch, and creditor matching were built first and are the most complete. Voice and audit were the last two contexts started, and most of what is designed but not built is there.

A register like this was not part of how Recover was built. The design documents were written ahead of the code and never marked to show what had caught up. Section 6 returns to that.

## 6. What I would change

Each item below names the decision it revisits.

**1. Find a pilot before building out.** The build ran ahead of anyone using it. Voice, audit archival and model-written summaries were begun before a single agency had worked a queue on the core. A pilot with one agency, on an earlier and smaller shape of the system, would have shown which contexts mattered and in what order. *(Sections 1A and 7.)*

**2. Bounded contexts are not microservices.** The move to bounded contexts was right. Giving each one its own service and database at the same time was a separate choice, and it made every later boundary change expensive, because each boundary was also a network hop and a schema. I would keep the contexts as modules inside one application, with the boundaries enforced by the build, and split out only the parts that proved they needed to run apart: probably communications and audit. *(Section 3.1, constraint 5.)*

**3. Size a context by what it does, not by its name.** Communications looked like a utility. It turned out to be the largest context in the system, as section 1A describes. Before drawing a boundary, I would list every kind of message, who sends it and who receives it.

**4. Design storage around how each kind of data grows.** A debt changes little, and its history grows without end. That difference drove the ledger split and the audit design, but it was found late. It should be one of the first questions asked of any entity. *(Sections 3.1 and 3.4.)*

**5. Treat a missing input as a reason to stop.** The calling-hours rule assumes UTC when a consumer's time zone is unknown. A contact rule should refuse to pass when it cannot evaluate its inputs, and the time zone should come from the consumer's address and phone number, not only a preference. *(Section 3.3.)*

**6. Put the token design where it belongs.** Refresh tokens should live in an HttpOnly cookie, rotate on every use and be revocable, and tokens should never pass through a URL. (K-04) *(Section 3.2.)*

**7. Sign the audit chain.** A per-entity hash chain shows a partial edit. Signing each chain head, or periodically publishing a digest of all of them somewhere the database cannot change, would also show a complete rewrite. *(Section 3.4.)*

**8. Measure before stating a number.** The design documents quote latencies that were never measured. A number belongs in a paper only with the method that produced it. *(Section 3.2.)*

**9. Keep a status register beside the design.** Recover's design documents were written ahead of the code and never marked to show what had caught up, so they now read as if more was built than was. That is the gap the register in section 5 closes after the fact. In the work that followed Recover, every claim is published with its status and how to check it. That habit started here.

**10. Size the system to what one person can hold.** By the end, Recover was larger than I could keep in my head, and larger than coding assistants could keep in theirs. A change such as the route refactor in section 4 touched every service, five of the six front ends (sign-in, consumers, managers, collectors and platform operations) and their generated clients. On work of that size the assistants drifted unless I paired with them closely on every task, and the refactor was still unfinished when I stopped (K-01, K-03). Bounded contexts let a reader understand one part at a time; they do not make a change that crosses all of them any smaller. A system meant to be built by one person, with or without assistants, has to stay small enough that a change across it is still a small change. *(Constraint 5.)*

## 7. Why it stopped

I founded Verichron Inc. in January 2026 to take Recover to market. By then voice and audit were being built, and the cost of running Recover as a business, rather than building it, had become clear.

Running it meant:

- keeping a live environment running that could be shown to agencies;
- before any agency's data went in, separate QA, staging and production environments, because records that must not change had to be proven in each;
- cloud resources provisioned automatically for each agency, which the audit archive depended on (section 3.4).

Selling it meant:

- going to the industry's conferences to meet agencies, one connection at a time, because agencies buy from people they know;
- staying present in that market for a long time, while the product kept changing to fit what prospective customers needed.

Recover was close to ready for a pilot. A pilot needed money and connections it did not have. The system was too large to hand to employees before a pilot had shown it worked. It had also grown past what I could hold in my head, or keep coding assistants aligned with, without pairing on every task (section 6, item 10). And I did not want to give my working life to that one product.

So Recover stopped there, before launch, and I shut its environments down in May 2026. I returned to contract work, and in July 2026 began the prototype that became Verichron, a product that one person can build, sell and support.

What Recover left behind was a way of working: state each claim with its evidence, and state what was not built as plainly as what was.

## References

**Law and regulation** (cited as design inputs only; see "About this paper"):

1. Fair Debt Collection Practices Act, 15 U.S.C. §1692 et seq., in particular §1692c (communication in connection with debt collection).
2. Consumer Financial Protection Bureau, Regulation F, 12 CFR Part 1006, in particular §1006.14 (harassing, oppressive or abusive conduct; call frequency).
3. Massachusetts debt collection regulations, 940 CMR 7.00, in particular 7.04 (contact with debtors).

**Design**

4. Evans, E. *Domain-Driven Design: Tackling Complexity in the Heart of Software.* Addison-Wesley, 2003.

**Repository** (at commit `796a595`)

5. [`STATUS.md`](STATUS.md): the status register for this paper.
6. [`docs/`](../): the original design documents. They describe intended designs, some of which were not built; the register says which.

## Declaration of AI assistance

Claude, an AI model made by Anthropic, assisted in drafting and editing this paper and in checking its claims against Recover's source code. Every statement was reviewed and approved by Robert Torres, who is responsible for its content. The status of each claim is recorded in [`STATUS.md`](STATUS.md) as checked against commit `796a595`.
