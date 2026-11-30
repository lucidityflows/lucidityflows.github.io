# Robert Torres — Engineering Portfolio

Source repository for **[https://lucidityflows.github.io](https://lucidityflows.github.io)**, the personal engineering portfolio of **Robert Torres** (Founder & Lead Systems Architect, [Verichron Inc.](https://verichroninc.com)).

---

## Purpose & Contents

1. **Professional Background & Current Work**:
   - Overview of 6+ years of software engineering and architecture experience across organizations such as **Tata Consultancy Services (contracted to Apple)**, **Futurex**, **KNOWiNK**, **DoorCast**, **Texas Sports Academy**, and **Verichron Inc.**
   - Links to the three technical publications for our flagship commercial product, **[Verichron](https://verichroninc.com)** (an offline-by-design iOS digital forensics workbench):
     - *[Verichron: Provenance With Privacy](https://verichroninc.com/white-paper)*
     - *[Verichron: Implementation Mechanics](https://verichroninc.com/implementation-mechanics)*
     - *[Verichron: Claims and Evidence](https://verichroninc.com/claims-and-evidence)*

2. **Recover** (earlier project, not launched):
   - A summary of Recover, a multi-tenant debt recovery platform built from June 2025 and not taken to market, with a status table of what was built, checked against the code in **[`lucidityflows/verichron-recover`](https://github.com/lucidityflows/verichron-recover)**. A full architecture retrospective will follow the Verichron 1.0 release.

3. **Selected Open Repositories**:
   - **[`lucidityflows/verichron-recover`](https://github.com/lucidityflows/verichron-recover)** — Recover: multi-tenant debt recovery platform (12 NestJS services, 6 React front ends, GCP Pub/Sub). Not launched; code public.
   - **[`lucidityflows/debian-ci-hardening`](https://github.com/lucidityflows/debian-ci-hardening)** — Zero-trust Debian host hardening, tested Go HMAC-SHA256 webhook gatekeeper, and Woodpecker CI bootstrap.
   - **[`lucidityflows/lucid-vigil`](https://github.com/lucidityflows/lucid-vigil)** — Go host security telemetry proof-of-concept featuring **Scribe**, an append-only SHA-256 hash-chained chain-of-custody ledger.

---

## Local Development & Build

Built with React 18, TypeScript, Vite, and Tailwind CSS v4. Deployed automatically to GitHub Pages via [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

```bash
npm install
npm run dev
npm run build
```
