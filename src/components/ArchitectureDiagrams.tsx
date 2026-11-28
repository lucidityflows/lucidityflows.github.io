import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Lock,
  Database,
  Server,
  ShieldCheck,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Sliders,
} from 'lucide-react';
import { MICROSERVICES, MICROFRONTENDS, SHARED_PACKAGES, MicroserviceSpec } from '../data/whitepaperData';

/**
 * FIGURE 1: Interactive Bounded-Context Explorer (Placed inside Chapter 1)
 */
export const BoundedContextExplorer: React.FC = () => {
  const [selectedService, setSelectedService] = useState<MicroserviceSpec>(MICROSERVICES[2]); // default api-debts
  const [activeLayer, setActiveLayer] = useState<'apis' | 'mfes' | 'packages'>('apis');

  return (
    <figure className="my-10 rounded-xl border border-stone-200 bg-white shadow-sm overflow-hidden">
      <div className="border-b border-stone-200 bg-stone-50/80 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
            Interactive Figure 1.1 • Monorepo Topology
          </span>
          <h4 className="text-sm font-semibold text-stone-900 mt-0.5">
            Explore the 12 Microservices, 6 Micro-Frontends &amp; Shared Contracts
          </h4>
        </div>

        <div className="inline-flex rounded-lg border border-stone-200 bg-stone-100 p-0.5 text-xs">
          {[
            { id: 'apis', label: '12 Backend APIs' },
            { id: 'mfes', label: '6 Micro-Frontends' },
            { id: 'packages', label: 'Shared Packages' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveLayer(tab.id as typeof activeLayer)}
              className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
                activeLayer === tab.id
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeLayer === 'apis' && (
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left selector list grouped cleanly */}
          <div className="lg:col-span-5 space-y-2">
            <div className="text-xs text-stone-500 mb-2">
              Select a microservice to inspect its isolated database and event contracts:
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {MICROSERVICES.map((svc) => {
                const active = selectedService.id === svc.id;
                return (
                  <button
                    key={svc.id}
                    onClick={() => setSelectedService(svc)}
                    className={`text-left px-3 py-2 rounded-lg border text-xs transition cursor-pointer ${
                      active
                        ? 'bg-stone-900 text-white border-stone-900 font-medium shadow-xs'
                        : 'bg-stone-50/70 text-stone-700 border-stone-200 hover:bg-stone-100 hover:border-stone-300'
                    }`}
                  >
                    <div className="font-mono text-xs">{svc.name}</div>
                    <div
                      className={`text-[10px] truncate mt-0.5 ${
                        active ? 'text-stone-300' : 'text-stone-500'
                      }`}
                    >
                      {svc.boundedContext}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right clean detail card */}
          <div className="lg:col-span-7 min-w-0 rounded-xl border border-stone-200 bg-stone-50/50 p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-stone-200 pb-3">
              <div className="min-w-0">
                <span className="text-[11px] font-mono uppercase text-stone-500">
                  {selectedService.tierLabel}
                </span>
                <h5 className="text-lg font-mono font-bold text-stone-900 mt-0.5">
                  {selectedService.name}
                </h5>
                <div className="text-xs font-medium text-stone-600">
                  {selectedService.boundedContext}
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-white border border-stone-200 text-[11px] font-mono text-stone-700 break-words max-w-full">
                {selectedService.database}
              </span>
            </div>

            <p className="text-sm text-stone-700 leading-relaxed">{selectedService.summary}</p>

            <div className="rounded-lg bg-white border border-stone-200 p-3.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-stone-500 mb-1">
                Architectural Highlight
              </div>
              <p className="text-xs text-stone-800 leading-relaxed">
                {selectedService.architecturalHighlight}
              </p>
            </div>

            <div>
              <div className="text-[11px] font-mono uppercase text-stone-500 mb-1.5">
                Owned Domain Entities
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedService.keyEntities.map((entity) => (
                  <span
                    key={entity}
                    className="px-2.5 py-0.5 rounded bg-white border border-stone-200 text-xs font-mono text-stone-800 break-all"
                  >
                    {entity}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-lg bg-white border border-stone-200 p-3 min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 font-semibold mb-1">
                  Publishes Events
                </div>
                <ul className="space-y-0.5">
                  {selectedService.publishedEvents.map((ev) => (
                    <li key={ev} className="text-[11px] font-mono text-stone-700 break-all">
                      → {ev}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg bg-white border border-stone-200 p-3 min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-wider text-amber-700 font-semibold mb-1">
                  Subscribes To
                </div>
                <ul className="space-y-0.5">
                  {selectedService.subscribedEvents.map((ev) => (
                    <li key={ev} className="text-[11px] font-mono text-stone-700 break-all">
                      ← {ev}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeLayer === 'mfes' && (
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {MICROFRONTENDS.map((mfe) => (
            <div key={mfe.id} className="rounded-xl border border-stone-200 bg-stone-50/50 p-4 space-y-2 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="font-mono text-sm font-bold text-stone-900">{mfe.name}</span>
                <span className="text-[11px] text-stone-500">{mfe.audience}</span>
              </div>
              <div className="text-xs font-semibold text-stone-800">{mfe.primaryRole}</div>
              <ul className="space-y-1 text-xs text-stone-600 pt-1">
                {mfe.keyCapabilities.map((cap, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-stone-400">•</span>
                    <span className="break-words">{cap}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 border-t border-stone-200/80 text-[11px] font-mono text-stone-500 break-words">
                Context: {mfe.securityBoundary}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeLayer === 'packages' && (
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {SHARED_PACKAGES.map((pkg) => (
            <div key={pkg.name} className="rounded-xl border border-stone-200 bg-stone-50/50 p-4">
              <div className="font-mono text-xs font-bold text-stone-900">{pkg.name}</div>
              <div className="text-xs font-medium text-stone-700 mt-0.5">{pkg.role}</div>
              <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{pkg.description}</p>
            </div>
          ))}
        </div>
      )}
    </figure>
  );
};

/**
 * FIGURE 2: Multi-Tenant Isolation vs. Cross-Tenant Consumer CQRS (Placed inside Chapter 3)
 */
export const MultiTenantCqrsDiagram: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<'org' | 'debtor' | 'platform'>('debtor');

  return (
    <figure className="my-10 rounded-xl border border-stone-200 bg-white shadow-sm overflow-hidden">
      <div className="border-b border-stone-200 bg-stone-50/80 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
            Interactive Figure 3.1 • Tri-Tier Authorization &amp; CQRS Projection
          </span>
          <h4 className="text-sm font-semibold text-stone-900 mt-0.5">
            Compare How Access Boundaries Change by Persona
          </h4>
        </div>

        <div className="inline-flex rounded-lg border border-stone-200 bg-stone-100 p-0.5 text-xs">
          {[
            { id: 'debtor', label: 'Consumer Debtor (Cross-Org)' },
            { id: 'org', label: 'Agency Staff (Single-Org)' },
            { id: 'platform', label: 'Platform Admin (Audited)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedRole(tab.id as typeof selectedRole)}
              className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
                selectedRole === tab.id
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-6">
        {selectedRole === 'debtor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-block px-2.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono">
                userType: &quot;DEBTOR_USER&quot; (GDPR Art. 15 &amp; FCRA § 604 Self-Access)
              </div>
              <h5 className="text-base font-semibold text-stone-900">
                Unified Multi-Agency Consumer View in &lt; 5ms
              </h5>
              <p className="text-sm text-stone-600 leading-relaxed">
                A consumer may have debts placed with both <strong>Acme Collections</strong> and <strong>XYZ Recovery</strong>. Under ownership-based access control, they can view and settle both accounts in one portal without either agency ever seeing the other&apos;s existence.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs">
                <div className="p-3 rounded-lg bg-stone-50 border border-stone-200">
                  <div className="font-mono font-semibold text-stone-900">1. Bounded Write</div>
                  <p className="text-stone-600 mt-1">
                    <code>api-debts</code> owns the debt ledger; <code>api-debtors</code> owns the <code>debtorId → userId</code> link.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-stone-50 border border-stone-200">
                  <div className="font-mono font-semibold text-stone-900">2. Event Projection</div>
                  <p className="text-stone-600 mt-1">
                    Pub/Sub events update Redis set <code>{'user_debts:{userId}'}</code> in real time.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-stone-50 border border-stone-200">
                  <div className="font-mono font-semibold text-stone-900">3. Sub-5ms Read</div>
                  <p className="text-stone-600 mt-1">
                    Portal queries Redis directly, falling back to PostgreSQL only on cache miss.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 min-w-0">
              <pre className="text-xs font-mono bg-stone-900 text-stone-100 p-4 rounded-xl overflow-x-auto max-w-full leading-relaxed">
{`// JWT Claims (DEBTOR_USER)
{
  "sub": "usr_consumer_9921",
  "userType": "DEBTOR_USER",
  "https://verichroninc.com/claims": {
    "organizationIds": ["org_acme", "org_xyz"],
    "debtorPermissions": [
      "debtor:self:read",
      "debtor:self:pay"
    ],
    "isDebtor": true
  }
}`}
              </pre>
            </div>
          </div>
        )}

        {selectedRole === 'org' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-block px-2.5 py-0.5 rounded bg-sky-50 border border-sky-200 text-sky-800 text-xs font-mono">
                userType: &quot;ORG_USER&quot; (SOC 2 CC6.1 Strict Logical Isolation)
              </div>
              <h5 className="text-base font-semibold text-stone-900">
                Hard Single-Tenant Scoping for Collection Agency Staff
              </h5>
              <p className="text-sm text-stone-600 leading-relaxed">
                Collectors, Team Leads, and Managers at an agency are cryptographically bound to a single <code>organizationId</code>. Every API route prefix (<code>/organizations/:organizationId/*</code>), NestJS Guard chain, and SQL query enforces tenant isolation.
              </p>
            </div>
            <div className="lg:col-span-5 min-w-0">
              <pre className="text-xs font-mono bg-stone-900 text-stone-100 p-4 rounded-xl overflow-x-auto max-w-full leading-relaxed">
{`// JWT Claims (ORG_USER)
{
  "sub": "usr_collector_441",
  "userType": "ORG_USER",
  "https://verichroninc.com/claims": {
    "organizationId": "org_acme",
    "roles": ["ORG_COLLECTOR"],
    "permissions": [
      "workstation:read",
      "communications:dispatch"
    ]
  }
}`}
              </pre>
            </div>
          </div>
        )}

        {selectedRole === 'platform' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-block px-2.5 py-0.5 rounded bg-stone-200 border border-stone-300 text-stone-800 text-xs font-mono">
                userType: &quot;PLATFORM_USER&quot; (Mandatory Audit Context Elevation)
              </div>
              <h5 className="text-base font-semibold text-stone-900">
                Audited Control-Plane Operations
              </h5>
              <p className="text-sm text-stone-600 leading-relaxed">
                Platform administrators manage tenant provisioning and the Global Creditor Gold List via <code>ui-ops</code>. Any mutation requires an explicit audit context header, otherwise the service throws <code>AuditContextMissingException</code>.
              </p>
            </div>
            <div className="lg:col-span-5 min-w-0">
              <pre className="text-xs font-mono bg-stone-900 text-stone-100 p-4 rounded-xl overflow-x-auto max-w-full leading-relaxed">
{`// JWT Claims (PLATFORM_USER)
{
  "sub": "usr_ops_01",
  "userType": "PLATFORM_USER",
  "https://verichroninc.com/claims": {
    "organizationId": null,
    "platformRoles": ["PLATFORM_ADMIN"],
    "platformPermissions": [
      "platform:orgs:provision",
      "platform:creditors:goldlist"
    ]
  }
}`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </figure>
  );
};

/**
 * FIGURE 3: Interactive "Block, Don't Flag" Compliance Gatekeeper Simulator (Placed inside Chapter 4)
 */
export const ComplianceGateSimulator: React.FC = () => {
  const [simHour, setSimHour] = useState<number>(14);
  const [simCalls7d, setSimCalls7d] = useState<number>(3);
  const [simOrgCap, setSimOrgCap] = useState<number>(7);
  const [simCeaseDesist, setSimCeaseDesist] = useState<boolean>(false);
  const [simBankruptcyStay, setSimBankruptcyStay] = useState<boolean>(false);

  const timeAllowed = simHour >= 8 && simHour < 21;
  const freqAllowed = simCalls7d < simOrgCap;
  const legalAllowed = !simCeaseDesist && !simBankruptcyStay;
  const overallAllowed = timeAllowed && freqAllowed && legalAllowed;

  let statusReason = 'All 5 Iron Rules Passed — Dispatch Permitted';
  if (simBankruptcyStay) {
    statusReason = 'Blocked: Active Bankruptcy Automatic Stay (api-transactions)';
  } else if (simCeaseDesist) {
    statusReason = 'Blocked: Consumer Cease & Desist Flag Active (api-debtors)';
  } else if (!timeAllowed) {
    statusReason = `Blocked: FDCPA Local Time Restriction (${String(simHour).padStart(2, '0')}:15 is outside 08:00–21:00)`;
  } else if (!freqAllowed) {
    statusReason = `Blocked: Reg F / Agency Frequency Cap (${simCalls7d} contacts meets ${simOrgCap}/week limit)`;
  }

  return (
    <figure className="my-10 rounded-xl border border-stone-200 bg-white shadow-sm overflow-hidden">
      <div className="border-b border-stone-200 bg-stone-50/80 px-6 py-4 flex items-center justify-between">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
            Interactive Figure 4.1 • Runtime Regulatory Simulator
          </span>
          <h4 className="text-sm font-semibold text-stone-900 mt-0.5">
            Test the &ldquo;Block, Don&apos;t Flag&rdquo; Pre-Flight Gatekeeper (<code>POST /compliance/check</code>)
          </h4>
        </div>
        <Sliders className="w-4 h-4 text-stone-400" />
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Controls */}
        <div className="lg:col-span-6 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-stone-700 mb-1">
              <span>Debtor Local Time (FDCPA Window: 08:00–21:00)</span>
              <span className="font-mono font-semibold text-stone-900">
                {String(simHour).padStart(2, '0')}:15 Local
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={23}
              value={simHour}
              onChange={(e) => setSimHour(Number(e.target.value))}
              className="w-full accent-stone-800 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-stone-700 mb-1">
                <span>Contacts in Last 7d</span>
                <span className="font-mono font-semibold text-stone-900">{simCalls7d}</span>
              </div>
              <input
                type="range"
                min={0}
                max={9}
                value={simCalls7d}
                onChange={(e) => setSimCalls7d(Number(e.target.value))}
                className="w-full accent-stone-800 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-stone-700 mb-1">
                <span>Agency Policy Cap (≤7)</span>
                <span className="font-mono font-semibold text-stone-900">{simOrgCap}/wk</span>
              </div>
              <input
                type="range"
                min={1}
                max={7}
                value={simOrgCap}
                onChange={(e) => setSimOrgCap(Number(e.target.value))}
                className="w-full accent-stone-800 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={() => setSimCeaseDesist(!simCeaseDesist)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition cursor-pointer ${
                simCeaseDesist
                  ? 'bg-rose-50 border-rose-300 text-rose-800'
                  : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              {simCeaseDesist ? '✓ Cease & Desist Active' : 'Toggle Cease & Desist'}
            </button>
            <button
              onClick={() => setSimBankruptcyStay(!simBankruptcyStay)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition cursor-pointer ${
                simBankruptcyStay
                  ? 'bg-rose-50 border-rose-300 text-rose-800'
                  : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              {simBankruptcyStay ? '✓ Chapter 7 Bankruptcy Filed' : 'Toggle Bankruptcy Stay'}
            </button>
          </div>
        </div>

        {/* Result Box */}
        <div className="lg:col-span-6">
          <div
            className={`rounded-xl border p-5 transition ${
              overallAllowed
                ? 'bg-emerald-50/50 border-emerald-200'
                : 'bg-rose-50/50 border-rose-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {overallAllowed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-700" />
                )}
                <span className="font-mono text-xs font-bold text-stone-900">
                  {overallAllowed ? 'HTTP 200 • DISPATCH ALLOWED' : 'HTTP 403 • HARD BLOCKED'}
                </span>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded text-[11px] font-mono font-medium ${
                  overallAllowed
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {overallAllowed ? 'UI Unlocked' : 'UI Button Disabled'}
              </span>
            </div>

            <p className="text-xs font-medium text-stone-800 mt-2">{statusReason}</p>

            <div className="mt-3 pt-3 border-t border-stone-200/80 flex items-center justify-between">
              <span className="text-[11px] text-stone-500 font-mono">
                Collector Workstation Action:
              </span>
              <button
                disabled={!overallAllowed}
                className={`px-3 py-1 rounded text-xs font-mono font-medium ${
                  overallAllowed
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-200 text-stone-500 line-through cursor-not-allowed'
                }`}
              >
                {overallAllowed ? 'Place Outbound Call' : 'Call Hardware-Locked'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
};
