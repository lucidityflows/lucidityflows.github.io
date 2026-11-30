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

---

*Notes for review (delete before publishing):*
- *About 1,650 words, slightly over target. 3.3 and 3.4 are the longest because they carry the most limits. I'd rather cut elsewhere than cut limits.*
- *3.3 now argues "server is the control, UI is a warning" instead of claiming the UI locks anything. That is both true and the better engineering point.*
- *3.5 is better than the old text: "nothing auto-merges" is more trustworthy than "one-click Green Strip".*
- *To check: the time-of-day rule lets a per-consumer preference change the 8–21 window, with nothing stopping a value outside it. Under FDCPA a consumer can name other convenient times, so this may be intended. Tell me, and I'll add a sentence either way.*
