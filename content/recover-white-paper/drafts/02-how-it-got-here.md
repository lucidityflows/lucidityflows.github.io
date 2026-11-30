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

---

*Notes for review (delete before publishing):*
- *About 380 words. This is the tone sample: short sentences, no adjectives doing the work of evidence, each number labeled.*
- *"Consumer" is used throughout; the code says "debtor". "About this paper" will say so once.*
- *SSO is left out on purpose: it was planned in the event design but was not built (R-30).*
- *Check: is "one administrator invites each member" accurate for how onboarding worked in the code you remember? The status table confirms team management with roles (R-63).*
