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

---

*Notes for review (delete before publishing):*
- *The register also lists five known defects (K-01 to K-05) with their causes. They are described, not fixed: the paper describes the code at a fixed commit.*
