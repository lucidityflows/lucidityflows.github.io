export interface EngineeringProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  summary: string;
  architectureHighlights: string[];
  techStack: string[];
  link?: string;
  linkLabel?: string;
  isFlagshipNotice?: boolean;
}

export interface VerichronPublication {
  id: string;
  title: string;
  subtitle: string;
  version: string;
  roleInTrilogy: string;
  summary: string;
  url: string;
  routeLabel: string;
}

/**
 * Status line shown on every Verichron publication card.
 * Change this one value when the papers are published with the Verichron 1.0 release.
 */
export const VERICHRON_PUBLICATION_STATUS = 'Draft for Verichron 1.0';

export const VERICHRON_PUBLICATIONS: VerichronPublication[] = [
  {
    id: 'provenance-with-privacy',
    title: 'Verichron: Provenance With Privacy',
    subtitle:
      "The Verichron White Paper: how Verichron examines a logical iPhone backup on the user's own computer, what each of its results means, and where each result stops.",
    version: VERICHRON_PUBLICATION_STATUS,
    roleInTrilogy: 'Part I • The Design & Argument',
    summary:
      "Sets out the five foundational principles—Offline by design, Backups first by choice, Nothing is overwritten, No verdicts, and The user's data stays the user's—alongside firmware-derived parsers verified against Apple's hash-checked IPSW restore archives and the three check outcomes (Indicator Found, No Indicator Found, Not Examined).",
    url: 'https://verichroninc.com/white-paper',
    routeLabel: 'verichroninc.com/white-paper',
  },
  {
    id: 'implementation-mechanics',
    title: 'Verichron: Implementation Mechanics',
    subtitle:
      'How each part of Verichron works, for readers who want to check the design described in Verichron: Provenance With Privacy.',
    version: VERICHRON_PUBLICATION_STATUS,
    roleInTrilogy: 'Part II • Technical Mechanics',
    summary:
      'Details the four-way backup file accounting (Read, Inventoried, Not Read, Missing), the 30-vector attack-vector registry across seven groups, Seal 1 (original backup) and Seal 2 (working copy) custody chains, and deterministic SQLite/plist schema verification.',
    url: 'https://verichroninc.com/implementation-mechanics',
    routeLabel: 'verichroninc.com/implementation-mechanics',
  },
  {
    id: 'claims-and-evidence',
    title: 'Verichron: Claims and Evidence',
    subtitle:
      'Every product claim the Verichron White Paper and its Implementation Mechanics make, with its status and how it can be checked.',
    version: VERICHRON_PUBLICATION_STATUS,
    roleInTrilogy: 'Part III • Claims Register',
    summary:
      'An itemized register of every product claim the other two papers make, each with a permanent ID, separating what is Shown today (by tests, traces, measurements or the code as built) from what is Not Yet Shown, with instructions on how each claim can be checked independently.',
    url: 'https://verichroninc.com/claims-and-evidence',
    routeLabel: 'verichroninc.com/claims-and-evidence',
  },
];

export interface CareerRole {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
}

export const CAREER_BACKGROUND: CareerRole[] = [
  {
    company: 'Verichron Inc.',
    role: 'Founder & Lead Systems Architect',
    period: 'Jan 2026 – Present',
    location: 'Austin, TX',
    summary:
      'Founded to bring Recover, a multi-tenant debt recovery platform in development since June 2025, to market; chose not to launch. Since July 2026, building Verichron, an offline-by-design iOS digital forensics workbench (Rust, Tauri, local PostgreSQL) with firmware-derived parsers and sealed, verifiable evidence handling.',
  },
  {
    company: 'Texas Sports Academy',
    role: 'Sr. Software Engineer (Contract)',
    period: 'Jan 2026 – Mar 2026',
    location: 'Austin, TX',
    summary:
      'Migrated a context-prompt SMS chatbot to a Retrieval-Augmented Generation (RAG) architecture—reducing token usage while increasing response accuracy—and built an automated regression evaluation suite integrated into the CI pipeline.',
  },
  {
    company: 'Futurex',
    role: 'Sr. Frontend Engineer (Contract)',
    period: 'Apr 2025 – Jul 2025',
    location: 'Bulverde, TX',
    summary:
      'Led modernization of the core product UI from a legacy stack to React and TypeScript, establishing a shared component library and delivering a high-compliance security dashboard for enterprise cryptographic key management.',
  },
  {
    company: 'KNOWiNK',
    role: 'Software Engineer (Contract-to-Hire, then Direct)',
    period: 'Jan 2023 – Nov 2024',
    location: 'Remote (St. Louis, MO)',
    summary:
      'Reduced API latency by 15% in a TypeScript/NestJS multi-service backend via query and caching optimizations, and led a zero-downtime MongoDB-to-PostgreSQL migration (schema design, backfill, and cutover).',
  },
  {
    company: 'DoorCast',
    role: 'Sr. Software Engineer (Contract-to-Hire, then Direct)',
    period: 'May 2023 – Aug 2024',
    location: 'Remote (Grapevine, TX)',
    summary:
      'Built executive KPI dashboards and operational reporting tools for a property management platform, and engineered automated market-data scraping and normalization pipelines.',
  },
  {
    company: 'Tata Consultancy Services (Contract · Client: Apple)',
    role: 'Software Engineer',
    period: 'Aug 2020 – Feb 2023',
    location: 'Austin, TX',
    summary:
      'Architected a real-time QA dashboard replacing manual spreadsheet-based reporting and engineered an executive "War-Room" big-data analytics platform monitoring worldwide sales, payment types, and project health during product launches.',
  },
];

