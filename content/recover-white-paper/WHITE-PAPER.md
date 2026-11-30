# Recover: Design of a Multi-Tenant Debt Recovery Platform

*An earlier Verichron Inc. project, built and not taken to market*

Robert Torres · Architecture retrospective · Version 1.0 · 30 November 2026

Describes [`lucidityflows/verichron-recover`](https://github.com/lucidityflows/verichron-recover) at commit [`796a595`](https://github.com/lucidityflows/verichron-recover/commit/796a5954522b0c9ac19bdc728ba1ca38fb300325). The repository was published as that single commit on 28 November 2026; its code reflects development through 9 March 2026.

---

## Abstract

Recover is a multi-tenant platform for agencies that collect consumer debt, with a self-service portal for the consumers themselves. It began with a consumer's frustration: in 2022 and 2023, few agencies let a person see the history of their own debt without a phone call. It was built around three problems: contact rules checked only after the contact has been made, operational work written onto the financial record, and a consumer's debts spread across agencies that must not see each other's data. Its answer was a set of bounded contexts, each owning its own data and learning about the others through events. Contact rules are checked on the server at the moment a message is sent, and selected events are kept in a per-entity, hash-linked audit log. Six front ends sit on top: a shared sign-in, and one for each of five audiences.

Recover was built in stages toward a pilot with agency staff: managers and collectors. The parts shown working in a seeded staging environment are identity and isolation across agencies with different roles and permissions, events between contexts, analytics assembled across services, and 29 end-to-end journey tests that run the whole stack. Voice and payments were designed to run on each agency's own accounts, and the audit archive, which wrote to local files, had yet to move to Cloud Storage; all three were unfinished. The consumer portal was planned for after the pilot. Recover never served a customer. This paper explains five design decisions and the front ends built on them, points to the code most worth reading, records what was built, what was deferred and what was unfinished, and says what I would do differently.

## About this paper

This paper is for engineers and reviewers who want to understand how a system was reasoned about before they read its code. It describes Recover as it stands in its public repository, at the commit named above, and states each part's limit beside it. It is also a record. Recover was large, and much of its reasoning was never written down; this paper sets it down, so that it no longer depends on anyone's memory, including mine.

It is not a product description, and it is not a compliance opinion. Regulations are cited as inputs to the design. Nothing here says that Recover, or any part of it, satisfies a regulation. That would be a finding for a regulator or a court, and Recover was never examined by either.

Recover began as software for a collection agency of my own, planned from February 2025; the software moved from design to development in June 2025. After its design turned to serving many agencies, I founded Verichron Inc. in January 2026 to bring it to market as a software product, and then decided not to (section 10). Verichron Inc.'s product today is Verichron, a forensic tool begun in July 2026. The repository keeps the `verichron-` prefix; this paper calls the system Recover. The paper says "consumer" for the person who owes a debt. The code says "debtor" (`api-debtors`, `DEBTOR_USER`), which is the industry's term.

**About the repository.** The public repository is a cleaned copy of a private organization repository. Details specific to the deployment were removed before publication: project identifiers, domains, credentials and access settings. Statuses in the register describe the final private code, as of 9 March 2026; where the public copy differs, the register row says so. When the repository was published, it was brought up to date so its continuous integration passes; the register's last section lists those changes. The deployment itself is recorded in the private history: staging went up on GCP on 13 January 2026, continuous deployment to Cloud Run followed from 20 January, and the load balancer and routing work continued into March.

Section 8 summarizes what was built. Every claim in this paper has a row in the status register that accompanies it, [`STATUS.md`](STATUS.md), with the files that show it. A claim with no row there is not made.

**What Recover is, and what it is not:**

- **Multi-tenant, with one deliberate exception.** Agencies cannot see each other's data. A consumer can see their own debts across every agency that holds one.
- **Prevents, rather than reports, for collection email and SMS.** Those are checked on the server at the moment they are sent. Account email, such as password resets, is not. Voice calls were not yet checked, letters were not built, and nothing covers contact made outside the platform.
- **A record, not a verdict.** The audit log shows whether part of an entity's history was changed. Whether that history is evidence of anything is for someone else to decide.
- **Built toward a pilot, not a launch.** The pilot was for three small agencies. Recover ran in a staging environment on Google Cloud Run with seeded data until May 2026, when its environments were shut down. It never served a customer.

## 1. The problem

### 1.0 Where it started

Recover started with something I saw as a consumer, not as an engineer. In 2022 and 2023, dealing with a collection agency was hard. There was no button to press to see the history of a debt; nearly everything took a phone call. Payments were poorly documented. Debts passed between companies of very different quality and rigor, and people were pursued for debts that were not theirs, or told that debts they had paid were still owed. That seemed to me a real problem for consumers, and a fixable one.

My first plan was to run a collection agency of my own and automate most of it. Looking for software to run it on, I found two kinds of product. At one end were enterprise systems built for the largest creditors and agencies. At the other were tools at around $100 to $200 a month that did very little. Building my own looked cheaper than paying for software that did not do what I wanted. As it improved, I came to believe that much of what the enterprise systems charged for (automation, workflows, AI-assisted features, and compliance controls built toward standards such as SOC 2) could be built and run for far less. That belief is what turned Recover into a product for other agencies.

The strategy was a wedge: offer those capabilities for far less than the enterprise vendors would consider charging, and for more than agencies were paying for the low-end tools. The moat would be the engineering. That is why, whenever a design question came up, I chose rigor and scalability, and it explains many of the decisions in section 4.

From there, three technical problems shaped the design. Each became sharper once the platform had to serve many agencies at once.

### 1.1 Contact rules are checked after the contact

US collection law limits when and how often a consumer may be contacted. The Fair Debt Collection Practices Act treats contact before 8 a.m. or after 9 p.m. at the consumer's location as presumptively inconvenient (15 U.S.C. §1692c(a)(1)). Under Regulation F, calling about a debt more than seven times within seven days, or within seven days of a telephone conversation about it, creates a rebuttable presumption that the collector has broken the ban on repeated or continuous calls (12 CFR 1006.14(b)(2)). A consumer can ask an agency to stop contacting them, or to stop using a particular channel. Some states add their own limits.

Where these rules are checked in reports, they are checked after the call was placed or the message sent. A report can show that a rule was broken. It cannot stop it being broken.

### 1.2 Daily work lands on the financial record

A debt is a financial record: its principal, interest, fees, payments and legal status. In many systems the same row also carries the work done on it: which collector holds it, its place in a queue, how many times it was dialed, when to follow up.

Those two kinds of data change at very different rates. The financial record changes when money moves or the law intervenes. The work changes every day, and often for every account at once, when queues are rebuilt each morning. Keeping both on one row means the busiest writes in the system land on its most important table.

### 1.3 A consumer's debts are spread across agencies

On a platform that serves many agencies, the first rule is that no agency sees another's data. But one consumer can owe debts held by several of those agencies. Recover set out to let that consumer sign in once and see, and settle, every debt they owe on the platform, without any agency gaining sight of the others.

Those two requirements pull in opposite directions. One needs every query fenced to a single agency. The other needs one query that crosses agencies, for one person only.

## 2. How the architecture got here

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

**From build to deployment.** The last months show the move from building to running. In December 2025 the analytics built across services came alive, the collectors' work queues moved out of the organizations context into a context of their own, and the agency front end swapped its sample data for the live services. In the first week of January the event system was rebuilt for type safety and logging, the single agency front end was split into one for managers and one for collectors, platform operations were separated from tenant operations, and the consumer portal was set up for later integration. Staging went up on GCP on 13 January 2026, and continuous integration and deployment to Cloud Run followed within a week, with the command-line tools in section 6. Onboarding email and the audit context came at the end of January. Development ended in March with the route refactor and the audit work described in sections 6 and 4.4.

The plan was staged. The consumer's view started the project, but agencies would be the paying customers, so a pilot with agency staff came first: three small agencies, their managers and collectors, on the core contexts, with voice and payments running on each agency's own Twilio and Stripe accounts so that Recover would never hold an agency's money or numbers. The consumer portal and the audit archive were to follow.

The economics were planned the same way. By my estimate, about $600 to $700 a month would run the system for the first three or so agencies, so one agency's fees would cover it and each one after that would be profit. Scaled up on Kubernetes, about $3,000 to $4,000 a month could serve on the order of a hundred agencies. These were planning figures; Recover never ran long enough with customers to test them.

Kubernetes was the plan for that scale, and deliberately not the starting point: running it before there was revenue would have been over-architecture and too expensive. Staging ran on Cloud Run instead, and a demonstration configuration that scaled every service to zero when idle cost about $100 a month or less. That figure assumed services could sleep when idle; section 9 explains why workflows and automations could not. In the same spirit, each context's database was a separate logical database on one shared PostgreSQL instance, which I judged an acceptable separation for a pilot; separate instances were planned for after one.

Many choices in this paper were made before launch on purpose: routes, identity and data boundaries are cheap to change before tenants depend on them and expensive afterwards.

I also chose to give each context its own service and its own database. Bounded contexts do not require that; they can live as modules inside one application. Separate services were partly a deliberate exploration of event-driven design at full scale, and they were not the shortest path to a pilot. Section 4 describes the result. Section 9 says what that choice cost and what I would do differently.

## 3. Constraints

Five constraints shaped the decisions in section 4. They are listed here because each decision is easier to judge against the constraint it served.

1. **No agency may see another's data.** This was treated as an invariant, checked on every request, not as a feature of particular screens.
2. **A consumer's identity crosses agencies; a staff member's does not.** A collector or manager works for one agency at a time. A consumer may owe debts to several. The same person may be both.
3. **A contact rule must be checked when the contact is made.** A check that runs later, or only in the user interface, does not prevent anything.
4. **Audit records must outlive the people they describe.** Staff leave, accounts are closed and records are corrected. Collection records may need to be kept for years, and must still say who did what.
5. **One engineer.** Every contract between parts of the system had to be checked by a compiler or a test, not by memory.

The fifth constraint is the one the design served least well. Section 9 returns to it.

## 4. Five decisions

Each decision below is set out the same way: the context, what was decided, what was considered instead, and what followed from it, good and bad. Identifiers in brackets, such as (R-16), are rows of the status register.

### 4.1 A ledger kept apart from the daily work

**Context.** Section 1.2: the financial record and the work done on it change at different rates, and one row carrying both puts the busiest writes on the most important table.

**Decision.** The debt record holds financial and legal state only: amounts, payments, status, disputes, dates and the creditor. It has no column for a collector, a queue position or a dial count (R-16). Money movement, settlements and bankruptcy filings belong to a separate transactions context. The daily work lives in a collectors context, in its own database, with a work queue keyed by consumer rather than by debt (R-18). Rules about what to automate, and when, sit in a workflows context. The work of carrying them out, such as assigning accounts to collectors, sits in an automations context (R-20).

**Considered instead.** One debts table with the operational columns on it, partitioned or indexed for the morning rebuild. This is simpler, and for a single agency it would have been enough.

**What followed.** The ledger is never written by queue changes; reassigning every account touches only the collectors context. The cost is that any screen needing both, such as a collector's view of one consumer, has to gather data from several contexts. Recover does this with a request-and-reply orchestrator over its message bus (R-08, R-19), which is a real piece of machinery to build and to reason about. The split also left the reconciliation between the two unfinished. Payment outcomes do not yet update the ledger's balance and last-payment fields (R-17), and a payment plan counts a payment as made when the charge is queued, not when Stripe confirms it (R-25). The boundary is right; the financial workflow across it was not finished.

### 4.2 Three kinds of identity, and a read model for the consumer

**Context.** Section 1.3: agencies must be fenced off from each other, while one consumer needs one view across them.

**Decision.** Every token carries one of three contexts (R-26):

- a **platform** user, who operates Recover itself;
- an **organization** user, a staff member, whose token is scoped to exactly one agency;
- a **consumer**, whose token covers every agency that holds one of their debts.

A shared guard checks the agency named in each request against the token. A person who is both a staff member and a consumer switches context explicitly. They receive a single-use exchange token, held for five minutes in an HttpOnly cookie, and trade it for a token in the other context (R-27). Refresh tokens are returned in the response body and are not rotated (R-28); section 9 returns to this.

The consumer's cross-agency list is served from a Redis read model in the debts context. It keeps a sorted set of debt identifiers for each consumer and agency, and a summary of each debt. It is updated from events when a consumer's identity is linked to a user and when a debt is created (R-31, R-32).

```mermaid
flowchart LR
  subgraph Tokens["Token contexts (api-users)"]
    P["Platform user<br/>operates Recover"]
    O["Organization user<br/>one agency"]
    C["Consumer<br/>every agency holding<br/>one of their debts"]
  end
  G{{"Organization-context guard<br/>every request, every service"}}
  P -->|"ops routes, with audit context"| G
  O --> G
  C --> G
  G -->|"agency A only"| A[("Agency A's data<br/>in each context")]
  G -->|"agency B only"| B[("Agency B's data<br/>in each context")]
  G -->|"own debts only"| R[("Consumer read model<br/>Redis, debts context")]
  E["Events: identity linked,<br/>debt created"] --> R
```
*Figure 1. Three kinds of identity. Staff tokens are fenced to one agency; the consumer's view across agencies is served from a projection built only from events.*

**Considered instead.** Querying each agency's data on every request, through the services that own it. This keeps one source of truth, at the cost of a fan-out on every page load of the consumer portal.

**What followed.** The cross-agency view is a product decision, not a legal requirement, and it is the one place where the system deliberately reads across agencies. Keeping it in a projection, built only for the consumer and only from events, means no agency-facing query ever crosses that line. The read model is incomplete: updates and removals are written but not called, and reads fall back to PostgreSQL (R-32). No latency figure is claimed: the read model was not benchmarked (R-33).

### 4.3 Contact rules checked at the moment of sending

**Context.** Section 1.1: a rule checked afterwards does not prevent anything. Constraint 3: the check must run when the contact is made.

**Decision.** The communications context checks every outbound collection email and SMS against the contact rules on the server, immediately before it is sent. Account email to staff and consumers, such as account creation and password resets, is sent without it. A blocked message is logged, and an event records the block (R-36). The same rules are offered as a separate check that a user interface can call in advance, so that a screen can warn a collector before they try (R-40).

The rules that run today are:

- **Permitted contact window:** 8:00 to 21:00 in the consumer's time zone, on every channel (R-41).
- **Frequency:** no more than seven contacts in seven days, and a daily limit that defaults to three (R-42). This counts contacts on every channel, across all of a consumer's debts, which is stricter than Regulation F's presumption.
- **Stop requests:** a general do-not-contact flag, and opt-out by channel (R-43).
- **State limits:** Massachusetts only: no more than two calls in seven days (R-44). The regulation it follows, 940 CMR 7.04(1)(f), also counts text and recorded messages, sets a separate 30-day limit for numbers other than personal ones, and applies to each debt. Recover modeled only calls to a personal number, counted across all of a consumer's debts.

**Considered instead.** Checking in the collector's interface: disabling the call or send button when a rule would be broken. That is useful as a warning, but it is not a control. Anything that reaches the server by another path skips it.

**What followed.** For email and SMS, a message that breaks one of these rules is not sent, whatever path it came from. The limits are as important as the rule:

- **Voice is not checked yet.** Voice was in the pilot's scope. Providing phone numbers carried compliance and cost requirements of its own, so each agency was to bring its own Twilio account and numbers; the voice context stores that configuration per agency (R-79). No agency had connected one, and the voice context did not yet call the rules; its do-not-call check is a placeholder (R-38, R-39).
- **Letters were planned, not built** (R-37).
- **Bankruptcy does not stop contact yet.** It was in the pilot's scope. Filings are modeled and an event is published, but nothing acts on it (R-24, R-45).
- **An agency's stricter settings are stored but not applied** (R-46).
- **The time zone is the weakest input.** It comes from a preference on the consumer's record and defaults to UTC when that is empty (R-41). A missing time zone should block contact, not assume one. It is the first thing I would change.

### 4.4 An audit log built from events, that outlives its subjects

**Context.** Constraint 4: audit records must outlive the people they describe. Section 2: by the time the contexts were redrawn, the events passing between them already described most of what happened in the system.

**Decision.** The audit context records the events that other contexts publish, so no context needs its own audit write path. The highest-priority event types were wired first. Each record keeps:

- a **snapshot of the actor** (identifier, name, role) rather than a reference to a user row, so a record still says who acted after that person's account is gone (R-51);
- the **change** as a small before-and-after delta (R-52);
- a **SHA-256 link to the previous record about the same entity** (R-48).

The chain runs per entity (agency, entity type, entity identifier), not across the whole log. Each record's hash covers its own content and the previous link. Endpoints recompute a chain and report where it breaks (R-49). Records are written into monthly range partitions, created six months ahead by a maintenance step (R-54). A manager can request an audit package for a period and a set of filters; a worker in the audit context builds it from a job table in PostgreSQL, claiming jobs with `FOR UPDATE SKIP LOCKED`, retrying stalled ones and recording a checksum for each package (R-80).

**Considered instead.** One global chain, which proves the order of everything but makes every write wait on the one before it. Or a trigger-based audit table in each context's database, which records rows rather than meaning.

**What followed.** Per-entity chains have no global write contention, and they match how an auditor asks: show me this account's history. Three limits follow from the design:

- **Coverage is exactly the set of events the audit context subscribes to.** At the snapshot, that is the 19 highest-priority of 181 event types. Sign-in, communications (including blocked messages), voice, collectors and automation were to follow (R-53).
- **The chain shows a partial edit, not a complete rewrite.** Nothing signs a chain head or anchors it outside the database, and no database rule forbids updates (R-50). Someone with write access to the audit database could rewrite an entity's history and recompute its chain.
- **Some deltas are not real deltas.** Several events carry only the new value (R-52).

Three guarantees are worth keeping apart. **Integrity:** a record's content matches its hash. **Continuity:** each record links to the one before it. The verification endpoints check both. **Completeness and order** are a different matter. Events carry no ordering keys (R-06), so the chain follows the order in which the audit context accepted records, which can differ from the order in which things happened; and an event that never arrives leaves no gap to find. The chain shows that the history it holds has not been partly edited. It does not show that it is the whole history, in true order.

Archival was in progress when development stopped. The plan was to move partitions older than 90 days to Parquet files in Cloud Storage, read them through BigQuery, and keep them for seven years. What was built is that lifecycle against local files: each month older than 90 days is exported to a file with a SHA-256 checksum, recorded in an archive table, and read back when a query reaches past the live database (R-55). Moving it to Cloud Storage and Parquet, with seven-year retention, was not done (R-56), and could not be finished in a staging project alone. It needed Cloud Storage and BigQuery resources provisioned automatically for each agency, it depended on real Pub/Sub event delivery, and an immutable archive had to be tested end to end in separate QA and staging environments before any agency's records went into it. A nightly summary by a language model was also designed; the code in its place counts failed and errored actions (R-57).

### 4.5 Shared creditor records, with a person deciding

**Context.** Agencies import debts in spreadsheets, and the same creditor arrives under many names: a bank's trading name, its legal name, a misspelling. Each agency kept its own list, so the same creditor was cleaned up again and again.

**Decision.** A platform-wide list of creditors sits beside each agency's own creditor records, and a conflict queue sits between them (R-58). On import, each creditor name is compared with the platform list:

- an exact match on the employer identification number (EIN) scores 100;
- otherwise Vertex AI is asked for a match score (R-59).

Scores of 40 and above, in three bands (95 and above, 70 to 94, 40 to 69), create a conflict for a person to resolve. Below 40, the name is treated as new to that agency (R-60). The bands are review thresholds chosen for the workflow, not calibrated probabilities that a match is correct. Nothing is merged automatically, at any score. When the model is switched off, not configured or fails, a Levenshtein string distance is used instead, so an import never depends on the model being available (R-61).

**Considered instead.** Automatic merging above a high score. This saves work, but it lets a model change financial records without a person seeing it.

**What followed.** The model only proposes, and a person decides. The score decides how a conflict is presented, not whether a person sees it. The screen for bulk-approving high-scoring matches was designed, but runs on sample data (R-62).

## 5. Five audiences, six front ends

Recover served five kinds of people, and each had a front end built around their own work, with its own sign-in context and its own generated client. A shared sign-in front end issued the token and sent each person to the right one. The design idea behind all five was the same as behind the back end: each audience sees only what is theirs, presented for the work they do.

### 5.1 Platform operations (`ui-ops`)

For the people who run Recover itself. It onboards agencies and their first administrator, manages roles and permissions, curates the platform-wide creditor list, reviews outbound communications in a sandbox, shows the health of the system, and searches and exports the audit log (R-67, R-81). Platform staff act across agencies, so their actions carry an audit context of their own.

### 5.2 Agency managers (`ui-managers`)

For an agency's administrators, managers and team leads. It was designed around what I called *quiet power*: a calm control panel rather than a feed of notifications, showing only where action is needed. Its sections:

- **Pulse:** the agency's analytics, assembled across services by the analytics context (R-76).
- **Inventory:** portfolio import, and the creditor conflicts that the matcher in section 4.5 sends to a person.
- **Rules:** the agency's contact settings (R-65).
- **Roster:** teams, members, roles and permissions (R-63).
- **Strategy** and **Auditing:** collection strategies, and requests for audit packages, which the audit context builds in the background (R-80, R-81).

Most of it is connected to the services; some panels still run on sample data (R-68). The design also included a morning brief: a summary of the previous day's audit records, raising compliance concerns while they could still be fixed rather than found in an audit. The brief depended on the audit archive, and was designed but not built (R-69).

### 5.3 Collectors (`ui-collectors`)

Collectors work in two different ways, so the collector front end has two ways of working:

- **The workbench** is for the collector who prepares. It gathers one consumer's debts, history, notes and payment options into a single view, with a negotiation panel beside it, so that a call can be planned before it is made (R-70).
- **Flow state** is for the collector who works call after call. Calls follow one another, the most relevant details appear as each call begins, and a short countdown leads into the next, so a collector paid on commission can move straight on (R-71). It relies on the voice context, which was in the pilot's scope but awaited each agency's own Twilio account (section 4.3).

Both share a queue, disposition logging and the start of a performance layer: a daily progress ring, a streak counter and server-side goals, the first pieces of a design meant to make the work measurable and rewarding (R-72).

### 5.4 Consumers (`ui-consumers`)

The consumer portal was planned for after the pilot, which was for agency staff. It was designed to turn the platform's multi-tenancy around for the consumer's benefit. Agencies are kept apart from each other; the consumer is the one person who may see across them. The design lets a consumer see every debt they owe on the platform in one place, manage their own contact preferences with each agency, request validation of a debt (15 U.S.C. §1692g) and follow it as it is answered, aiming at minutes rather than the weeks a letter takes, and negotiate a settlement or a payment plan.

Its tone was chosen as carefully as its features. Debt is stressful, so the portal was designed to be calm and non-alarming: a dashboard that opens with where the consumer stands and what comes next, not with balances in red.

The screens were built so the design could be settled early: the dashboard, a journey map, a vault for validation documents and a negotiation wizard. Connecting them to the services, beyond sign-in, was left until the agency-facing work had been proven (R-73). The validation time is a design goal and was never measured (R-74).

### 5.5 Public site (`ui-marketing`)

A product site for prospective agencies.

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

**Testing.** The main test strategy was end to end. Continuous integration builds and type-checks the whole workspace, runs lint and the unit tests of six services, then starts the full stack in Docker (PostgreSQL, Redis, MongoDB, a Pub/Sub emulator and every service) and runs 29 journey-test files through the public APIs (R-12). They cover sign-in and token refresh, rejected and missing tokens, roles and permissions, agency onboarding, isolation of each agency's data, injection attempts, context switching, a consumer signing in across agencies, and event propagation. The journey tests were written before the March route refactor and were not migrated with it; they were moved to the new routes when the repository was published. On that update, CI runs 160 journey cases: 156 pass, 1 is skipped (the full consumer lifecycle, which waited on the deferred consumer portal), and 3 are marked to-do (the dunning sequence's stop-work cases, written but not enabled). Unit tests are thinner: about 46 files, concentrated in identity, organizations, debts and debtors. Four services have none, and the front ends have no automated tests (R-13, R-14).

