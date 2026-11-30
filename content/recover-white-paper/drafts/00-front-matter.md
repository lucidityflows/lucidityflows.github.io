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

---

*Notes for review (delete before publishing):*
- *I dropped the old text's citations of FCRA §604 and GDPR Article 15 as the basis for the cross-agency consumer view. §604 governs permissible purposes for consumer reports, and GDPR did not apply to a US-only product. The consumer view is a product decision; the paper now says so in §3.2. If you had a specific legal reading behind those citations, tell me and I'll put it back with that reading.*
- *SOC 2 CC6.1 is also gone. No SOC 2 audit was done, and citing a control invites the question.*
- *"Every claim has a row" mirrors the Verichron Claims and Evidence convention. STATUS.md will be the cleaned-up version of the review status table.*
