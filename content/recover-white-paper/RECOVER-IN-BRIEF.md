# Recover

*A multi-tenant debt recovery platform I built alone in 2025 and 2026, and what it taught me*

Robert Torres · 30 November 2026

---

## Where it started

In 2022 and 2023 I saw how hard it was for consumers to deal with debt collectors. There was no way to look up the history of a debt; nearly everything took a phone call. Payments were poorly documented. Debts passed between agencies of uneven quality, and people were pursued for debts that were not theirs, or told that debts they had paid were still owed.

I set out to run a small, highly automated collection agency of my own. The software available came in two kinds: enterprise systems priced for the largest creditors and agencies, and tools at $100 to $200 a month that did very little. Building my own looked cheaper. As it improved, I came to believe that what the enterprise systems charged for (automation, configurable workflows, AI-assisted tools, compliance controls) could be built and run for far less. Recover became a product for other agencies, priced well below the enterprise vendors and above the low-end tools, with the engineering as its advantage.

## What I built

From June 2025 to March 2026, working alone, I built Recover as twelve TypeScript services, each owning its own data and learning about the others through events, with six web front ends. It ran in a staging environment on Google Cloud Run, with continuous integration and an end-to-end test suite that ran the whole system in Docker.

It served five kinds of user:

- **Platform staff** onboarded agencies and ran the system.
- **Agency managers** had a calm control panel that showed only what needed their attention: analytics across the whole operation, portfolio import, teams and roles, compliance settings and audit requests.
- **Collectors** could work in two ways: a workbench for preparing a call from one consumer's full history, or *flow state*, where calls follow one another and the relevant details appear as each one starts.
- **Consumers** would see every debt they owed across agencies in one place, request validation of a debt, and settle it. The screens were built; connecting them was planned for after the pilot.
- **Prospective customers** had a public site.

## Five ideas worth keeping

**Agencies isolated; consumers not.** A staff member's token is fenced to one agency and checked on every request. A consumer's view across agencies comes from a separate read model built only from events, so no agency-facing query ever crosses that line.

**The server enforces; the screen only warns.** Contact rules (permitted hours in the consumer's time zone, frequency limits, opt-outs) are checked on the server at the moment an email or text is sent. A disabled button is a courtesy, not a control.

**The ledger kept apart from the daily work.** A debt's financial record changes when money moves; a collector's queue changes all day. Keeping them in separate services meant that reassigning every account each morning never touched the financial record.

**A model proposes; a person decides.** Imports matched creditor names with an AI model, but nothing was merged automatically. Every likely match went to a person.

**History that shows tampering.** Each audit record is linked by a SHA-256 hash to the previous record about the same debt or other item, so editing part of its history breaks the chain.

## Why it stopped

I founded Verichron Inc. in January 2026 to launch Recover. The plan was a pilot with three small agencies, and I estimated that about $600 to $700 a month would run it, so one agency's fees would cover the system.

Running it properly cost more than that: separate QA, staging and production environments, resources for each agency, and, as it turned out, features that could not be switched off when idle. Selling it was slower and dearer than I had planned. Agencies buy from people they know, which means conferences and time, and the enterprise customers the strategy aimed at expect a SOC 2 audit. The market was moving too: AI-driven collections, with voice agents placing calls, already existed, with established companies there first and the rules still unsettled.

The system was too large to hand to employees before a pilot had proved it, and I did not want to give my working life to one product. Development ended in March 2026, and I shut the environments down in May.

## What I learned

**Scalability does not matter without a way to earn from the start.** My strategy rested on a first customer, and a regulated, slow-moving market made that customer harder to win than I expected.

**Check what a feature needs to run, not only what it does.** The economics depended on idle services costing nothing. Workflows and automations broke that: a reminder scheduled for next Tuesday only goes out if something is awake on Tuesday. Close to half the system had to run around the clock. I did not need those features for a pilot; I built them because I wanted the system to be complete, and leaned in when I should have pulled back.

**Bounded contexts are not microservices.** Drawing the system around the domain was right. Giving every part its own service and database at the same time made each later change to a boundary a change to the network and the schema as well. Modules inside one application would have let the boundaries settle first.

**Size the system to what one person can hold.** By the end, a change such as the route refactor touched every service and five front ends. Coding assistants drifted on work that size unless I paired with them on every task.

**Keep a status register beside the design.** My design documents got ahead of the code and were never marked to show what had caught up. I now publish every claim with its status and how to check it.

## Where it led

In July 2026 I began Verichron, a forensic tool that runs on the user's own computer: no cloud infrastructure to pay for before a customer does, and every claim published with its evidence.

Recover's code is public at [github.com/lucidityflows/verichron-recover](https://github.com/lucidityflows/verichron-recover). The [full technical paper](https://lucidityflows.github.io/recover-white-paper.pdf) covers the design decisions in depth, the status of every claim checked against the code, and the known defects.