**Developer tools.** Two command-line tools made the stack workable for one person. `e2e/cli.ts` sets up, migrates, seeds and tests the full stack. `scripts/vops.js` drives deployment, databases, seeding, secrets, and scaling every service to zero when it was not in use (R-75).

**Deployment.** Services ran on Google Cloud Run in a staging project, with Cloud SQL, Memorystore and Secret Manager, and the front ends were served from Cloud Storage (R-15). Staging went up on 13 January 2026, and continuous deployment followed from 20 January. A command in the operations tool scaled every service to zero between demonstrations. There is no production configuration.

**Security notes at the snapshot.** Three findings in the code would have needed work before an agency's real data went in. Internal routes rely on GCP's controls alone: the application's own signature check exists but is bypassed on most of them, so there is one layer of defense where there could be two (K-01). That GCP configuration lived outside the repository, so this paper cannot verify it. Refresh tokens are not rotated or revocable, and the sign-in front end hands tokens to the others in the URL (K-04). And the key that encrypts Social Security numbers falls back to a development key when it is not configured (K-05).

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

## 8. What was built

The status register, [`STATUS.md`](STATUS.md), lists 81 claims about Recover, each with its status and the files that show it. It was checked against the final source code of 9 March 2026, not against the design documents in the repository, which in places describe more than was built.

