import React, { useMemo } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { marked } from 'marked';
import briefMarkdown from '../../content/recover-white-paper/RECOVER-IN-BRIEF.md?raw';
import { AUTHOR_PROFILE } from '../data/whitepaperData';

interface RecoverSummaryProps {
  onBackHome?: () => void;
}

const FULL_PAPER_PDF = './recover-white-paper.pdf';
const FULL_PAPER_GITHUB =
  'https://github.com/lucidityflows/lucidityflows.github.io/blob/main/content/recover-white-paper/WHITE-PAPER.md';

/**
 * The Recover page renders the short version of the paper from its Markdown source,
 * so the page and content/recover-white-paper/RECOVER-IN-BRIEF.md never drift apart.
 * The Markdown is a file in this repository, bundled at build time; it is not user input.
 */
export const RecoverSummary: React.FC<RecoverSummaryProps> = ({ onBackHome }) => {
  const html = useMemo(() => marked.parse(briefMarkdown, { async: false }) as string, []);

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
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

      <div className="recover-brief" dangerouslySetInnerHTML={{ __html: html }} />

      <section className="rounded-xl bg-stone-100 border border-stone-200 p-6 no-print">
        <div className="flex flex-wrap gap-3">
          <a
            href={FULL_PAPER_PDF}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium transition"
          >
            <span>Read the full paper (PDF)</span>
          </a>
          <a
            href={FULL_PAPER_GITHUB}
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
