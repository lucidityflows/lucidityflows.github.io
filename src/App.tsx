import { useEffect, useState } from 'react';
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
  EDUCATION_SUMMARY,
} from './data/whitepaperData';
import { RecoverSummary } from './components/RecoverSummary';

type ViewMode = 'home' | 'recover' | 'projects';

/**
 * Each view has its own path, so it can be linked to and shared.
 * scripts/prerender-routes.mjs writes a matching index.html for each path at build time.
 */
const ROUTES: Record<ViewMode, { path: string; title: string }> = {
  home: { path: '/', title: 'Robert Torres — Lead Systems Architect & Founder, Verichron Inc.' },
  recover: { path: '/recover/', title: 'Recover — Robert Torres' },
  projects: { path: '/projects/', title: 'Systems & Work — Robert Torres' },
};

const viewFromPath = (pathname: string): ViewMode => {
  const segment = pathname.replace(/^\/+|\/+$/g, '');
  if (segment === 'recover') return 'recover';
  if (segment === 'projects') return 'projects';
  return 'home';
};

export function App() {
  const [view, setView] = useState<ViewMode>(() => viewFromPath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setView(viewFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = ROUTES[view].title;
  }, [view]);

  const navigate = (next: ViewMode) => {
    if (next !== view) {
      window.history.pushState(null, '', ROUTES[next].path);
    }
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
              onClick={() => navigate('recover')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 ${
                view === 'recover'
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/50'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Recover</span>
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
        {view === 'recover' && (
          <RecoverSummary onBackHome={() => navigate('home')} />
        )}

        {view === 'home' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
            {/* Personal Architect Introduction */}
            <section className="space-y-6">
              <div className="text-xs font-mono uppercase tracking-widest text-stone-500">
                Personal Portfolio &amp; Engineering Writing
              </div>

              <h1 className="font-serif-editorial text-3xl sm:text-5xl text-stone-900 leading-[1.18] tracking-tight">
                {AUTHOR_PROFILE.name} is a systems architect and founder building deterministic, evidence-grade software.
              </h1>

              <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-3xl">
                I am the Founder of <strong className="text-stone-900 font-medium">Verichron Inc.</strong>, where our primary focus is preparing our flagship commercial product—<strong>Verichron</strong>, an offline-by-design iOS digital forensics workbench—for its 1.0 release at{' '}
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
                This personal site collects my engineering work and writing, including a summary of <strong className="text-stone-900 font-medium">Recover</strong>, an earlier product I built and chose not to launch.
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

            {/* Professional & Academic Background (Concise Paragraph Summary) */}
            <section className="space-y-3 pt-2">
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

              <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-3xl">
                6+ years of professional software engineering experience building high-compliance SaaS, cryptographic key-management interfaces, and data-intensive distributed systems across enterprise, government, and startup environments—having worked throughout my career with organizations such as{' '}
                <strong className="text-stone-900 font-medium">Tata Consultancy Services (contracted to Apple)</strong>,{' '}
                <strong className="text-stone-900 font-medium">Futurex</strong>,{' '}
                <strong className="text-stone-900 font-medium">KNOWiNK</strong>,{' '}
                <strong className="text-stone-900 font-medium">DoorCast</strong>, and{' '}
                <strong className="text-stone-900 font-medium">Texas Sports Academy</strong>.
              </p>
            </section>

            {/* Recover Summary Card */}
            <section className="rounded-2xl border border-stone-200 bg-white p-7 sm:p-10 shadow-xs space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-stone-500">
                  Earlier project • Not launched
                </span>
                <span className="text-xs font-mono text-stone-500">
                  Code public on GitHub
                </span>
              </div>

              <div className="space-y-3 max-w-2xl">
                <h2 className="font-serif-editorial text-2xl sm:text-3xl text-stone-900 leading-snug">
                  Recover: a multi-tenant debt recovery platform
                </h2>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  Before Verichron, I built Recover: 12 services organized as bounded contexts, a front end for each of its five audiences, identity across agencies with different roles and permissions, contact rules checked on the server at the moment of sending, and a hash-chained audit log built from domain events. It was being built toward a pilot with three small agencies when I decided not to launch it. An account of why I built it, why it stopped and what it taught me, with a technical paper behind it.
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigate('recover')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium transition cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Read the summary</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>

            {/* Verichron paper series (verichroninc.com) */}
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
                  <span>verichroninc.com</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <p className="text-sm text-stone-600 leading-relaxed max-w-3xl">
                I have written a three-part technical paper series on our flagship iOS digital forensics workbench, <strong className="text-stone-900 font-medium">Verichron</strong>, on the product site:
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
                          onClick={() => navigate('recover')}
                          className="text-xs font-mono text-stone-900 underline hover:text-stone-600 cursor-pointer"
                        >
                          Read summary →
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
                Commercial products, earlier systems, and host security tooling designed and built by {AUTHOR_PROFILE.name}.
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
                        onClick={() => navigate('recover')}
                        className="text-xs font-mono font-medium text-stone-900 underline cursor-pointer"
                      >
                        Read summary →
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
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono">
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