The register uses five statuses:

- **Implemented:** the code does what the row says.
- **Partial:** some of it is real, and the row says what is missing.
- **Designed only:** described in the design documents, with no working code.
- **Not built:** neither.
- **Not measured:** a quantity no one has measured.

A status says whether the behavior exists in the code. It does not say whether that part was ready for production, secure or validated with a customer.

What is not implemented is not all of one kind. Some of it was **deferred**: planned for after the pilot, like the consumer portal and letters. Some was **in progress** when development stopped: voice, bankruptcy handling, payment reconciliation and the audit archive, all in the pilot's scope or under way. Some is **defect**: errors in what was built, such as the time zone defaulting to UTC. A few limits are **by design**. The register gives each unfinished row one of these as its context. The context is my account of the plan; unlike the status, it cannot be checked against the code, and where it does not say, the register marks it **not stated**.

| Area | Implemented | Partial | Designed only | Not built | Not measured |
|---|---|---|---|---|---|
| Structure and infrastructure | 9 | 7 | – | 2 | – |
| Ledger, operations and automation | 5 | 4 | – | 1 | – |
| Identity and the consumer view | 3 | 3 | 2 | 1 | 1 |
| Contact rules | 2 | 5 | 1 | 4 | – |
| Audit log | 5 | 3 | 2 | 1 | – |
| Creditor records | 4 | – | 1 | – | – |
| Management interface | 2 | 2 | – | – | – |
| Front ends | 5 | 4 | 2 | – | – |
| **Total** | **35** | **28** | **8** | **9** | **1** |

