import React from 'react';
import {
  Printer,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
} from 'lucide-react';
import { AUTHOR_PROFILE, RECOVER_METRICS, VERICHRON_PUBLICATIONS } from '../data/whitepaperData';
import {
  BoundedContextExplorer,
  MultiTenantCqrsDiagram,
  ComplianceGateSimulator,
} from './ArchitectureDiagrams';

interface RecoverWhitepaperProps {
  onBackHome?: () => void;
}

const CHAPTERS = [
  { id: 'preface', num: 'Preface', title: 'Why Publish an Unreleased Production Architecture?' },
  { id: 'chapter-1', num: '01', title: 'Domain-Driven Monorepo & 12 Bounded Contexts' },
  { id: 'chapter-2', num: '02', title: 'The "Pure Debt" Ledger vs. Tactical Workstation' },
  { id: 'chapter-3', num: '03', title: 'Multi-Tenant Isolation & Sub-5ms Consumer CQRS' },
  { id: 'chapter-4', num: '04', title: 'Proactive Compliance ("Block, Don\'t Flag")' },
  { id: 'chapter-5', num: '05', title: 'Dual-Layer Cryptographic & Vertex AI Auditing' },
  { id: 'chapter-6', num: '06', title: 'Global/Local Creditor Resolution & Retrospective' },
];

