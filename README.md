# Robert Torres — Systems Architect & Engineering Portfolio

Personal engineering portfolio and architectural monograph repository for **Robert Torres**, Founder of **Verichron Inc.** (`@lucidityflows`).

## Featured Publication

- **Verichron Recover (`VR-ARC-2026-01`)**: *Architecting an Event-Driven, Multi-Tenant Enterprise FinTech SaaS with Proactive Regulatory Gating and Dual-Layer Cryptographic Auditing*.
  - Synthesizes the complete 12-microservice, 6-microfrontend, 13-package architecture of Verichron Recover (`/home/sleepy-cat/Code/recover-public`).
  - Explains the strategic founder decision to archive the pre-release debt collection SaaS in order to focus 100% on the upcoming commercial release of **Verichron** (the air-gapped iOS digital forensics workbench at [verichroninc.com](https://verichroninc.com)).
  - Includes **5 interactive architectural blueprints & simulators**:
    1. **12-API & 6-MFE Topology Explorer** (inspect per-service databases, entities, and GCP Pub/Sub events)
    2. **Multi-Tenant Isolation vs. Sub-5ms Redis CQRS Consumer Read-Model**
    3. **"Block, Don't Flag" Interactive 5 Iron Rules Compliance Simulator** (live FDCPA / CFPB Reg F pre-flight evaluator)
    4. **Dual-Layer Vertical AI Cryptographic Audit Pipeline** (90-day Partitioned Postgres → 7-Year GCS Parquet / BigQuery + Vertex AI Gemini Flash anomaly detection)
    5. **Global/Local Creditor Master & Vertex AI Entity Resolution**

## Running Locally

```bash
cd /home/sleepy-cat/Code/portfolio
npm run dev
```

## Building for Production / Static Hosting

```bash
cd /home/sleepy-cat/Code/portfolio
./node_modules/.bin/vite build
```

The static production bundle is emitted to `dist/` and can be deployed directly to Cloudflare Pages, Vercel, Netlify, or GitHub Pages.