The pattern follows the order of the work. Identity, the ledger, consumers, payments, email and SMS dispatch, creditor matching and the staff front ends were built first and are the most complete. The consumer portal's screens were built ahead of their connection to the services. Voice and audit were the last two contexts started, and most of what is designed but not built is there.

A register like this was not part of how Recover was built. The design documents were written ahead of the code and never marked to show what had caught up. Section 9 returns to that.

## 9. What I would change

Each item below names the decision it revisits.

**1. Position the architecture, but do not pay for it before the market does.** The biggest lesson of Recover is that scalability does not matter without a way to earn from the start. My strategy rested on a first customer, and a regulated, slow-moving market made that customer harder to win than I expected. Many of Recover's choices were made for the system it would become, because routes, identity and data boundaries are cheap to change before tenants depend on them and expensive afterwards. That reasoning was sound, but it has a price: the future system had to be built, run and tested before any agency had used the present one. Voice, the audit archive and the model-written brief were begun before a single agency had worked a queue. A pilot with one agency, on a smaller shape of the system, would have shown which of those investments mattered. I was also learning the domain while building for it. Despite the research I had done, I underestimated what a SOC 2 audit costs, and how slowly collection agencies take up a new supplier. *(Sections 2 and 10.)*

**2. Bounded contexts are not microservices.** The move to bounded contexts was right. Giving each one its own service and database at the same time was a separate choice, and it made every later boundary change expensive, because each boundary was also a network hop and a schema. When the collectors' work queues moved out of the organizations context in December 2025, the move meant a new service, a new database, new clients and new events, not a new module. I would keep the contexts as modules inside one application, with the boundaries enforced by the build, and split out only the parts that proved they needed to run apart: probably communications and audit. *(Section 4.1, constraint 5.)*