export const RecoverWhitepaper: React.FC<RecoverWhitepaperProps> = ({ onBackHome }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 overflow-x-hidden">
      {/* Top Reader Bar */}
      <div className="flex items-center justify-between pb-8 mb-10 border-b border-stone-200 no-print">
        {onBackHome ? (
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-stone-900 transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Robert Torres — Overview</span>
          </button>
        ) : (
          <div />
        )}

        <div className="flex items-center gap-3">
          <a
            href={AUTHOR_PROFILE.githubRecoverRepo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 text-xs font-mono text-stone-700 transition"
          >
            <span>Source Repo (lucidityflows/verichron-recover)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 text-xs font-medium text-stone-700 transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Editorial Monograph Title Block */}
      <header className="max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stone-500 mb-3">
          <span>Architectural Monograph • VR-ARC-2026-01</span>
        </div>

        <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[42px] font-normal text-stone-900 tracking-tight leading-[1.18]">
          Verichron Recover: Architecting a Multi-Tenant Enterprise FinTech SaaS with Proactive Regulatory Gating
        </h1>

        <p className="mt-5 text-lg text-stone-600 leading-relaxed">
          An interactive systems architecture case study documenting a 12-microservice, 6-microfrontend cloud-native platform built for high-compliance debt portfolio recovery, sub-5ms cross-agency consumer self-service, and court-admissible audit traceability.
        </p>

        {/* Byline */}
        <div className="mt-8 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            By <strong className="text-stone-900 font-medium">{AUTHOR_PROFILE.name}</strong> • Founder &amp; Lead Systems Architect, {AUTHOR_PROFILE.organization}
          </div>
          <div className="font-mono break-words">
            Stack: NestJS • React • PostgreSQL 16 • Redis 7 • GCP Pub/Sub • BigQuery • Vertex AI
          </div>
        </div>
      </header>

      {/* Key Architectural Metrics Strip (Clean, Low-Noise) */}
      <div className="my-10 py-6 border-y border-stone-200 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {RECOVER_METRICS.map((m) => (
          <div key={m.label} className="min-w-0">
            <div className="text-2xl font-serif-editorial text-stone-900">{m.value}</div>
            <div className="text-xs font-medium text-stone-800 mt-0.5">{m.label}</div>
            <div className="text-[11px] text-stone-500 mt-0.5 leading-snug">{m.detail}</div>
          </div>
        ))}
      </div>

      {/* Main Two-Column Reader Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
        {/* Left Sticky Chapter Guide */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 min-w-0 no-print">
          <div className="text-[11px] font-mono uppercase tracking-wider text-stone-400 mb-3">
            Contents
          </div>
          <nav className="space-y-1.5 border-l border-stone-200 pl-3">
            {CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="block py-1 text-xs text-stone-600 hover:text-stone-950 transition leading-snug break-words"
              >
                <span className="font-mono text-[11px] text-stone-400 mr-1.5">{ch.num}</span>
                <span>{ch.title}</span>
              </a>
            ))}
          </nav>
        </aside>

        {/* Right Long-Form Editorial Content — min-w-0 prevents code/grid children from overflowing */}
        <div className="lg:col-span-9 min-w-0 space-y-16 text-stone-800 leading-relaxed">
          {/* PREFACE */}
          <section id="preface" className="scroll-mt-24 space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-stone-400">
              Preface • Context &amp; Commercial Decision
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl text-stone-900">
              Why Publish an Unreleased Production Architecture?
            </h2>
            <p className="text-base text-stone-700 leading-relaxed">
              Before focusing <strong>Verichron Inc.</strong> exclusively on our upcoming commercial product—<strong>Verichron</strong>, an air-gapped iOS digital forensics workbench—I architected and built <strong>Verichron Recover</strong>, a multi-tenant enterprise SaaS platform designed to modernize the debt collection industry.
            </p>
            <p className="text-base text-stone-700 leading-relaxed">
              I brought the platform close to an initial production release: 12 domain-isolated NestJS microservices, 6 role-scoped React micro-frontends, 13 shared workspace packages, asynchronous GCP Pub/Sub event choreography, and a cryptographic compliance engine. At that inflection point, I made a deliberate founder decision <strong>not to bring Verichron Recover to market</strong>. Entering enterprise debt recovery carries intense regulatory operations and long B2B sales cycles that would have divided our focus from launching our flagship digital forensics workbench.
            </p>
            <blockquote className="my-6 pl-5 border-l-2 border-stone-800 italic text-stone-700 bg-stone-100/60 py-3 pr-4 rounded-r-lg text-sm">
              &ldquo;Rather than let a substantial distributed systems architecture sit unexamined—or distract from our primary product launch—I have organized the engineering design of Verichron Recover into this interactive monograph.&rdquo;
            </blockquote>
          </section>

          {/* CHAPTER 1 */}
          <section id="chapter-1" className="scroll-mt-24 space-y-4 pt-8 border-t border-stone-200">
            <div className="text-xs font-mono uppercase tracking-wider text-stone-400">
              Chapter 01 • System Topology
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl text-stone-900">
              Domain-Driven Monorepo &amp; 12 Bounded Contexts
            </h2>
            <p className="text-base text-stone-700 leading-relaxed">
              Many microservice architectures inadvertently degenerate into distributed monoliths because services share relational tables or execute cross-database SQL joins. In Verichron Recover, every microservice is a strict <strong>Bounded Context</strong> that owns and migrates its own isolated PostgreSQL 16 database (<code className="break-all">users_db</code>, <code className="break-all">organizations_db</code>, <code className="break-all">debts_db</code>, <code className="break-all">debtors_db</code>, <code className="break-all">transactions_db</code>, etc.).
            </p>
            <p className="text-base text-stone-700 leading-relaxed">
              To maintain developer velocity across 12 backend services and 6 micro-frontends, the codebase is structured as a <strong>PNPM workspace monorepo</strong>. Each API generates an OpenAPI specification (<code className="break-all">generate-openapi.ts</code>) consumed by <strong>Orval</strong> to produce end-to-end type-safe React Query hooks, while shared event contracts in <code className="break-all">@verichron/events</code> guarantee compile-time and runtime payload safety across Google Cloud Pub/Sub.
            </p>

            {/* Interactive Figure 1.1 embedded naturally in Chapter 1 */}
            <BoundedContextExplorer />
          </section>

          {/* CHAPTER 2 */}
          <section id="chapter-2" className="scroll-mt-24 space-y-4 pt-8 border-t border-stone-200">
            <div className="text-xs font-mono uppercase tracking-wider text-stone-400">
              Chapter 02 • Write-Model Purity
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl text-stone-900">
              The &ldquo;Pure Debt&rdquo; Ledger vs. Tactical Workstation
            </h2>
            <p className="text-base text-stone-700 leading-relaxed">
              In legacy collection software, the core <code>debts</code> table stores financial accounting fields alongside high-frequency operational state—such as which collector is currently assigned, queue priority scores, dial attempt counters, and follow-up timestamps. When an automated assignment engine redistributes 200,000 accounts across collection teams every morning, the core financial database suffers massive row-lock contention and MVCC write-amplification.
            </p>
            <p className="text-base text-stone-700 leading-relaxed">
              Verichron Recover solves this through two architectural separations:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
              <div className="p-5 rounded-xl bg-white border border-stone-200 shadow-2xs min-w-0">
                <div className="text-xs font-mono uppercase text-stone-500">
                  1. The Financial Ledger (api-debts &amp; api-transactions)
                </div>
                <h3 className="text-base font-semibold text-stone-900 mt-1">
                  Immutable Chain-of-Title &amp; Legal State
                </h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  <code>api-debts</code> stores only financial truth: principal, interest, fee ledgers, charge-off accounting history, and a 50-state <code className="break-all">StatuteCalculatorService</code> that computes Statute of Limitations expiration dates. Multi-occurrence legal events (<code className="break-all">SettlementOffer</code> negotiations and Chapter 7/11/13 <code className="break-all">BankruptcyFiling</code> automatic stays) live in <code>api-transactions</code>.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white border border-stone-200 shadow-2xs min-w-0">
                <div className="text-xs font-mono uppercase text-stone-500">
                  2. The Tactical Brain (api-collectors)
                </div>
                <h3 className="text-base font-semibold text-stone-900 mt-1">
                  High-Velocity Work Queues &amp; Debtor-360
                </h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Human collector assignments, skill/territory vectors, and prioritized work queues live exclusively in <code>api-collectors</code>. Declarative rules in <code>api-workflows</code> (defining <em>WHAT</em> to automate and <em>WHEN</em>) trigger batch executions in <code>api-automations</code> (handling <em>HOW</em>) that mutate tactical queues without issuing a single <code>UPDATE</code> to the core debt ledger.
                </p>
              </div>
            </div>
          </section>

          {/* CHAPTER 3 */}
          <section id="chapter-3" className="scroll-mt-24 space-y-4 pt-8 border-t border-stone-200">
            <div className="text-xs font-mono uppercase tracking-wider text-stone-400">
              Chapter 03 • Multi-Tenancy &amp; CQRS
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl text-stone-900">
              Multi-Tenant Isolation &amp; Sub-5ms Consumer CQRS
            </h2>
            <p className="text-base text-stone-700 leading-relaxed">
              An enterprise recovery platform serves two opposing multi-tenancy requirements simultaneously:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-sm text-stone-700 pl-2">
              <li>
                <strong>Strict Organization-to-Organization Isolation (SOC 2 CC6.1):</strong> Collection Agency A must never see Collection Agency B&apos;s portfolios, strategies, or records.
              </li>
              <li>
                <strong>Cross-Organization Consumer Aggregation (GDPR Art. 15 &amp; FCRA § 604):</strong> A consumer who owes accounts placed across three different agencies on the platform should be able to log into a single empathetic self-service portal (<code>ui-consumers</code>) and view or settle all of their personal debts in one place.
              </li>
            </ol>
            <p className="text-base text-stone-700 leading-relaxed">
              Because <code>api-debts</code> knows nothing about user accounts and <code>api-debtors</code> owns the <code>debtorId → userId</code> mapping, querying a consumer&apos;s debts across organizations would normally require slow cross-service RPC calls on every request. Instead, we implemented an event-driven <strong>Redis CQRS Read Model</strong> (<code className="break-all">DebtIndexService</code>) that projects consumer ownership sets in real time, serving cross-agency debtor queries in <strong>under 5 milliseconds</strong> while preserving strict bounded contexts.
            </p>

            {/* Interactive Figure 3.1 */}
            <MultiTenantCqrsDiagram />
          </section>

          {/* CHAPTER 4 */}
          <section id="chapter-4" className="scroll-mt-24 space-y-4 pt-8 border-t border-stone-200">
            <div className="text-xs font-mono uppercase tracking-wider text-stone-400">
              Chapter 04 • Runtime Regulatory Invariants
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl text-stone-900">
              Proactive Compliance (&ldquo;Block, Don&apos;t Flag&rdquo;)
            </h2>
            <p className="text-base text-stone-700 leading-relaxed">
              Most compliance software is reactive: it allows an agent to place a call at 9:05 PM local time or exceed the CFPB Regulation F &ldquo;7-in-7&rdquo; frequency cap, and then flags the violation in an audit report the next morning—after statutory liability has already attached.
            </p>
            <p className="text-base text-stone-700 leading-relaxed">
              Verichron Recover makes non-compliant outbound communications technically impossible through a split <strong>Brain / Bouncer architecture</strong>. Agency managers configure policy overrides in <code>api-organizations</code> (<em>The Brain</em>), while <code>api-communications</code> (<em>The Bouncer</em>) evaluates the <strong>5 Iron Rules</strong> in parallel before any voice call, SMS, or email can dispatch. On the collector workstation (<code>ui-collectors</code>), a <code className="break-all">useComplianceCheck</code> hook polls the pre-flight endpoint every 60 seconds—physically locking the call button the moment a debtor&apos;s local timezone crosses 9:00 PM.
            </p>

            {/* Interactive Figure 4.1 */}
            <ComplianceGateSimulator />
          </section>

          {/* CHAPTER 5 */}
          <section id="chapter-5" className="scroll-mt-24 space-y-4 pt-8 border-t border-stone-200">
            <div className="text-xs font-mono uppercase tracking-wider text-stone-400">
              Chapter 05 • Evidence-Grade Auditing
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl text-stone-900">
              Dual-Layer Cryptographic &amp; Vertex AI Auditing (<code>api-audits</code>)
            </h2>
            <p className="text-base text-stone-700 leading-relaxed">
              Financial and regulatory defense requires retaining immutable audit trails for up to 7 years. Traditional audit tables fail in two ways: storing full row copies bloats transactional PostgreSQL memory, and foreign-key references to <code>user_id</code> break when collectors leave an agency years later.
            </p>

            <div className="my-6 rounded-xl border border-stone-200 bg-white overflow-hidden max-w-full">
              <div className="px-5 py-3 bg-stone-50 border-b border-stone-200 text-xs font-mono text-stone-600">
                Partitioned Schema Design • api-audits (PostgreSQL 16 → GCS Parquet → BigQuery)
              </div>
              <pre className="p-4 sm:p-5 text-[11px] sm:text-xs font-mono text-stone-800 overflow-x-auto leading-relaxed bg-stone-50/30">
{`CREATE TABLE audit_logs (
    id              UUID         NOT NULL,
    organization_id UUID         NOT NULL,
    event_id        UUID         NOT NULL, -- Pub/Sub Idempotency Key
    actor_snapshot  JSONB        NOT NULL, -- "The Ghost User Fix": {id, name, email, role}
    action          VARCHAR(64)  NOT NULL, -- e.g., 'DEBT.STATUS_UPDATE'
    target_type     VARCHAR(32)  NOT NULL,
    target_id       VARCHAR(64)  NOT NULL,
    changes         JSONB        NULL,     -- "The Storage Bloat Fix": minimal {old, new} delta
    metadata        JSONB        NULL,     -- Request IP, User-Agent, Guard Context
    prev_hash       VARCHAR(64)  NULL,     -- SHA-256 cryptographic hash chain link
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
) PARTITION BY RANGE (created_at);`}
              </pre>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-xl bg-white border border-stone-200 min-w-0">
                <div className="text-xs font-mono uppercase text-stone-500">
                  Layer 1 • Deterministic Evidence
                </div>
                <h3 className="text-base font-semibold text-stone-900 mt-1">
                  90-Day Hot Postgres → 7-Year Cold Parquet
                </h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Events are written into monthly range partitions (<code className="break-all">audit_logs_y2026m01</code>). After 90 days, older partitions are exported to Google Cloud Storage in Parquet format, mounted as BigQuery External Tables, and detached from PostgreSQL without expensive <code>DELETE</code> vacuum locks.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white border border-stone-200 min-w-0">
                <div className="text-xs font-mono uppercase text-stone-500">
                  Layer 2 • Agentic Operational Intelligence
                </div>
                <h3 className="text-base font-semibold text-stone-900 mt-1">
                  Nightly BigQuery + Vertex AI &ldquo;Guardian&rdquo; Briefs
                </h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  While a deterministic TypeScript interpreter renders court-admissible English logs for the UI, a nightly worker crunches 10,000+ raw BigQuery audit events into statistical summaries evaluated by Vertex AI (Gemini Flash) to alert managers to after-hours access anomalies.
                </p>
              </div>
            </div>
          </section>

          {/* CHAPTER 6 */}
          <section id="chapter-6" className="scroll-mt-24 space-y-4 pt-8 border-t border-stone-200">
            <div className="text-xs font-mono uppercase tracking-wider text-stone-400">
              Chapter 06 • Master Data Hygiene &amp; Retrospective
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl text-stone-900">
              Global/Local Creditor Resolution &amp; Retrospective
            </h2>
            <p className="text-base text-stone-700 leading-relaxed">
              To eliminate the 5–10 hours per week agencies spend deduplicating messy imported creditor names (<em>&ldquo;Chase Bank&rdquo;</em> vs. <em>&ldquo;JPMorgan Chase N.A.&rdquo;</em>), we rejected a single-table tenant schema in favor of a <strong>Global Gold List (<code>GlobalCreditor</code>) + Local Tenant (<code>Creditor</code>)</strong> architecture from Day 1. During CSV imports, <code className="break-all">VertexAiEntityMatcherService</code> categorizes matches into a <strong>95–100% &ldquo;Green Strip&rdquo;</strong> for one-click bulk approval, a <strong>40–94% Conflict Queue</strong>, and a <strong>&lt;40% Noise Floor</strong> for silent local auto-creation—ensuring AI suggests while humans retain final audit authority.
            </p>

            {/* Candid Engineering Trade-offs Box (High-Credibility Addition) */}
            <div className="my-6 p-6 rounded-xl bg-white border border-stone-200 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-stone-500">
                Engineering Retrospective • Candid Trade-Offs &amp; What I Would Simplify
              </div>
              <h3 className="font-serif-editorial text-xl text-stone-900">
                Reflections on Microservice Granularity &amp; Infrastructure Complexity
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                Any honest architectural review must evaluate what could have been simpler:
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-stone-700 pt-1">
                <li className="flex items-start gap-2">
                  <span className="font-mono text-stone-400">01.</span>
                  <span>
                    <strong>Consolidating Rules &amp; Execution Early On:</strong> Splitting <code>api-workflows</code> (declarative rule evaluation) from <code>api-automations</code> (batch execution workers) provided clean separation of concerns, but for a v1 launch, running both as modular bounded contexts inside a single deployable runtime would have reduced Pub/Sub round-trips and local Docker memory overhead.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono text-stone-400">02.</span>
                  <span>
                    <strong>Standardizing Redis Earlier (<code>packages/redis</code>):</strong> Three services (<code>api-debts</code>, <code>api-analytics</code>, and <code>api-organizations</code>) initially evolved slightly different <code>ioredis</code> connection wrappers (inheritance vs. composition). Extracting a unified <code>@verichron/redis</code> package on day one would have eliminated configuration drift earlier.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono text-stone-400">03.</span>
                  <span>
                    <strong>PNPM Virtual Store &amp; Peer-Dependency Injection:</strong> Using <code>injectWorkspacePackages: true</code> enforced strict package boundaries, but required disciplined build orchestration so compiled <code>dist/</code> artifacts propagated cleanly across all 12 NestJS consumers.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 p-6 rounded-xl bg-stone-100 border border-stone-200/90 space-y-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-stone-500">
                  Closing Architectural Note &amp; Further Reading
                </div>
                <h3 className="font-serif-editorial text-xl text-stone-900 mt-0.5">
                  Carrying Evidence-Grade Engineering Forward into Verichron
                </h3>
                <p className="text-sm text-stone-700 leading-relaxed mt-2">
                  Although Verichron Recover was shelved prior to commercial launch, its foundational engineering principles—<strong>deterministic evidence chains</strong>, <strong>strict domain boundaries</strong>, and <strong>making invalid states unrepresentable at the boundary</strong>—directly shaped our flagship iOS digital forensics workbench, <strong>Verichron</strong>. Readers interested in how those principles apply to local forensic examination can read the three companion papers on the product site:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                {VERICHRON_PUBLICATIONS.map((pub) => (
                  <a
                    key={pub.id}
                    href={pub.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3.5 rounded-lg bg-white border border-stone-200 hover:border-stone-400 transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-[10px] font-mono text-stone-500">{pub.roleInTrilogy}</div>
                      <div className="text-xs font-semibold text-stone-900 mt-0.5">{pub.title}</div>
                    </div>
                    <div className="mt-2.5 text-[11px] font-mono text-stone-600 inline-flex items-center gap-1">
                      <span className="truncate">{pub.routeLabel}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
