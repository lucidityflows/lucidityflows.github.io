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

---

*Notes for review (delete before publishing):*
- *About 520 words. I left out the old retrospective's Redis-package and PNPM build-ordering items. They are true, but minor next to these. Add them back if you think they matter to a reader.*
- *Item 9 ties Recover to the Verichron Claims and Evidence method without naming the product. Name it if you like.*
