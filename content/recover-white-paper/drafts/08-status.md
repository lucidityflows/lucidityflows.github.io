## 8. What was built

The status register, [`STATUS.md`](STATUS.md), lists 76 claims about Recover, each with its status and the files that show it. It was checked against the source code at commit `796a595`, not against the design documents in the repository, which in places describe more than was built.

The register uses five statuses:

- **Implemented:** the code does what the row says.
- **Partial:** some of it is real, and the row says what is missing.
- **Designed only:** described in the design documents, with no working code.
- **Not built:** neither.
- **Not measured:** a quantity no one has measured.

| Area | Implemented | Partial | Designed only | Not built | Not measured |
|---|---|---|---|---|---|
| Structure and infrastructure | 9 | 6 | – | 2 | – |
| Ledger, operations and automation | 5 | 4 | – | 1 | – |
| Identity and the consumer view | 3 | 3 | 2 | 1 | 1 |
| Contact rules | 2 | 5 | 1 | 4 | – |
| Audit log | 3 | 3 | 3 | 1 | – |
| Creditor records | 4 | – | 1 | – | – |
| Management interface | 2 | 2 | – | – | – |
| Front ends | 2 | 4 | 2 | – | – |
| **Total** | **30** | **27** | **9** | **9** | **1** |

The pattern follows the order of the work. Identity, the ledger, consumers, payments, email and SMS dispatch, creditor matching and the staff front ends were built first and are the most complete. The consumer portal's screens were built ahead of their connection to the services. Voice and audit were the last two contexts started, and most of what is designed but not built is there.

A register like this was not part of how Recover was built. The design documents were written ahead of the code and never marked to show what had caught up. Section 9 returns to that.

---

*Notes for review (delete before publishing):*
- *The register also lists five known defects (K-01 to K-05) with their causes. They are described, not fixed: the paper describes the code at a fixed commit.*