**3. Check what a feature needs to run, not only what it does.** The economics in section 2 rested on Cloud Run scaling idle services to zero. Workflows and automations broke that. A dunning step scheduled for next Tuesday runs only if something is awake on Tuesday: the workflows service holds its scheduled steps as delayed jobs in a BullMQ queue, and a worker that has scaled to zero runs nothing on time. Those services, and the identity and organization services they depend on, had to stay on around the clock, so close to half the system could no longer scale to zero, which was the main saving I had planned on. I did not have to build workflows and automations for the pilot. I built them because I was pursuing the architecture, the enterprise features and the rigor, partly to learn and partly to build something I could be proud of on my own. I took a feature from the enterprise playbook without checking what it would cost to keep running, and leaned into it when I should have pulled back. *(Sections 2 and 4.1.)*

**4. Size a context by what it does, not by its name.** Communications looked like a utility. It turned out to be the largest context in the system, as section 2 describes. Collector operations were the same: the part I had considered least, because I pictured collectors placing their own calls and sending their own emails, turned out to need two ways of working, queues, assignment and performance tracking. Before drawing a boundary, I would list every kind of work, who does it and who it serves.

**5. Design storage around how each kind of data grows.** A debt changes little, and its history grows without end. That difference drove the ledger split and the audit design, but it was found late. It should be one of the first questions asked of any entity. *(Sections 4.1 and 4.4.)*

