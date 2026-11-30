export interface MicroserviceSpec {
  id: string;
  name: string;
  tier: 'core' | 'workstation' | 'automation' | 'intelligence';
  tierLabel: string;
  database: string;
  summary: string;
  boundedContext: string;
  keyEntities: string[];
  publishedEvents: string[];
  subscribedEvents: string[];
  architecturalHighlight: string;
}

export interface MicrofrontendSpec {
  id: string;
  name: string;
  audience: string;
  primaryRole: string;
  keyCapabilities: string[];
  securityBoundary: string;
}

export interface SharedPackageSpec {
  name: string;
  role: string;
  description: string;
}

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

export const RECOVER_METRICS = [
  { label: 'Independent Microservices', value: '12', detail: 'Strict DDD bounded contexts with isolated databases' },
  { label: 'Specialized Micro-Frontends', value: '6', detail: 'Role-isolated React + TanStack + Orval clients' },
  { label: 'Shared Workspace Packages', value: '13', detail: 'Compile-time event contracts, HMAC guards & RBAC' },
  { label: 'CQRS Read-Model Target', value: '< 5ms', detail: 'Design target via local Redis set/hash projections' },
  { label: 'Audit Retention Design', value: '7 Years', detail: '90-day Postgres range partitions → GCS Parquet' },
  { label: 'Entity Resolution Threshold', value: '≥ 95%', detail: 'Confidence gate for "Green Strip" human approval' },
];

