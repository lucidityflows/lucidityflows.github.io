import React from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import {
  AUTHOR_PROFILE,
  RECOVER_STATUS,
  RECOVER_FINAL_CODE_DATE,
} from '../data/whitepaperData';

interface RecoverSummaryProps {
  onBackHome?: () => void;
}

const IS_AND_IS_NOT: { title: string; body: string }[] = [
  {
    title: 'Multi-tenant, with one deliberate exception.',
    body: 'Agencies cannot see each other’s data. A consumer can see their own debts across every agency that holds one.',
  },
  {
    title: 'Prevents, rather than reports, for collection email and SMS.',
    body: 'Those are checked on the server at the moment they are sent. Voice calls were not yet checked, letters were not built, and nothing covers contact made outside the platform.',
  },
  {
    title: 'A record, not a verdict.',
    body: 'The audit log shows whether part of an entity’s history was changed. Whether that history is evidence of anything is for someone else to decide.',
  },
  {
    title: 'Built toward a pilot, not a launch.',
    body: 'The pilot was for three small agencies. Recover ran in a staging environment on Google Cloud Run with seeded data until May 2026. It never served a customer.',
  },
];

const STATUS_COLUMNS = [
  { key: 'implemented', label: 'Implemented' },
  { key: 'partial', label: 'Partial' },
  { key: 'designedOnly', label: 'Designed only' },
  { key: 'notBuilt', label: 'Not built' },
] as const;

const total = (key: (typeof STATUS_COLUMNS)[number]['key']) =>
  RECOVER_STATUS.reduce((sum, row) => sum + row[key], 0);

export const RecoverSummary: React.FC<RecoverSummaryProps> = ({ onBackHome }) => {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-stone-200 no-print">
        {onBackHome ? (
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-stone-900 transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to overview</span>
          </button>
        ) : (
          <div />
        )}
        <a
          href={AUTHOR_PROFILE.githubRecoverRepo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 text-xs font-mono text-stone-700 transition"
        >
          <span>lucidityflows/verichron-recover</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <header className="space-y-4">
        <h1 className="font-serif-editorial text-3xl sm:text-4xl text-stone-900 tracking-tight leading-tight">
          Recover: a multi-tenant debt recovery platform
        </h1>
        <p className="text-base text-stone-500 italic">
          An earlier Verichron Inc. project, built and not taken to market
        </p>
        <p className="text-xs font-mono text-stone-500">
          {AUTHOR_PROFILE.name} · Summary · Describes the final code of {RECOVER_FINAL_CODE_DATE}
        </p>
      </header>

      <section className="space-y-4 text-stone-700 leading-relaxed">
        <p>
          Recover is a multi-tenant platform for agencies that collect consumer debt, with a self-service portal for
          the consumers themselves. It began with a consumer’s frustration: in 2022 and 2023, few agencies let a
          person see the history of their own debt without a phone call. It was built around three problems: contact rules that are usually checked after
          the contact has been made, operational work that is written onto the financial record, and a consumer’s
          debts that are spread across agencies which must not see each other’s data.
        </p>
        <p>
          Its answer was a set of bounded contexts, each owning its own data and learning about the others through
          events, with contact rules checked at the moment of dispatch and the same events kept as a hash-chained audit
          log. It began as software for a collection agency of my own, moved into development in June 2025, and became
          the product Verichron Inc. was founded to launch in January 2026. I decided not to launch it. It was being
          built in stages toward a pilot with agency staff; the consumer portal was planned for after it.
        </p>
        <p>
          What worked best was the foundation: identity across agencies with different roles and permissions, events
          between contexts, analytics assembled across services, and end-to-end tests that run the whole stack. On top
          of it sat six front ends: a shared sign-in, and one for each audience: platform staff, agency managers,
          collectors working in two different ways, consumers, and prospective customers.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif-editorial text-2xl text-stone-900">What Recover is, and what it is not</h2>
        <ul className="space-y-3 text-sm text-stone-700 leading-relaxed">
          {IS_AND_IS_NOT.map((item) => (
            <li key={item.title}>
              <strong className="text-stone-900 font-medium">{item.title}</strong> {item.body}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif-editorial text-2xl text-stone-900">What was built</h2>
        <p className="text-sm text-stone-700 leading-relaxed">
          Each claim about Recover was checked against its final source code of {RECOVER_FINAL_CODE_DATE}, not against
          the design documents in the repository, which in places describe more than was built.
        </p>
        <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead className="bg-stone-50 text-stone-600">
              <tr>
                <th scope="col" className="px-3 py-2 font-medium">Area</th>
                {STATUS_COLUMNS.map((col) => (
                  <th key={col.key} scope="col" className="px-2 sm:px-3 py-2 font-medium text-right">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-stone-700">
              {RECOVER_STATUS.map((row) => (
                <tr key={row.area}>
                  <th scope="row" className="px-2 sm:px-3 py-2 font-normal">{row.area}</th>
                  {STATUS_COLUMNS.map((col) => (
                    <td key={col.key} className="px-2 sm:px-3 py-2 text-right font-mono">
                      {row[col.key] || '–'}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="bg-stone-50 font-medium text-stone-900">
                <th scope="row" className="px-3 py-2">Total</th>
                {STATUS_COLUMNS.map((col) => (
                  <td key={col.key} className="px-2 sm:px-3 py-2 text-right font-mono">{total(col.key)}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl bg-stone-100 border border-stone-200 p-6 text-sm text-stone-700 leading-relaxed space-y-3">
        <p>
          The full architecture retrospective covers five design decisions, the six front ends, where to start in the
          code, every claim with its status, and what I would do differently.
        </p>
        <div className="flex flex-wrap gap-3 no-print">
          <a
            href="./recover-white-paper.pdf"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium transition"
          >
            <span>Read the white paper (PDF)</span>
          </a>
          <a
            href="https://github.com/lucidityflows/lucidityflows.github.io/blob/main/content/recover-white-paper/WHITE-PAPER.md"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 text-xs font-mono text-stone-700 transition"
          >
            <span>Read it on GitHub</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </section>
    </article>
  );
};