**6. Treat a missing input as a reason to stop.** The calling-hours rule assumes UTC when a consumer's time zone is unknown. A contact rule should refuse to pass when it cannot evaluate its inputs, and the time zone should come from the consumer's address and phone number, not only a preference. *(Section 4.3.)*

**7. Finish the basics before the features.** Three things I would have finished before starting voice or archival: refresh tokens in an HttpOnly cookie that rotate on use and can be revoked, with no tokens in URLs (K-04); a signed or externally anchored head for each audit chain, so that a complete rewrite would show as well as a partial edit; and a measurement behind every number in the design documents, which quote latencies that were never measured. *(Sections 4.2 and 4.4.)*

**8. Keep a status register beside the design.** Recover's design documents were written ahead of the code and never marked to show what had caught up, so they now read as if more was built than was. That is the gap the register in section 8 closes after the fact. In the work that followed Recover, every claim is published with its status and how to check it. That habit started here.

**9. Size the system to what one person can hold.** By the end, Recover was larger than I could keep in my head, and larger than coding assistants could keep in theirs. A change such as the route refactor in section 6 touched every service, five of the six front ends (sign-in, consumers, managers, collectors and platform operations) and their generated clients. On work of that size the assistants drifted unless I paired with them closely on every task, and the refactor was still unfinished when I stopped (K-01, K-03). Bounded contexts let a reader understand one part at a time; they do not make a change that crosses all of them any smaller. A system meant to be built by one person, with or without assistants, has to stay small enough that a change across it is still a small change. *(Constraint 5.)*