export const MICROSERVICES: MicroserviceSpec[] = [
  {
    id: 'api-users',
    name: 'api-users',
    tier: 'core',
    tierLabel: 'Core Identity & Tenant Foundation',
    database: 'PostgreSQL (users_db)',
    summary: 'IAM source of truth managing multi-context identities, session lifecycles, MFA, and tri-tier RBAC claims.',
    boundedContext: 'Identity & Access Management (IAM)',
    keyEntities: ['User', 'Role', 'Permission', 'RefreshToken', 'SecuritySession'],
    publishedEvents: ['USER.CREATED', 'USER.ROLE_UPDATED', 'AUTH.SESSION_REVOKED'],
    subscribedEvents: ['ORG.MEMBER_INVITED', 'DEBTOR.PORTAL_ACTIVATED'],
    architecturalHighlight:
      'Issues context-specific JWTs distinguishing PLATFORM_USER, ORG_USER (single-tenant scoped), and DEBTOR_USER (multi-org self-scoped).',
  },
  {
    id: 'api-organizations',
    name: 'api-organizations',
    tier: 'core',
    tierLabel: 'Core Identity & Tenant Foundation',
    database: 'PostgreSQL (organizations_db) + Redis (WebSocket Bridge)',
    summary: 'Tenant lifecycle manager, hierarchical corporate modeling, dynamic JSONB policy brain, and real-time WebSocket notification bridge.',
    boundedContext: 'Tenant & Policy Governance',
    keyEntities: ['Organization', 'OrganizationHierarchy', 'TenantSettingsJSONB', 'Team', 'OnboardingState'],
    publishedEvents: ['ORG.ONBOARDING_COMPLETED', 'ORG.COMPLIANCE_SETTINGS_CHANGED', 'TEAM.ROSTER_UPDATED'],
    subscribedEvents: ['ANALYTICS.DASHBOARD_UPDATED', 'AUDIT.ALERT_TRIGGERED'],
    architecturalHighlight:
      'Acts as the policy "Brain" for tenant-specific compliance overrides and hosts the centralized Socket.IO Redis adapter bridge.',
  },
  {
    id: 'api-debts',
    name: 'api-debts',
    tier: 'core',
    tierLabel: 'Core Financial & Ledger Tier',
    database: 'PostgreSQL (debts_db) + Redis (CQRS Read Model)',
    summary: 'Owns the "Pure Debt" immutable financial ledger, portfolio imports, 50-state Statute of Limitations engine, and Vertex AI creditor resolution.',
    boundedContext: 'Financial Ledger & Creditor Master',
    keyEntities: ['Debt', 'Portfolio', 'GlobalCreditor', 'Creditor', 'CreditorConflict', 'ChargeOffHistory'],
    publishedEvents: ['DEBT.IMPORTED', 'DEBT.BALANCE_UPDATED', 'DEBT.STATUS_CHANGED', 'CREDITOR.CONFLICT_DETECTED'],
    subscribedEvents: ['TRANSACTION.PAYMENT_SETTLED', 'TRANSACTION.BANKRUPTCY_FILED', 'DEBTOR.USER_LINKED'],
    architecturalHighlight:
      'Enforces the "Pure Debt" pattern: zero collector assignment columns in Postgres to eliminate operational write-amplification.',
  },
  {
    id: 'api-debtors',
    name: 'api-debtors',
    tier: 'core',
    tierLabel: 'Core Financial & Ledger Tier',
    database: 'PostgreSQL (debtors_db)',
    summary: 'Manages sensitive consumer PII, identity verification, skip-tracing provider choreography, and debtor-to-user account linking.',
    boundedContext: 'Consumer Identity & PII Vault',
    keyEntities: ['Debtor', 'DebtorContact', 'ConsentPreference', 'VerificationRecord', 'DemographicCompliance'],
    publishedEvents: ['DEBTOR.CREATED', 'DEBTOR.PREFERENCES_UPDATED', 'DEBTOR.CEASE_AND_DESIST_ACTIVATED'],
    subscribedEvents: ['COMMUNICATION.BOUNCED', 'VOICE.DNC_REQUESTED'],
    architecturalHighlight:
      'Isolates regulated PII and maintains the canonical debtorId → userId mapping that powers GDPR/FCRA cross-agency consumer self-service.',
  },
  {
    id: 'api-transactions',
    name: 'api-transactions',
    tier: 'core',
    tierLabel: 'Core Financial & Ledger Tier',
    database: 'PostgreSQL (transactions_db)',
    summary: 'Money movement engine governing Stripe payment gateways, installment plans, multi-round settlement negotiations, and bankruptcy stays.',
    boundedContext: 'Payment Processing & Legal Agreements',
    keyEntities: ['Transaction', 'PaymentPlan', 'SettlementOffer', 'BankruptcyFiling', 'SettlementDocument'],
    publishedEvents: ['TRANSACTION.PAYMENT_SETTLED', 'TRANSACTION.PLAN_DEFAULTED', 'LEGAL.BANKRUPTCY_AUTOMATIC_STAY'],
    subscribedEvents: ['DEBT.DISPUTE_OPENED', 'WORKFLOW.SETTLEMENT_APPROVED'],
    architecturalHighlight:
      'Models multi-occurrence legal states (Chapters 7, 11, 13 Bankruptcy) that trigger immediate platform-wide automatic collection stays.',
  },
  {
    id: 'api-collectors',
    name: 'api-collectors',
    tier: 'workstation',
    tierLabel: 'Tactical Workstation & Omni-Channel Tier',
    database: 'PostgreSQL (collectors_db) + Redis (Tactical Queue)',
    summary: 'The "Operational Brain" managing collector work queues, Debtor-360 focus orchestration, action logging, skills, and territories.',
    boundedContext: 'Tactical Collector Operations',
    keyEntities: ['CollectorProfile', 'WorkQueueItem', 'CollectorActionLog', 'PerformanceGoal', 'TerritoryAssignment'],
    publishedEvents: ['COLLECTOR.ACTION_LOGGED', 'QUEUE.ITEM_COMPLETED', 'COLLECTOR.CAPACITY_CHANGED'],
    subscribedEvents: ['AUTOMATION.ACCOUNT_ASSIGNED', 'TRANSACTION.PAYMENT_SETTLED', 'COMMUNICATION.DISPATCHED'],
    architecturalHighlight:
      'Absorbs high-frequency tactical state transitions (queue reordering, assignments, dial attempts) in Redis + local tables without touching api-debts.',
  },
  {
    id: 'api-communications',
    name: 'api-communications',
    tier: 'workstation',
    tierLabel: 'Tactical Workstation & Omni-Channel Tier',
    database: 'PostgreSQL (communications_db) + MongoDB (High-Volume Logs)',
    summary: 'Omni-channel dispatch engine (Email, SMS, Letter) enforcing the proactive "Block, Don\'t Flag" 5 Iron Rules compliance gatekeeper.',
    boundedContext: 'Compliant Outbound Messaging',
    keyEntities: ['CommunicationTemplate', 'DispatchRule', 'CommunicationLog (MongoDB)', 'ChannelConsentSnapshot'],
    publishedEvents: ['COMMUNICATION.DISPATCHED', 'COMMUNICATION.BLOCKED_BY_COMPLIANCE', 'COMMUNICATION.DELIVERY_STATUS'],
    subscribedEvents: ['ORG.COMPLIANCE_SETTINGS_CHANGED', 'DEBTOR.PREFERENCES_UPDATED', 'WORKFLOW.DISPATCH_REQUESTED'],
    architecturalHighlight:
      'Exposes pre-flight POST /compliance/check and hard-blocks FDCPA time-zone, Reg F 7-in-7 frequency, and Cease & Desist violations in <15ms.',
  },
  {
    id: 'api-voice',
    name: 'api-voice',
    tier: 'workstation',
    tierLabel: 'Tactical Workstation & Omni-Channel Tier',
    database: 'PostgreSQL (voice_db)',
    summary: 'Telephony connector managing Twilio WebRTC JWTs, click-to-call routing, call recording compliance, and real-time DNC enforcement.',
    boundedContext: 'Real-Time Telephony & Voice',
    keyEntities: ['CallSession', 'RecordingArtifact', 'TwilioCredential', 'DispositionCode'],
    publishedEvents: ['VOICE.CALL_COMPLETED', 'VOICE.RECORDING_READY', 'VOICE.DNC_TRIGGERED'],
    subscribedEvents: ['LEGAL.BANKRUPTCY_AUTOMATIC_STAY', 'DEBTOR.CEASE_AND_DESIST_ACTIVATED'],
    architecturalHighlight:
      'Enforces dual-party recording disclosure state rules and synchronizes call dispositions directly into the collector workstation stream.',
  },
  {
    id: 'api-workflows',
    name: 'api-workflows',
    tier: 'automation',
    tierLabel: 'Rules & Automation Execution Tier',
    database: 'PostgreSQL (workflows_db)',
    summary: 'Declarative rules engine defining WHAT to automate and WHEN across the dunning and recovery lifecycle.',
    boundedContext: 'Process Definition & Rule Evaluation',
    keyEntities: ['WorkflowDefinition', 'TriggerCondition', 'StageTransition', 'DunningCadence'],
    publishedEvents: ['WORKFLOW.ACTION_TRIGGERED', 'WORKFLOW.STAGE_ADVANCED'],
    subscribedEvents: ['DEBT.IMPORTED', 'TRANSACTION.PLAN_DEFAULTED', 'COMMUNICATION.BLOCKED_BY_COMPLIANCE'],
    architecturalHighlight:
      'Strictly separates declarative business policy (WHAT/WHEN) from heavy execution mechanics (HOW), keeping rule evaluation deterministic.',
  },
  {
    id: 'api-automations',
    name: 'api-automations',
    tier: 'automation',
    tierLabel: 'Rules & Automation Execution Tier',
    database: 'PostgreSQL (automations_db)',
    summary: 'High-throughput execution engine handling HOW automated assignments, territory load-balancing, and scheduled escalations run.',
    boundedContext: 'Background Task & Assignment Execution',
    keyEntities: ['AutomationJob', 'AssignmentBatch', 'EscalationExecution', 'WorkerLock'],
    publishedEvents: ['AUTOMATION.ACCOUNT_ASSIGNED', 'AUTOMATION.BATCH_COMPLETED'],
    subscribedEvents: ['WORKFLOW.ACTION_TRIGGERED', 'COLLECTOR.CAPACITY_CHANGED'],
    architecturalHighlight:
      'Consumes collector workload, skill, and territory vectors via internal orchestrators to run balanced account distribution batches.',
  },
  {
    id: 'api-analytics',
    name: 'api-analytics',
    tier: 'intelligence',
    tierLabel: 'Intelligence, BI & Compliance Evidence Tier',
    database: 'PostgreSQL (analytics_db) + Redis (Query Cache)',
    summary: 'Cross-service event orchestrator and BI engine computing real-time recovery trends, geographic creditor/debtor flows, and team leaderboards.',
    boundedContext: 'Business Intelligence & Read Aggregation',
    keyEntities: ['PortfolioSnapshot', 'CollectorLeaderboardProjection', 'GeographicFlowCache', 'RecoveryTrendSeries'],
    publishedEvents: ['ANALYTICS.DASHBOARD_UPDATED', 'ANALYTICS.REPORT_GENERATED'],
    subscribedEvents: ['TRANSACTION.PAYMENT_SETTLED', 'COMMUNICATION.DISPATCHED', 'DEBT.IMPORTED'],
    architecturalHighlight:
      'Uses 15+ specialized Pub/Sub scatter-gather event orchestrators with correlation IDs and Redis caching to aggregate data without cross-DB joins.',
  },
  {
    id: 'api-audits',
    name: 'api-audits',
    tier: 'intelligence',
    tierLabel: 'Intelligence, BI & Compliance Evidence Tier',
    database: 'Partitioned PostgreSQL → GCS Parquet → BigQuery + Vertex AI',
    summary: 'Dual-layer Vertical AI Compliance Engine combining court-admissible hash-chained deterministic evidence with agentic Gemini anomaly detection.',
    boundedContext: 'Cryptographic Audit & Regulatory Defense',
    keyEntities: ['AuditLog (Range Partitioned)', 'ActorSnapshotJSONB', 'AuditRequestCase', 'ComplianceBrief'],
    publishedEvents: ['AUDIT.ALERT_TRIGGERED', 'AUDIT.BRIEF_GENERATED', 'AUDIT.PARTITION_ARCHIVED'],
    subscribedEvents: ['*.CREATED', '*.UPDATED', '*.DELETED', 'COMMUNICATION.BLOCKED_BY_COMPLIANCE'],
    architecturalHighlight:
      'Solves the "Ghost User" and "7-Year Storage Bloat" problems via self-contained actor snapshots, JSONB delta storage, SHA-256 hash chaining, and 90-day Parquet cold offloads.',
  },
];

