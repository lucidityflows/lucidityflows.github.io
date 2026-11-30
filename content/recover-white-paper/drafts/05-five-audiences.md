## 5. Five audiences, six front ends

Recover served five kinds of people, and each had a front end built around their own work, with its own sign-in context and its own generated client. A shared sign-in front end issued the token and sent each person to the right one. The design idea behind all five was the same as behind the back end: each audience sees only what is theirs, presented for the work they do.

### 5.1 Platform operations (`ui-ops`)

For the people who run Recover itself. It onboards agencies and their first administrator, manages roles and permissions, curates the platform-wide creditor list, reviews outbound communications in a sandbox, shows the health of the system, and searches and exports the audit log (R-67, R-81). Platform staff act across agencies, so their actions carry an audit context of their own.

### 5.2 Agency managers (`ui-managers`)

For an agency's administrators, managers and team leads. It was designed around what I called *quiet power*: a calm control panel rather than a feed of notifications, showing only where action is needed. Its sections:

- **Pulse:** the agency's analytics, assembled across services by the analytics context (R-76).
- **Inventory:** portfolio import, and the creditor conflicts that the matcher in section 4.5 sends to a person.
- **Rules:** the agency's contact settings (R-65).
- **Roster:** teams, members, roles and permissions (R-63).
- **Strategy** and **Auditing:** collection strategies, and requests for audit packages, which the audit context builds in the background (R-80, R-81).

Most of it is connected to the services; some panels still run on sample data (R-68). The design also included a morning brief: a summary of the previous day's audit records, raising compliance concerns while they could still be fixed rather than found in an audit. The brief depended on the audit archive, and was designed but not built (R-69).

### 5.3 Collectors (`ui-collectors`)

Collectors work in two different ways, so the collector front end has two ways of working:

- **The workbench** is for the collector who prepares. It gathers one consumer's debts, history, notes and payment options into a single view, with a negotiation panel beside it, so that a call can be planned before it is made (R-70).
- **Flow state** is for the collector who works call after call. Calls follow one another, the most relevant details appear as each call begins, and a short countdown leads into the next, so a collector paid on commission can move straight on (R-71). It relies on the voice context, which was in the pilot's scope but awaited each agency's own Twilio account (section 4.3).

Both share a queue, disposition logging and the start of a performance layer: a daily progress ring, a streak counter and server-side goals, the first pieces of a design meant to make the work measurable and rewarding (R-72).

### 5.4 Consumers (`ui-consumers`)

The consumer portal was planned for after the pilot, which was for agency staff. It was designed to turn the platform's multi-tenancy around for the consumer's benefit. Agencies are kept apart from each other; the consumer is the one person who may see across them. The design lets a consumer see every debt they owe on the platform in one place, decide what each agency receives of their own information, request validation of a debt (15 U.S.C. §1692g) and follow it as it is answered, aiming at minutes rather than the weeks a letter takes, and negotiate a settlement or a payment plan. The ownership runs both ways: each agency owns its record of a debt, and the consumer owns the debt too, along with their own details. Because no agency sees what the consumer keeps in the portal, a consumer could keep current contact details with an agency that worked with them and give nothing new to one that contacted them outside permitted hours or ignored a dispute.

Its tone was chosen as carefully as its features. Debt is stressful, so the portal was designed to be calm and non-alarming: a dashboard that opens with where the consumer stands and what comes next, not with balances in red.

The screens were built so the design could be settled early: the dashboard, a journey map, a vault for validation documents and a negotiation wizard. Connecting them to the services, beyond sign-in, was left until the agency-facing work had been proven (R-73). The validation time is a design goal and was never measured (R-74).

### 5.5 Public site (`ui-marketing`)

A product site for prospective agencies.