## 10. Why it stopped

I founded Verichron Inc. in January 2026 to take Recover to market. By then voice and audit were being built, and the cost of running Recover as a business, rather than building it, had become clear. The plan in section 2 assumed one shared system whose cost the first agency would cover. Running it properly raised that floor before any agency had paid.

Running it meant:

- keeping a live environment running that could be shown to agencies;
- before any agency's data went in, separate QA, staging and production environments, because records that must not change had to be proven in each, and proving the audit archive meant running real deployments that were expensive to keep up;
- cloud resources provisioned automatically for each agency, which the audit archive depended on (section 4.4).

Selling it meant:

- going to the industry's conferences to meet agencies, one connection at a time, because agencies buy from people they know;
- staying present in that market for a long time, while the product kept changing to fit what prospective customers needed;
- for the enterprise agencies the strategy aimed at, a SOC 2 audit, which costs far more than I had planned for.

The market was also moving. The automated agency I had first imagined turned out to exist already, in a form I had not pictured: collections driven by AI, with voice agents placing the calls, and with established companies there first. The rules for AI in collections had not yet been settled. That left the engineering, and the price, as Recover's real advantage, and both depended on winning a first customer.

Recover was being built toward a pilot with agency staff. Before one could start, voice, bankruptcy handling and payment reconciliation had to be finished, and an agency's own Twilio and Stripe accounts connected. A pilot also needed money and connections Recover did not have. The system was too large to hand to employees before a pilot had shown it worked. It had also grown past what I could hold in my head, or keep coding assistants aligned with, without pairing on every task (section 9, item 9). And I did not want to give my working life to that one product.