export const MICROFRONTENDS: MicrofrontendSpec[] = [
  {
    id: 'ui-collectors',
    name: 'ui-collectors',
    audience: 'Collection Agents & Specialists',
    primaryRole: 'High-Speed Keyboard-Centric Operational Workstation',
    keyCapabilities: [
      'Debtor-360 unified focus view hydrated via parallel scatter-gather orchestration',
      'Real-time useComplianceCheck polling hook that physically disables voice/SMS controls at 21:00 debtor local time',
      'Integrated WebRTC softphone, one-key disposition logging, and dynamic work-queue prioritization',
    ],
    securityBoundary: 'ORG_USER (ORG_COLLECTOR) scoped to single organizationId and assigned queue items',
  },
  {
    id: 'ui-managers',
    name: 'ui-managers',
    audience: 'Organization Admins, Agency Managers & Team Leads',
    primaryRole: 'Strategic Agency Command, Dunning Studio & Audit Request Center',
    keyCapabilities: [
      'The Inventory & Portfolio Segmentation suite with Vertex AI Creditor Resolver ("Green Strip" 95%+ bulk approval)',
      'Compliance Hub policy configurator (customizing stricter-than-legal call frequency caps) & Audit Request Center',
      'The Roster team hierarchy manager, geographic creditor-to-debtor recovery heatmaps, and Morning AI Compliance Briefs',
    ],
    securityBoundary: 'ORG_USER (ORG_ADMIN, ORG_MANAGER, ORG_TEAM_LEAD) with hierarchical team visibility',
  },
  {
    id: 'ui-consumers',
    name: 'ui-consumers',
    audience: 'Consumers / Debtors',
    primaryRole: 'Empathetic Multi-Agency Self-Service Resolution Portal',
    keyCapabilities: [
      'Unified cross-agency debt view powered by sub-5ms Redis CQRS read models (user_debts:{userId})',
      'Self-service installment plan builder, settlement offer negotiation counter-proposals, and Stripe checkout',
      'Granular channel consent & time-zone preference manager with instant propagation to api-communications',
    ],
    securityBoundary: 'DEBTOR_USER self-scoped ownership token across authorized organizationIds[]',
  },
  {
    id: 'ui-ops',
    name: 'ui-ops',
    audience: 'Verichron Platform Engineers & Compliance Officers',
    primaryRole: 'Multi-Tenant Control Plane & Global Gold-List Stewardship',
    keyCapabilities: [
      'Automated tenant provisioning monitor, Pub/Sub dead-letter inspection, and system health telemetry',
      'Global Creditor "Gold List" curation (managing canonical EINs and aliases across all tenant organizations)',
      'Cross-tenant SOC 2 / CFPB audit log verification with explicit reason-code elevation logging',
    ],
    securityBoundary: 'PLATFORM_USER (PLATFORM_ADMIN, PLATFORM_SUPPORT) with mandatory audit context',
  },
  {
    id: 'ui-auth',
    name: 'ui-auth',
    audience: 'All Platform Personas',
    primaryRole: 'Unified Identity Provider & Context Switcher',
    keyCapabilities: [
      'Multi-factor authentication (MFA), passwordless consumer magic links, and SSO enterprise federation',
      'Seamless dual-role handling (e.g., an individual who is both an employee at an org and a consumer debtor)',
      'Cryptographic session rotation and organization context token exchange',
    ],
    securityBoundary: 'Zero-trust public entry gateway issuing short-lived JWTs + HttpOnly refresh tokens',
  },
  {
    id: 'ui-marketing',
    name: 'ui-marketing',
    audience: 'Prospective Enterprise Clients',
    primaryRole: 'Public Product Showcase & Interactive Onboarding Intake',
    keyCapabilities: [
      'Interactive compliance ROI calculators and technical security posture documentation',
      'Automated self-service tenant trial initiation feeding directly into onboarding.orchestrator.ts',
    ],
    securityBoundary: 'Public unauthenticated tier',
  },
];

