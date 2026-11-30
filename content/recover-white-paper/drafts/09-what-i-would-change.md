## 9. What I would change

Each item below names the decision it revisits.

**1. Position the architecture, but do not pay for it before the market does.** Many of Recover's choices were made for the system it would become, because routes, identity and data boundaries are cheap to change before tenants depend on them and expensive afterwards. That reasoning was sound, but it has a price: the future system had to be built, run and tested before any agency had used the present one. Voice, the audit archive and the model-written brief were begun before a single agency had worked a queue. A pilot with one agency, on a smaller shape of the system, would have shown which of those investments mattered. *(Sections 2 and 10.)*

**2. Bounded contexts are not microservices.** The move to bounded contexts was right. Giving each one its own service and database at the same time was a separate choice, and it made every later boundary change expensive, because each boundary was also a network hop and a schema. When the collectors' work queues moved out of the organizations context in December 2025, the move meant a new service, a new database, new clients and new events, not a new module. I would keep the contexts as modules inside one application, with the boundaries enforced by the build, and split out only the parts that proved they needed to run apart: probably communications and audit. *(Section 4.1, constraint 5.)*

**3. Size a context by what it does, not by its name.** Communications looked like a utility. It turned out to be the largest context in the system, as section 2 describes. Before drawing a boundary, I would list every kind of message, who sends it and who receives it.

**4. Design storage around how each kind of data grows.** A debt changes little, and its history grows without end. That difference drove the ledger split and the audit design, but it was found late. It should be one of the first questions asked of any entity. *(Sections 4.1 and 4.4.)*

**5. Treat a missing input as a reason to stop.** The calling-hours rule assumes UTC when a consumer's time zone is unknown. A contact rule should refuse to pass when it cannot evaluate its inputs, and the time zone should come from the consumer's address and phone number, not only a preference. *(Section 4.3.)*

**6. Finish the basics before the features.** Three things I would have finished before starting voice or archival: refresh tokens in an HttpOnly cookie that rotate on use and can be revoked, with no tokens in URLs (K-04); a signed or externally anchored head for each audit chain, so that a complete rewrite would show as well as a partial edit; and a measurement behind every number in the design documents, which quote latencies that were never measured. *(Sections 4.2 and 4.4.)*

**7. Keep a status register beside the design.** Recover's design documents were written ahead of the code and never marked to show what had caught up, so they now read as if more was built than was. That is the gap the register in section 8 closes after the fact. In the work that followed Recover, every claim is published with its status and how to check it. That habit started here.

**8. Size the system to what one person can hold.** By the end, Recover was larger than I could keep in my head, and larger than coding assistants could keep in theirs. A change such as the route refactor in section 6 touched every service, five of the six front ends (sign-in, consumers, managers, collectors and platform operations) and their generated clients. On work of that size the assistants drifted unless I paired with them closely on every task, and the refactor was still unfinished when I stopped (K-01, K-03). Bounded contexts let a reader understand one part at a time; they do not make a change that crosses all of them any smaller. A system meant to be built by one person, with or without assistants, has to stay small enough that a change across it is still a small change. *(Constraint 5.)*

---

*Notes for review (delete before publishing):*
- *About 520 words. I left out the old retrospective's Redis-package and PNPM build-ordering items. They are true, but minor next to these. Add them back if you think they matter to a reader.*
- *Item 9 ties Recover to the Verichron Claims and Evidence method without naming the product. Name it if you like.*
