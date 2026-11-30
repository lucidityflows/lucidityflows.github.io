## 3. Constraints

Five constraints shaped the decisions in section 4. They are listed here because each decision is easier to judge against the constraint it served.

1. **No agency may see another's data.** This was treated as an invariant, checked on every request, not as a feature of particular screens.
2. **A consumer's identity crosses agencies; a staff member's does not.** A collector or manager works for one agency at a time. A consumer may owe debts to several. The same person may be both.
3. **A contact rule must be checked when the contact is made.** A check that runs later, or only in the user interface, does not prevent anything.
4. **Audit records must outlive the people they describe.** Staff leave, accounts are closed and records are corrected. Collection records may need to be kept for years, and must still say who did what.
5. **One engineer.** Every contract between parts of the system had to be checked by a compiler or a test, not by memory.

The fifth constraint is the one the design served least well. Section 9 returns to it.
