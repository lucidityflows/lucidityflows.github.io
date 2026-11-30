## About the repository

The public repository is a cleaned copy of a private organization repository. Details specific to the deployment were removed before publication: project identifiers, domains, credentials and access settings. Statuses in the register describe the final private code, as of 9 March 2026; where the public copy differs, the register row says so. When the repository was published, it was brought up to date so its continuous integration passes; the register's last section lists those changes. The deployment itself is recorded in the private history: staging went up on GCP on 13 January 2026, continuous deployment to Cloud Run followed from 20 January, and the load balancer and routing work continued into March.

## References

**Law and regulation** (cited as design inputs only; see "About this paper"):

1. Fair Debt Collection Practices Act, 15 U.S.C. §1692 et seq., in particular [§1692c](https://www.govinfo.gov/content/pkg/USCODE-2023-title15/html/USCODE-2023-title15-chap41-subchapV-sec1692c.htm) (communication in connection with debt collection) and [§1692g](https://www.govinfo.gov/content/pkg/USCODE-2023-title15/html/USCODE-2023-title15-chap41-subchapV-sec1692g.htm) (validation of debts).
2. Consumer Financial Protection Bureau, Regulation F, 12 CFR Part 1006, in particular [§1006.14](https://www.ecfr.gov/current/title-12/chapter-X/part-1006/subpart-B/section-1006.14) (harassing, oppressive or abusive conduct; call frequency).
3. Massachusetts Attorney General, [940 CMR 7.00, Debt Collection Regulations](https://www.mass.gov/doc/940-cmr-7-debt-collection-regulations/download), in particular 7.04(1)(f) (frequency of telephone communications).

**Design**

4. Evans, E. *Domain-Driven Design: Tackling Complexity in the Heart of Software.* Addison-Wesley, 2003.

**Repository** (at commit `796a595`)

5. [`STATUS.md`](STATUS.md): the status register for this paper.
6. [`docs/`](../): the original design documents. They describe intended designs, some of which were not built; the register says which.

## Declaration of AI assistance

Claude, an AI model made by Anthropic, assisted in drafting and editing this paper and in checking its claims against Recover's source code. This was not an independent technical audit. Every statement was reviewed and approved by Robert Torres, who is responsible for its content. The status of each claim is recorded in [`STATUS.md`](STATUS.md) as checked against commit `796a595`.

---

*Notes for review (delete before publishing):*
- *Reference 3: the code cites "940 CMR 7.00" for the two-calls-in-seven-days rule; the specific provision is 940 CMR 7.04(1)(f). Worth confirming.*
- *Reference 4 is optional. Keep it only if you want to anchor "bounded context" for non-DDD readers.*
- *Reference 6's relative link assumes the paper lives at `docs/white-paper/`.*