So Recover stopped there, before launch. Development ended in March 2026, and I shut its environments down in May. I returned to contract work, and in July 2026 began the prototype that became Verichron, a product that one person can build, sell and support, and that needs no cloud infrastructure to sell. Cloud infrastructure looks easy when an employer pays for it; for a founder working alone, it was a bigger barrier than I had expected.

What Recover left behind was a way of working: state each claim with its evidence, and state what was not built as plainly as what was.

## References

**Law and regulation** (cited as design inputs only; see "About this paper"):

1. Fair Debt Collection Practices Act, 15 U.S.C. §1692 et seq., in particular [§1692c](https://www.govinfo.gov/content/pkg/USCODE-2023-title15/html/USCODE-2023-title15-chap41-subchapV-sec1692c.htm) (communication in connection with debt collection) and [§1692g](https://www.govinfo.gov/content/pkg/USCODE-2023-title15/html/USCODE-2023-title15-chap41-subchapV-sec1692g.htm) (validation of debts).
2. Consumer Financial Protection Bureau, Regulation F, 12 CFR Part 1006, in particular [§1006.14](https://www.ecfr.gov/current/title-12/chapter-X/part-1006/subpart-B/section-1006.14) (harassing, oppressive or abusive conduct; call frequency).
3. Massachusetts Attorney General, [940 CMR 7.00, Debt Collection Regulations](https://www.mass.gov/doc/940-cmr-7-debt-collection-regulations/download), in particular 7.04(1)(f) (frequency of telephone communications).

**Design**

4. Evans, E. *Domain-Driven Design: Tackling Complexity in the Heart of Software.* Addison-Wesley, 2003.

**Repository** (at commit `796a595`)

5. [`STATUS.md`](STATUS.md): the status register for this paper.
6. [`docs/`](../): the original design documents. They describe intended designs, some of which were not built; the register says which.

## Declaration of AI assistance

Claude, an AI model made by Anthropic, assisted in drafting and editing this paper and in checking its claims against Recover's source code. This was not an independent technical audit. Every statement was reviewed and approved by Robert Torres, who is responsible for its content. The status of each claim is recorded in [`STATUS.md`](STATUS.md) as checked against commit `796a595`.
