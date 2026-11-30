## 10. Why it stopped

I founded Verichron Inc. in January 2026 to take Recover to market. By then voice and audit were being built, and the cost of running Recover as a business, rather than building it, had become clear. The plan in section 2 assumed one shared system whose cost the first agency would cover. Running it properly raised that floor before any agency had paid.

Running it meant:

- keeping a live environment running that could be shown to agencies;
- before any agency's data went in, separate QA, staging and production environments, because records that must not change had to be proven in each, and proving the audit archive meant running real deployments that were expensive to keep up;
- cloud resources provisioned automatically for each agency, which the audit archive depended on (section 4.4).

Selling it meant:

- going to the industry's conferences to meet agencies, one connection at a time, because agencies buy from people they know;
- staying present in that market for a long time, while the product kept changing to fit what prospective customers needed;
- for the enterprise agencies the strategy aimed at, a SOC 2 audit, which costs far more than I had planned for.

The market was also moving. The automated agency I had first imagined turned out to exist already, in a form I had not pictured: collections driven by AI, with voice agents placing the calls, and with established companies there first. The rules for AI in collections had not yet been settled. That left the engineering, and the price, as Recover's real advantage, and both depended on winning a first customer.

Recover was being built toward a pilot with agency staff. Before one could start, voice, bankruptcy handling and payment reconciliation had to be finished, and an agency's own Twilio and Stripe accounts connected. A pilot also needed money and connections Recover did not have. The system was too large to hand to employees before a pilot had shown it worked. It had also grown past what I could hold in my head, or keep coding assistants aligned with, without pairing on every task (section 9, item 9). And I did not want to give my working life to that one product.

So Recover stopped there, before launch. Development ended in March 2026, and I shut its environments down in May. I returned to contract work, and in July 2026 began the prototype that became Verichron, a product that one person can build, sell and support, and that needs no cloud infrastructure to sell. Cloud infrastructure looks easy when an employer pays for it; for a founder working alone, it was a bigger barrier than I had expected.

What Recover left behind was a way of working: state each claim with its evidence, and state what was not built as plainly as what was.
