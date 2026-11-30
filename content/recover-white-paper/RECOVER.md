# Recover

*What I set out to fix, what I built, and what I learned when I stopped*

Robert Torres · 30 November 2026

---

Between June 2025 and March 2026 I built Recover, a platform for debt collection agencies and for the consumers who owe them money. I never launched it. This is an account of why I started, what I built, why I stopped, and what I would do differently. A [technical paper](https://lucidityflows.github.io/recover-technical-paper.pdf) accompanies it, with every design decision in detail and the status of every claim checked against the code. This is the story behind them.

## Why I started

In 2022 and 2023 I paid attention to what it was like to deal with a debt collector, and it surprised me how little had changed. You could not sign in and see the history of a debt: what was owed, to whom, and what had already been paid. Nearly everything took a phone call. Payments were poorly documented. Debts passed between companies of very different quality and rigor, and people were pursued for debts that were not theirs, or told that debts they had paid were still owed.

For the person on the other end of that call, this is not an inconvenience. It is stress, and sometimes real harm. It seemed to me a real problem, and one that software could do a great deal about.

My first idea was modest. I would run a small collection agency of my own, automate most of the work, and build it so that the people it contacted could always see exactly where they stood.

## The bet

When I looked for software to run that agency on, I found two kinds. At one end were enterprise systems, built for the largest creditors and agencies and priced for them. At the other were tools at $100 to $200 a month that did very little. Building my own looked cheaper than paying for software that did not do what I wanted.

As it improved, the more closely I looked at what the enterprise systems offered (automation, configurable workflows, AI-assisted tools, and compliance controls built toward standards such as SOC 2), the more convinced I became that all of it could be built and run for far less than it cost. Most agencies outside the largest tier were priced out of it entirely.

So Recover became a product for other agencies. The plan was a wedge: enterprise capability at a fraction of enterprise prices, while still charging more than the low-end tools. The advantage would be the engineering itself. That shaped everything that followed. Whenever a design question came up, I chose rigor and the ability to scale, because the product's whole argument was that a small agency could have what only large ones had.

That was the business reason. There was a personal one as well. I wanted to explore domain-driven design, and I wanted to prove that I could build a technically sound enterprise system on my own. The two reasons pointed the same way, which made it easy not to notice when they stopped doing so.

## How it took shape

The first version was a single NestJS application with a single database. Over about seven months it took four shapes. It became a distributed monolith, split into packages that were deployed separately but still shared their assumptions. When the goal changed from one agency to many, it became a set of microservices, but split by technical layer rather than by the business. Finally it became a set of bounded contexts: services drawn around the parts of the business, each owning its own data and learning about the others through events.

The turning point came when I started on communications. I had expected a utility. It turned out to be several systems at once: messages to consumers that had to pass the contact rules before being sent, onboarding for each agency's staff with their own roles and permissions, verification and password-reset mail, messages that collectors schedule, and a log of every message. At the same time, the data showed where the design would not hold. A debt changes little, but its history grows with every contact and payment, and the daily work of collectors was being written onto the same records as the money. I chose to restructure around the domain.

The plan was staged. The consumer's view had started the project, but agencies would be the paying customers, so the pilot came first: three small agencies, their managers and their collectors. The consumer portal would follow. I planned the economics the same way. By my estimate, about $600 to $700 a month would run the system for the first three or so agencies, so a single agency would cover its cost. Scaled up on Kubernetes, about $3,000 to $4,000 a month might serve around a hundred. Kubernetes was deliberately not the starting point; running it before there was any revenue would have been over-engineering. Staging ran on Google Cloud Run instead, and a demonstration setup that let every service sleep when idle cost about $100 a month. Each part of the system had its own logical database on one shared PostgreSQL server, with separate servers planned for after the pilot.

## What I built

Working alone, I built twelve backend services in TypeScript and six web front ends in React. Staging went up on 13 January 2026, with continuous integration and deployment following within the week. A suite of end-to-end tests ran the entire system in Docker, and I return to them below, because they are the part of the work I am proudest of.

Recover served five kinds of user, and each had a front end built around their own work.

**Platform staff** onboarded new agencies, managed roles and permissions, and kept a shared list of creditors that every agency could match against.

**Agency managers** had what I thought of as *quiet power*: a calm control panel rather than a noisy feed of notifications, showing only what needed their attention. It brought together analytics across the whole operation, portfolio imports, teams and roles, the agency's compliance settings, and requests for audit records.

**Collectors** turned out to need far more than I had imagined. I had pictured people placing their own calls and sending their own emails. What they needed were two ways of working. A workbench gathers one consumer's full history, notes and payment options in one place, for the collector who prepares before a call. *Flow state* is for the collector who works call after call: calls follow one another, and the relevant details appear as each one begins.

**Consumers** were the part closest to why I started. Each agency owns its record of a debt, but the consumer owns that debt too, and owns their own information. The portal was built on that double ownership. It was designed to show a person every debt they owed across agencies in one place. Because no agency could see what the person kept in the portal, the person chose what each agency received. An agency that treated them fairly and worked with them might get their new address and phone number as soon as they changed. One that called outside permitted hours, or kept pursuing a debt the person had said was not theirs without validating it, need get nothing new at all. From there the person could request validation of a debt and follow it as it was answered, dispute it, negotiate a settlement or a payment plan, or leave it alone. It was their information and their decision, and I wanted them to own it. The portal was also designed to be calm, because a screen of balances in red helps no one. The screens were built; connecting them to the services was planned for after the pilot, because agencies had to come first.

**Prospective customers** had a public site.

## Decisions I would make again

**Tests that prove promises, not functions.** This is the lesson from Recover that I am proudest of. A unit test can show that a function returns the right value. It cannot show that an agency's data stays its own. So I began with a written list of the rules the system had to keep: what I knew an agency would need from it, what compliance required, and what I was promising. Each end-to-end test is named for the rule it proves and runs against the whole system in Docker, through the same APIs the front ends use. Most run twice, once on freshly created data and once on data that already exists. Together they show that one agency cannot read another's data, even with a forged request; that a consumer with accounts at several agencies signs in once and reaches only their own records; that roles and permissions hold; that tampered or missing credentials are refused; and that injection attempts fail. I knew nothing could prove the system was good except agencies using it. What I could do was build evidence, rule by rule, that an investor or a pilot agency could read and use to decide whether to take a chance on me. When I published the code in November 2026, I brought the tests up to date with the final routes, and they pass: 156 of 160 cases. The other four are a consumer test skipped while the consumer portal waited, and three dunning cases that were written but never enabled.

**Agencies kept apart; consumers allowed across.** These two requirements pull in opposite directions. No agency may ever see another's data, yet one consumer may owe debts to several agencies, deserves to see them together, and decides what each agency learns about them. Every staff member's access is fenced to a single agency and checked on every request. A consumer's view across agencies comes from a separate read model, built only from events, so no agency-facing query ever crosses the line. That read model was incomplete when I stopped, but the boundary it protects held.

**Rules enforced at the moment of sending.** Where contact rules are checked in reports, they are checked after the call has been made. A report can show that a rule was broken; it cannot stop it. In Recover, every collection email and text message is checked on the server immediately before it is sent: permitted hours in the consumer's time zone, limits on how often a person can be contacted, and their requests to stop. A warning in the collector's interface helps, but only the server can actually prevent a mistake. Voice calls were not yet checked when I stopped, and the consumer's time zone fell back to a default when it was unknown. That default is the first thing I would change, because a rule that cannot evaluate its inputs should refuse, not guess.

**The money kept apart from the daily work.** A debt's financial record changes when money moves; a collector's queue changes all day. Keeping them in separate services meant that reassigning every account each morning never touched the financial record. The boundary was right. The work of reconciling payment outcomes back into the ledger was not finished.

**A model that proposes and a person who decides.** Agencies import debts in spreadsheets, and the same creditor arrives under many names. An AI model scores each likely match, but nothing is ever merged automatically; every likely match goes to a person. I wanted a model to save people time, not to change financial records where no one could see.

**A history that shows when it has been changed.** Every audit record is linked by a cryptographic hash to the previous record about the same debt or account, so editing part of that history breaks the chain. I was careful about what that does and does not prove: it shows a partial edit, not a complete rewrite by someone with full access to the database. The archive that would have kept those records for years was still being built when I stopped.

## Why I stopped

I founded Verichron Inc. in January 2026 to take Recover to market. Soon, the cost of running it as a business, rather than building it, became clear.

Running it properly cost more than my plan had allowed. Records that must never change had to be proven in separate testing, staging and production environments before any agency's data went in. The audit archive needed cloud resources set up for each agency. And some features, as I explain below, could not be switched off when idle.

Selling it was slower and more expensive than I expected. Collection agencies buy from people they know, which means conferences, relationships and a long, steady presence in the market while the product keeps changing to fit what customers need. The larger agencies my strategy aimed at would also expect a SOC 2 audit, which costs far more than I had planned for.

The market was moving as well. The automated agency I had first imagined already existed, in a form I had not pictured: collections driven by AI, with voice agents placing the calls, and with established companies there first. The rules for AI in collections had not yet been settled. That left the engineering and the price as Recover's real advantages, and both depended on winning a first customer.

Before a pilot could begin, voice calls, bankruptcy handling and payment reconciliation still had to be finished, and each agency's own Twilio and Stripe accounts connected, so that their money would go straight to them and never through me. A pilot also needed money and connections I did not have. The system had grown too large to hand to employees before a pilot had proved it, and too large for me to hold in my head on my own. And I did not want to give my working life to that one product.

Development ended in March 2026, and I shut the environments down in May. It meant setting aside months of work I was proud of, and I did not make the decision lightly. I still think it was the right one.

## What I would do differently

**Earn before you scale.** This is the lesson I would most like to have learned sooner. Scalability does not matter without a way to bring in revenue from the start. My strategy rested on a first customer, and a regulated, slow-moving market made that customer harder to win than I expected. A pilot with one agency, on a much smaller version of the system, would have told me which parts mattered.

**Build for the business, not to prove a point.** Part of why I built Recover the way I did was to prove I could. That is not a good reason to start a business. Every architectural choice should rest on what the business needs at that stage, not on what satisfies the engineer or the architect. Bounded contexts were the right model for Recover in the end, but building all of them, to an enterprise standard, before a single customer had asked for any was the architect's choice, not the business's.

**Check what a feature needs to run, not only what it does.** My economics depended on idle services costing nothing. Workflows and automations broke that. A reminder scheduled for next Tuesday only goes out if something is awake on Tuesday, so the services behind them, and the services they depend on, had to run around the clock. Close to half the system could no longer sleep. I did not need those features for a pilot. I built them because I wanted to learn, and because I wanted to build something I could be proud of on my own. I took a feature from the enterprise playbook without asking what it would cost to keep running, and leaned into it when I should have pulled back.

**Bounded contexts are not microservices.** Organizing the system around the business was right. Giving every part its own service and database at the same time was a separate choice, and it made every later change to a boundary a change to the network and the data as well. Modules inside one application would have let the boundaries settle before I paid to separate them.

**Learn the domain before building deep into it.** I learned the collections business while building for it. Despite my research, I underestimated what a SOC 2 audit costs, how slowly agencies take up a new supplier, and how much of the real work happens on the collector's side. Communications and collector operations both turned out far larger than they first looked.

**Size the system to what one person can hold.** By the end, a single change such as moving the API routes to a cleaner scheme touched every service and five of the six front ends. On work of that size, the coding assistants I worked with drifted unless I paired with them closely on every task, and that change was still unfinished when I stopped.

**Keep a record of what is actually built.** My design documents described more than the code ever did, and nothing marked what had caught up. Writing the technical paper meant checking every claim against the code, one by one. I now keep that record from the start.

## What it left me with

In July 2026 I began Verichron, a forensic tool that runs entirely on the user's own computer. It needs no cloud infrastructure to pay for before a customer does, and it publishes every claim it makes with the evidence for it. Both of those come directly from Recover.

Recover itself is stopped, not erased. Its code is public at [github.com/lucidityflows/verichron-recover](https://github.com/lucidityflows/verichron-recover), its tests pass, and the [technical paper](https://lucidityflows.github.io/recover-technical-paper.pdf) records every decision, every claim and every known defect. I am proud of it, and of what it taught me.
