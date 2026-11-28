# Robert Torres — Systems Architecture Portfolio & Monograph Archive

Source repository for **[https://lucidityflows.github.io](https://lucidityflows.github.io)**, the personal engineering portfolio and architectural monograph archive of **Robert Torres** (Founder & Lead Systems Architect, [Verichron Inc.](https://verichroninc.com)).

---

## Purpose & Contents

1. **Professional Background & Current Work**:
   - Overview of 5+ years of software engineering and architecture experience across regulated government systems (**KNOWiNK**), enterprise cryptographic key management (**Futurex**), enterprise analytics (**Apple** via Tata Consultancy Services), and **Verichron Inc.**
   - Links to the three technical publications for our flagship commercial product, **[Verichron](https://verichroninc.com)** (an air-gapped iOS digital forensics workbench):
     - *[Verichron: Provenance With Privacy](https://verichroninc.com/white-paper)*
     - *[Verichron: Implementation Mechanics](https://verichroninc.com/implementation-mechanics)*
     - *[Verichron: Claims and Evidence (C-01 – C-72)](https://verichroninc.com/claims-and-evidence)*

2. **Featured Architectural Monograph (`VR-ARC-2026-01`)**:
   - *Verichron Recover: Architecting a Multi-Tenant Enterprise FinTech SaaS with Proactive Regulatory Gating*.
   - A 6-chapter interactive case study documenting the 12-microservice, 6-microfrontend reference architecture published at **[`lucidityflows/verichron-recover`](https://github.com/lucidityflows/verichron-recover)**, including three contextual interactive diagrams:
     - **Figure 1.1**: 12-API, 6-MFE & Shared Contract Monorepo Topology Explorer
     - **Figure 3.1**: Tri-Tier JWT Authorization & Redis CQRS Read-Model Projection
     - **Figure 4.1**: *"Block, Don't Flag"* Runtime Regulatory Gatekeeper Simulator (`POST /compliance/check`)

3. **Selected Open Repositories**:
   - **[`lucidityflows/verichron-recover`](https://github.com/lucidityflows/verichron-recover)** — Multi-tenant enterprise FinTech SaaS reference architecture.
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
