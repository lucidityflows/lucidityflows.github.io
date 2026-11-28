import { useState } from 'react';
import {
  BookOpen,
  ArrowRight,
  ExternalLink,
  Mail,
  Github,
} from 'lucide-react';
import {
  AUTHOR_PROFILE,
  OTHER_PROJECTS,
  VERICHRON_PUBLICATIONS,
  CAREER_BACKGROUND,
  EDUCATION_SUMMARY,
} from './data/whitepaperData';
import { RecoverWhitepaper } from './components/RecoverWhitepaper';

type ViewMode = 'home' | 'whitepaper' | 'projects';

export function App() {
  const [view, setView] = useState<ViewMode>('home');

  const navigate = (next: ViewMode) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-800 flex flex-col">
      {/* Quiet, Editorial Header */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/90 backdrop-blur-xs border-b border-stone-200/80 no-print">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate('home')}
            className="text-left group cursor-pointer flex items-baseline gap-2.5"
          >
            <span className="font-serif-editorial text-lg font-medium text-stone-900 tracking-tight group-hover:text-stone-600 transition">
              {AUTHOR_PROFILE.name}
            </span>
            <span className="hidden sm:inline text-xs text-stone-500">
              Lead Systems Architect &amp; Founder
            </span>
          </button>

          <nav className="flex items-center gap-1 sm:gap-2 text-xs font-medium">
            <button
              onClick={() => navigate('home')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                view === 'home'
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => navigate('whitepaper')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 ${
                view === 'whitepaper'
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/50'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Verichron Recover White-Paper</span>
            </button>
            <button
              onClick={() => navigate('projects')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                view === 'projects'
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
              }`}
            >
              Systems &amp; Work
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'whitepaper' && (
          <RecoverWhitepaper onBackHome={() => navigate('home')} />
        )}

        {view === 'home' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
            {/* Personal Architect Introduction */}
            <section className="space-y-6">
              <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
                Personal Portfolio &amp; Architectural Monograph Archive
              </div>

              <h1 className="font-serif-editorial text-3xl sm:text-5xl text-stone-900 leading-[1.18] tracking-tight">
                {AUTHOR_PROFILE.name} is a systems architect and founder building deterministic, evidence-grade software.
              </h1>

              <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-3xl">
                I am the Founder of <strong className="text-stone-900 font-medium">Verichron Inc.</strong>, where our primary focus is preparing our flagship commercial product—<strong>Verichron</strong>, an air-gapped iOS digital forensics workbench—for initial release at{' '}
                <a
                  href={AUTHOR_PROFILE.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-stone-900 underline decoration-stone-400 hover:decoration-stone-900 transition"
                >
                  verichroninc.com
                </a>
                .
              </p>

              <p className="text-base text-stone-600 leading-relaxed max-w-3xl">
                This separate personal site serves as an engineering notebook and architectural archive—most notably housing the complete technical white-paper for my previous product concept, <strong className="text-stone-900 font-medium">Verichron Recover</strong>.
              </p>

              {/* Subtle Contact & Links Row */}
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-stone-600">
                <a
                  href={AUTHOR_PROFILE.githubPersonal}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-stone-950 inline-flex items-center gap-1.5 underline decoration-stone-300"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>github.com/lucidityflows</span>
                </a>
                <a
                  href={AUTHOR_PROFILE.githubOrg}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-stone-950 inline-flex items-center gap-1.5 underline decoration-stone-300"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>github.com/verichroninc</span>
                </a>
                <a
                  href={AUTHOR_PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-stone-950 inline-flex items-center gap-1.5 underline decoration-stone-300"
                >
                  <span>linkedin.com/in/robert-torres-swe</span>
                </a>
                <a
                  href={`mailto:${AUTHOR_PROFILE.email}`}
                  className="hover:text-stone-950 inline-flex items-center gap-1.5 underline decoration-stone-300"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{AUTHOR_PROFILE.email}</span>
                </a>
              </div>
            </section>

            {/* Professional & Academic Background (Establishes Engineering Credibility in < 1 Minute) */}
            <section className="space-y-5 pt-2">
              <div className="border-b border-stone-200 pb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-stone-500">
                    Professional &amp; Academic Background
                  </div>
                  <h2 className="font-serif-editorial text-2xl text-stone-900 mt-0.5">
                    Industry Experience
                  </h2>
                </div>
                <span className="text-xs font-mono text-stone-500">
                  {EDUCATION_SUMMARY.degree} • {EDUCATION_SUMMARY.university}
                </span>
              </div>

              <p className="text-sm text-stone-600 leading-relaxed max-w-3xl">
                {AUTHOR_PROFILE.executiveBio}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CAREER_BACKGROUND.map((job) => (
                  <div
                    key={`${job.company}-${job.period}`}
                    className="rounded-xl border border-stone-200 bg-white p-4 space-y-1.5 shadow-2xs"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-stone-900">{job.company}</h3>
                      <span className="text-[11px] font-mono text-stone-500 shrink-0">
                        {job.period}
                      </span>
                    </div>
                    <div className="text-xs font-medium text-stone-600">
                      {job.role} • {job.location}
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed pt-1">
                      {job.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Featured Monograph Invitation Card (Clean, Approachable Editorial Style) */}
            <section className="rounded-2xl border border-stone-200 bg-white p-7 sm:p-10 shadow-xs space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-stone-500">
                  Featured Architectural White-Paper • VR-ARC-2026-01
                </span>
                <span className="text-xs font-mono text-stone-500">
                  6 Chapters + 3 Interactive Diagrams
                </span>
              </div>

              <div className="space-y-3 max-w-2xl">
                <h2 className="font-serif-editorial text-2xl sm:text-3xl text-stone-900 leading-snug">
                  Verichron Recover: Multi-Tenant Enterprise Debt Collection SaaS Architecture
                </h2>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  Before focusing exclusively on digital forensics, I brought a 12-microservice, 6-microfrontend enterprise FinTech SaaS close to release and made the strategic decision not to go to market. This monograph documents the system&apos;s domain boundaries, proactive regulatory compliance gating, and cryptographic audit design.
                </p>
              </div>

              {/* Clean Chapter Preview List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-stone-700">
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80">
                  <div className="font-mono text-[11px] text-stone-400">Chapters 01 – 02</div>
                  <div className="font-semibold text-stone-900 mt-0.5">
                    12 Bounded Contexts &amp; The &ldquo;Pure Debt&rdquo; Ledger
                  </div>
                  <p className="text-stone-600 mt-1">
                    Eliminating database write-amplification by separating financial chain-of-title from tactical collector queues.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80">
                  <div className="font-mono text-[11px] text-stone-400">Chapters 03 – 04</div>
                  <div className="font-semibold text-stone-900 mt-0.5">
                    Sub-5ms Consumer CQRS &amp; &ldquo;Block, Don&apos;t Flag&rdquo;
                  </div>
                  <p className="text-stone-600 mt-1">
                    Cross-agency consumer self-service via Redis CQRS and runtime FDCPA / CFPB Reg F pre-flight hardware locking.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80 sm:col-span-2">
                  <div className="font-mono text-[11px] text-stone-400">Chapters 05 – 06</div>
                  <div className="font-semibold text-stone-900 mt-0.5">
                    7-Year Hash-Chained Parquet Audits &amp; Vertex AI Entity Resolution
                  </div>
                  <p className="text-stone-600 mt-1">
                    Solving the &ldquo;Ghost User&rdquo; and storage bloat problems with 90-day PostgreSQL partition offloads to BigQuery and Global/Local creditor matching.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigate('whitepaper')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium transition cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Read the Interactive White-Paper</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>

            {/* Companion Commercial Trilogy: Verichron White-Papers (Published on verichroninc.com) */}
            <section className="space-y-5 pt-2">
              <div className="border-b border-stone-200 pb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-stone-500">
                    Forthcoming Commercial Publications • Verichron Inc.
                  </div>
                  <h2 className="font-serif-editorial text-2xl text-stone-900 mt-0.5">
                    The Verichron Digital Forensics White-Paper Trilogy
                  </h2>
                </div>
                <a
                  href={AUTHOR_PROFILE.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-mono text-stone-600 hover:text-stone-900 inline-flex items-center gap-1"
                >
                  <span>Published on verichroninc.com</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <p className="text-sm text-stone-600 leading-relaxed max-w-3xl">
                Alongside the standalone <em>Verichron Recover</em> SaaS architecture archived on this site, I have authored a three-part technical white-paper series for our flagship iOS digital forensics workbench, <strong className="text-stone-900 font-medium">Verichron</strong>, published directly on the product site:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {VERICHRON_PUBLICATIONS.map((pub) => (
                  <a
                    key={pub.id}
                    href={pub.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-xl border border-stone-200 bg-white p-5 flex flex-col justify-between hover:border-stone-400 transition shadow-2xs"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-stone-500">
                        <span>{pub.roleInTrilogy}</span>
                        <span>{pub.version}</span>
                      </div>
                      <h3 className="font-serif-editorial text-lg text-stone-900 group-hover:text-stone-700 leading-snug">
                        {pub.title}
                      </h3>
                      <p className="text-xs text-stone-500 italic leading-relaxed">
                        {pub.subtitle}
                      </p>
                      <p className="text-xs text-stone-600 leading-relaxed pt-1">
                        {pub.summary}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] font-mono text-stone-700 group-hover:text-stone-950">
                      <span className="truncate">{pub.routeLabel}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </div>
                  </a>
                ))}
              </div>
            </section>

            {/* Brief Selected Work Summary */}
            <section className="space-y-6 pt-4">
              <div className="flex items-baseline justify-between border-b border-stone-200 pb-3">
                <h2 className="font-serif-editorial text-2xl text-stone-900">
                  Selected Systems &amp; Projects
                </h2>
                <button
                  onClick={() => navigate('projects')}
                  className="text-xs font-medium text-stone-600 hover:text-stone-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>View all project notes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="divide-y divide-stone-200">
                {OTHER_PROJECTS.map((proj) => (
                  <div key={proj.id} className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                    <div className="space-y-1 max-w-2xl">
                      <div className="flex items-center gap-2.5">
                        <h3 className="text-base font-semibold text-stone-900">{proj.title}</h3>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-stone-200/70 text-stone-700">
                          {proj.status}
                        </span>
                      </div>
                      <p className="text-sm text-stone-600 leading-relaxed">{proj.summary}</p>
                    </div>

                    <div className="shrink-0">
                      {proj.id === 'verichron-recover' ? (
                        <button
                          onClick={() => navigate('whitepaper')}
                          className="text-xs font-mono text-stone-900 underline hover:text-stone-600 cursor-pointer"
                        >
                          Read Monograph →
                        </button>
                      ) : (
                        proj.link && (
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs font-mono text-stone-700 underline hover:text-stone-950 inline-flex items-center gap-1"
                          >
                            <span>{proj.linkLabel}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {view === 'projects' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
            <div className="space-y-2 border-b border-stone-200 pb-6">
              <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
                Systems Engineering &amp; Security Tooling
              </div>
              <h1 className="font-serif-editorial text-3xl sm:text-4xl text-stone-900">
                Selected Systems &amp; Engineering Work
              </h1>
              <p className="text-base text-stone-600">
                Commercial products, reference architectures, and host security tooling designed and built by {AUTHOR_PROFILE.name}.
              </p>
            </div>

            <div className="space-y-8">
              {OTHER_PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-4 shadow-2xs"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="text-xs font-mono text-stone-500 uppercase">
                        {proj.category}
                      </span>
                      <h2 className="font-serif-editorial text-2xl text-stone-900 mt-0.5">
                        {proj.title}
                      </h2>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-stone-100 border border-stone-200 text-stone-700">
                      {proj.status}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                    {proj.summary}
                  </p>

                  <ul className="space-y-1.5 text-xs sm:text-sm text-stone-600 pt-1">
                    {proj.architectureHighlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-stone-400">•</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.techStack.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded bg-stone-100 text-stone-700 text-xs font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {proj.id === 'verichron-recover' ? (
                      <button
                        onClick={() => navigate('whitepaper')}
                        className="text-xs font-mono font-medium text-stone-900 underline cursor-pointer"
                      >
                        Open Technical White-Paper →
                      </button>
                    ) : (
                      proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-mono font-medium text-stone-800 underline inline-flex items-center gap-1"
                        >
                          <span>{proj.linkLabel}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-stone-200/80 bg-[#FAF9F6] py-8 px-4 sm:px-6 lg:px-8 mt-16 no-print">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            {AUTHOR_PROFILE.name} • Founder,{' '}
            <a
              href={AUTHOR_PROFILE.website}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-stone-900"
            >
              {AUTHOR_PROFILE.organization}
            </a>
          </div>
          <div className="flex items-center gap-5 font-mono">
            <a
              href={AUTHOR_PROFILE.githubPersonal}
              target="_blank"
              rel="noreferrer"
              className="hover:text-stone-900"
            >
              github.com/lucidityflows
            </a>
            <a
              href={AUTHOR_PROFILE.githubOrg}
              target="_blank"
              rel="noreferrer"
              className="hover:text-stone-900"
            >
              github.com/verichroninc
            </a>
            <a href={`mailto:${AUTHOR_PROFILE.email}`} className="hover:text-stone-900">
              {AUTHOR_PROFILE.email}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
