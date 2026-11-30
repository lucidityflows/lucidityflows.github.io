## 1. The problem

### 1.0 Where it started

Recover started with something I saw as a consumer, not as an engineer. In 2022 and 2023, dealing with a collection agency was hard. There was no button to press to see the history of a debt; nearly everything took a phone call. Payments were poorly documented. Debts passed between companies of very different quality and rigor, and people were pursued for debts that were not theirs, or told that debts they had paid were still owed. That seemed to me a real problem for consumers, and a fixable one.

My first plan was to run a collection agency of my own and automate most of it. Looking for software to run it on, I found two kinds of product. At one end were enterprise systems built for the largest creditors and agencies. At the other were tools at around $100 to $200 a month that did very little. Building my own looked cheaper than paying for software that did not do what I wanted. As it improved, I came to believe that much of what the enterprise systems charged for (automation, workflows, AI-assisted features, and compliance controls built toward standards such as SOC 2) could be built and run for far less. That belief is what turned Recover into a product for other agencies.

The strategy was a wedge: offer those capabilities for far less than the enterprise vendors would consider charging, and for more than agencies were paying for the low-end tools. The moat would be the engineering. That is why, whenever a design question came up, I chose rigor and scalability, and it explains many of the decisions in section 4.

From there, three technical problems shaped the design. Each became sharper once the platform had to serve many agencies at once.

### 1.1 Contact rules are checked after the contact

US collection law limits when and how often a consumer may be contacted. The Fair Debt Collection Practices Act treats contact before 8 a.m. or after 9 p.m. at the consumer's location as presumptively inconvenient (15 U.S.C. §1692c(a)(1)). Under Regulation F, calling about a debt more than seven times within seven days, or within seven days of a telephone conversation about it, creates a rebuttable presumption that the collector has broken the ban on repeated or continuous calls (12 CFR 1006.14(b)(2)). A consumer can ask an agency to stop contacting them, or to stop using a particular channel. Some states add their own limits.

Where these rules are checked in reports, they are checked after the call was placed or the message sent. A report can show that a rule was broken. It cannot stop it being broken.

### 1.2 Daily work lands on the financial record

A debt is a financial record: its principal, interest, fees, payments and legal status. In many systems the same row also carries the work done on it: which collector holds it, its place in a queue, how many times it was dialed, when to follow up.

Those two kinds of data change at very different rates. The financial record changes when money moves or the law intervenes. The work changes every day, and often for every account at once, when queues are rebuilt each morning. Keeping both on one row means the busiest writes in the system land on its most important table.

### 1.3 A consumer's debts are spread across agencies

On a platform that serves many agencies, the first rule is that no agency sees another's data. But one consumer can owe debts held by several of those agencies. Recover set out to let that consumer sign in once and see, and settle, every debt they owe on the platform, without any agency gaining sight of the others.

Those two requirements pull in opposite directions. One needs every query fenced to a single agency. The other needs one query that crosses agencies, for one person only.

---

*Notes for review (delete before publishing):*
- *About 380 words. No unsourced statistics: the old "5–10 hours per week" figure is gone.*
- *Citations checked: §1692c(a)(1) (8 a.m. to 9 p.m. presumption) and 12 CFR 1006.14(b)(2) (7-in-7 presumption, per debt). Worth your own glance before publishing.*