export const SHARED_PACKAGES: SharedPackageSpec[] = [
  {
    name: '@verichron/auth',
    role: 'Tri-Tier JWT Guard Chain & ActiveContext Extractor',
    description: 'Standardizes @OrganizationId(), @ActiveContext(), and role/permission guards across all 12 NestJS APIs.',
  },
  {
    name: '@verichron/security',
    role: 'HMAC-SHA256 Service-to-Service Authentication',
    description: 'Signs and verifies internal /internal/* microservice requests using per-service cryptographic keys and replay-Window timestamps.',
  },
  {
    name: '@verichron/events',
    role: 'Canonical Domain Event Contracts',
    description: 'TypeScript interfaces for every Pub/Sub payload; enforced at compile time and validated at runtime via class-validator DTOs.',
  },
  {
    name: '@verichron/event-orchestrator',
    role: 'Asynchronous Scatter-Gather Engine',
    description: 'Coordinates multi-service read aggregations over GCP Pub/Sub with correlation IDs, reply-to topics, and timeout fallbacks.',
  },
  {
    name: '@verichron/event-publisher & subscriber',
    role: 'Resilient GCP Pub/Sub Transport Layer',
    description: 'Wraps entity_id ordering keys, idempotent event_id deduplication, and dead-letter backoff policies.',
  },
  {
    name: '@verichron/api-client & contracts',
    role: 'Automated OpenAPI → Orval Type-Safe SDKs',
    description: 'Generates strongly-typed React Query hooks directly from each microservice’s generate-openapi.ts spec.',
  },
  {
    name: '@verichron/error-handling',
    role: 'Deterministic Domain Exception Hierarchy',
    description: 'Enforces BaseException with machine-readable errorCodes (e.g., DEBTS_PORTFOLIOS_001) and unified global HTTP filters.',
  },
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
    title: 'Verichron Recover — Enterprise Multi-Tenant FinTech SaaS',
    subtitle: 'Featured Technical White-Paper & Open Reference Architecture',
    category: 'Distributed Systems & Vertical AI Compliance',
    status: 'Architectural Archive (Pre-Release Shelved)',
    summary:
      'A 12-microservice, 6-microfrontend cloud-native platform built to modernize enterprise debt recovery with proactive FDCPA/Reg F compliance gating, sub-5ms Redis CQRS cross-agency consumer portals, and a hash-chained BigQuery/Vertex AI audit engine.',
    architectureHighlights: [
      'Brought near initial release before making the strategic decision not to enter the debt collection market so Verichron Inc. could focus 100% on digital forensics.',
      'Published in full on this site as an engineering white-paper demonstrating production-grade DDD, event choreography, and regulatory systems design.',
    ],
    techStack: ['NestJS (12 APIs)', 'React + Vite (6 MFEs)', 'PostgreSQL 16', 'Redis 7 CQRS', 'MongoDB', 'GCP Pub/Sub', 'BigQuery + Vertex AI'],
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
      'Introduces Scribe (pkg/scribe/), which seals security events into hash-chained EvidenceItem and CustodyEntry records with deterministic VerifyChain() tamper detection—the conceptual precursor to the audit and evidence engines in Verichron Recover and Verichron.',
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
