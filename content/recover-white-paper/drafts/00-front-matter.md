# Recover: Design of a Multi-Tenant Debt Recovery Platform

*An earlier Verichron Inc. project, built and not taken to market*

Robert Torres · Architecture retrospective · Draft 0.1 · ⟦TBD: date⟧
Describes [`lucidityflows/verichron-recover`](https://github.com/lucidityflows/verichron-recover) at commit `796a595`

---

## Abstract

Recover is a multi-tenant platform for agencies that collect consumer debt, with a self-service portal for the consumers themselves. It was built around three problems: contact rules that are usually checked after the contact has been made, operational work that is written onto the financial record, and a consumer's debts that are spread across agencies which must not see each other's data. Its answer was a set of bounded contexts, each owning its own data and learning about the others through events, with contact rules checked at the moment of dispatch and the same events kept as a hash-chained audit log. Five front ends served five audiences: platform staff, agency managers, collectors, consumers and prospective customers. The core contexts reached a state close to a pilot. What worked best was the foundation: identity across agencies with different roles and permissions, events between contexts, analytics assembled across services, and end-to-end tests that run the whole stack. Voice and audit, the last two contexts started, were early, and Recover never served a customer. This paper explains five design decisions and the front ends built on them, points to the parts of the code most worth reading, lists what was built and what was not, and says what I would do differently.

## About this paper

This paper is for engineers and reviewers who want to understand how a system was reasoned about before they read its code. It describes Recover as it stands in its public repository, at the commit named above, and states each part's limit beside it.

It is not a product description, and it is not a compliance opinion. Regulations are cited as inputs to the design. Nothing here says that Recover, or any part of it, satisfies a regulation. That would be a finding for a regulator or a court, and Recover was never examined by either.

Recover began as software for a collection agency of my own, planned from February 2025; the software moved from design to development in June 2025. After its design turned to serving many agencies, I founded Verichron Inc. in January 2026 to bring it to market as a software product, and then decided not to (section 10). Verichron Inc.'s product today is Verichron, a forensic tool begun in July 2026. The repository keeps the `verichron-` prefix; this paper calls the system Recover. The paper says "consumer" for the person who owes a debt. The code says "debtor" (`api-debtors`, `DEBTOR_USER`), which is the industry's term.

Section 8 summarizes what was built. Every claim in this paper has a row in the status register that accompanies it, [`STATUS.md`](STATUS.md), with the files that show it. A claim with no row there is not made.

**What Recover is, and what it is not:**

- **Multi-tenant, with one deliberate exception.** Agencies cannot see each other's data. A consumer can see their own debts across every agency that holds one.
- **Prevents, rather than reports, for email and SMS.** Those are checked on the server at the moment they are sent. Voice calls and letters are not yet checked, and nothing covers contact made outside the platform.
- **A record, not a verdict.** The audit log shows whether part of an entity's history was changed. Whether that history is evidence of anything is for someone else to decide.
- **Close to a pilot, not to a launch.** It ran in a staging environment on Google Cloud Run with seeded data until May 2026, when its environments were shut down. It never served a customer.

---

*Notes for review (delete before publishing):*
- *I dropped the old text's citations of FCRA §604 and GDPR Article 15 as the basis for the cross-agency consumer view. §604 governs permissible purposes for consumer reports, and GDPR did not apply to a US-only product. The consumer view is a product decision; the paper now says so in §3.2. If you had a specific legal reading behind those citations, tell me and I'll put it back with that reading.*
- *SOC 2 CC6.1 is also gone. No SOC 2 audit was done, and citing a control invites the question.*
- *"Every claim has a row" mirrors the Verichron Claims and Evidence convention. STATUS.md will be the cleaned-up version of the review status table.*