export const EDUCATION_SUMMARY = {
  university: "St. Edward's University",
  degree: 'B.S. in Computer Science, Cum Laude',
  location: 'Austin, TX',
};

export const AUTHOR_PROFILE = {
  name: 'Robert Torres',
  title: 'Founder & Lead Systems Architect',
  organization: 'Verichron Inc.',
  handle: 'lucidityflows',
  email: 'robert.torres@verichroninc.com',
  linkedin: 'https://www.linkedin.com/in/robert-torres-swe',
  website: 'https://verichroninc.com',
  githubPersonal: 'https://github.com/lucidityflows',
  githubRecoverRepo: 'https://github.com/lucidityflows/verichron-recover',
  githubOrg: 'https://github.com/verichroninc',
  location: 'Austin, TX',
  tagline:
    'Software Engineer & Lead Systems Architect building deterministic, evidence-grade systems across digital forensics, regulated enterprise SaaS, and security infrastructure.',
  executiveBio:
    '6+ years of professional software engineering experience building high-compliance SaaS, cryptographic key-management interfaces, and data-intensive distributed systems across enterprise, government, and startup environments—having worked throughout my career with organizations such as Tata Consultancy Services (contracted to Apple), Futurex, KNOWiNK, DoorCast, and Texas Sports Academy.',
};

export interface RecoverStatusRow {
  area: string;
  implemented: number;
  partial: number;
  designedOnly: number;
  notBuilt: number;
}

/**
 * Summary of the Recover status register, checked against the source code of
 * lucidityflows/verichron-recover at commit 796a595. Update with the register.
 */
export const RECOVER_STATUS_COMMIT = '796a595';

/** Date of the final code the register describes (the public copy was cleaned before publication). */
export const RECOVER_FINAL_CODE_DATE = '9 March 2026';

export const RECOVER_STATUS: RecoverStatusRow[] = [
  { area: 'Structure and infrastructure', implemented: 9, partial: 7, designedOnly: 0, notBuilt: 2 },
  { area: 'Ledger, operations and automation', implemented: 5, partial: 4, designedOnly: 0, notBuilt: 1 },
  { area: 'Identity and the consumer view', implemented: 3, partial: 3, designedOnly: 2, notBuilt: 1 },
  { area: 'Contact rules', implemented: 2, partial: 5, designedOnly: 1, notBuilt: 4 },
  { area: 'Audit log', implemented: 5, partial: 3, designedOnly: 2, notBuilt: 1 },
  { area: 'Creditor records', implemented: 4, partial: 0, designedOnly: 1, notBuilt: 0 },
  { area: 'Management interface', implemented: 2, partial: 2, designedOnly: 0, notBuilt: 0 },
  { area: 'Front ends', implemented: 5, partial: 4, designedOnly: 2, notBuilt: 0 },
];

export const OTHER_PROJECTS: EngineeringProject[] = [
  {
    id: 'verichron-forensics',
    title: 'Verichron — iOS Digital Forensics Workbench',
    subtitle: 'Flagship Commercial Product (Approaching Initial Release)',
    category: 'Digital Forensics & Evidence Traceability',
    status: 'Pre-Release (Commercial)',
    summary:
      "An offline-by-design desktop forensic workbench (Rust execution engine, Tauri desktop interface, and bundled local PostgreSQL case database) that examines logical iPhone backups on the user's own computer. Seals both the original backup (Seal 1) and working copy (Seal 2) with SHA-256 manifests, parses artifacts using firmware-derived Rust parsers verified against Apple's public IPSW restore archives and compiled Core Data (.mom) models, and accounts for every file and all 30 attack vectors.",
    architectureHighlights: [
      'Five foundational principles: Offline by design, Backups first by choice, Nothing is overwritten, No verdicts, and The user\'s data stays the user\'s.',
      'Every backup file is counted once (Read, Inventoried, Not Read, or Missing); every check across 30 attack vectors ends in Indicator Found, No Indicator Found, or Not Examined; and every report statement is labeled Observed, Tool judgment, or Lead.',
      'Proprietary product of Verichron Inc. with public technical publications at verichroninc.com.',
    ],
    techStack: ['Rust Execution Engine', 'Tauri Desktop Workbench', 'Bundled Local PostgreSQL', 'Seal 1 & Seal 2 SHA-256 Manifests', 'Firmware-Derived Parsers (IPSW / .mom)'],
    link: 'https://verichroninc.com',
    linkLabel: 'verichroninc.com',
    isFlagshipNotice: true,
  },
  {
    id: 'verichron-recover',
    title: 'Recover — Multi-Tenant Debt Recovery Platform',
    subtitle: 'An earlier Verichron Inc. project, built and not taken to market',
    category: 'Distributed Systems & Regulated Domains',
    status: 'Not launched · Code public',
    summary:
      'A multi-tenant platform for collection agencies, with a self-service portal for consumers: 12 NestJS services organized as bounded contexts, 6 React front ends, and GCP Pub/Sub events between them. Contact rules for email and SMS are checked on the server at the moment of sending, and domain events feed a per-entity SHA-256 hash-chained audit log.',
    architectureHighlights: [
      'In development from June 2025 and built in stages toward a pilot with agency staff; I decided in 2026 not to launch it. The consumer portal was planned for after the pilot.',
      'A status register, checked against the code, lists what was built, what is partial and what was designed only.',
    ],
    techStack: ['NestJS (12 services)', 'React + Vite (6 front ends)', 'PostgreSQL', 'Redis', 'MongoDB', 'GCP Pub/Sub', 'Stripe', 'Vertex AI'],
    link: 'https://github.com/lucidityflows/verichron-recover',
    linkLabel: 'github.com/lucidityflows/verichron-recover',
  },
  {
    id: 'lucid-vigil',
    title: 'Lucid Vigil — Event-Driven Host Telemetry & The Scribe Custody Ledger',
    subtitle: 'Go Proof-of-Concept for Forensic Chain-of-Custody & Anomaly Correlation',
    category: 'Systems Security & Forensic Provenance',
    status: 'Architectural Proof-of-Concept',
    summary:
      'A pure-Go host security telemetry proof-of-concept pairing idiomatic interface-driven Linux sensors (SHA-256 file integrity, /proc process inspection, and /proc/net/tcp socket monitoring) with an asynchronous correlation engine and Scribe—an append-only, SHA-256 hash-chained and HMAC-signed forensic chain-of-custody ledger.',
    architectureHighlights: [
      'Demonstrates the shift from class-heavy OOP monitor hierarchies to idiomatic Go interfaces (Monitor, EventHandler) and channel-based event correlation.',
      'Introduces Scribe (pkg/scribe/), which seals security events into hash-chained EvidenceItem and CustodyEntry records with deterministic VerifyChain() tamper detection—the conceptual precursor to the audit log in Recover and the evidence handling in Verichron.',
    ],
    techStack: ['Go (Golang)', 'SHA-256 Hash Chaining', 'HMAC-SHA256 Custody Ledger', 'Linux Procfs (/proc)', 'Zerolog', 'Docker & Kubernetes'],
    link: 'https://github.com/lucidityflows/lucid-vigil',
    linkLabel: 'github.com/lucidityflows/lucid-vigil',
  },
  {
    id: 'debian-ci-hardening',
    title: 'debian-ci-hardening — Zero-Trust Host Hardening & CI Webhook Gatekeeper',
    subtitle: 'Idempotent Debian Provisioning, Go HMAC-SHA256 Webhook Proxy & Woodpecker CI',
    category: 'DevSecOps & Infrastructure Hardening',
    status: 'Open Engineering Toolkit',
    summary:
      'Production-focused toolkit for bootstrapping a hardened Debian server (SSHD AEAD cipher enforcement, UFW + Docker bridge isolation, sysctl kernel hardening) and gating self-hosted Woodpecker CI behind NGINX TLS 1.3 and a tested Go HMAC-SHA256 webhook signature verifier.',
    architectureHighlights: [
      'Sandboxed Go webhook proxy enforcing 1 MiB payload limits and constant-time X-Hub-Signature-256 verification before traffic reaches CI containers.',
      'Includes deterministic post-provisioning posture verification (03_verify_hardening.sh) and reference multi-stage Trivy CVE-gated pipelines.',
    ],
    techStack: ['Go (Golang)', 'Bash / Debian Linux', 'HMAC-SHA256', 'UFW & sysctl Hardening', 'Woodpecker CI', 'NGINX TLS 1.3'],
    link: 'https://github.com/lucidityflows/debian-ci-hardening',
    linkLabel: 'github.com/lucidityflows/debian-ci-hardening',
  },
];
