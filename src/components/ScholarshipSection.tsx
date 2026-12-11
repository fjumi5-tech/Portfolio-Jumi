import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { SCHOLARLY_WORKS, type ScholarlyWork } from '../data/portfolioData';
import { DetailModal } from './DetailModal';

export function ScholarshipSection() {
  const [activeWork, setActiveWork] = useState<ScholarlyWork | null>(null);

  return (
    <section id="scholarship" className="border-t border-outline-variant py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-secondary">
            04. Guides, Manuals &amp; Institutional Frameworks
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-primary sm:text-4xl text-balance">
            Selected Manuals &amp; Policy Documents
          </h2>
          <p className="mt-3 text-base leading-7 text-on-surface-variant">
            Reference handbooks, cataloging standards documentation, and graduate literacy
            syllabi authored for university library teams and academic researchers.
          </p>
        </div>

        <div className="divide-y divide-outline-variant border-y border-outline-variant">
          {SCHOLARLY_WORKS.map((work) => (
            <article
              key={work.id}
              className="grid grid-cols-1 items-center gap-4 py-6 transition-colors duration-150 md:grid-cols-12 md:gap-6"
            >
              <div className="flex items-baseline gap-4 md:col-span-2">
                <span className="font-mono text-sm font-semibold tabular-nums text-gold">
                  {work.index}
                </span>
                <span className="font-mono text-xs tabular-nums text-on-surface-variant">
                  {work.year}
                </span>
              </div>

              <div className="md:col-span-7">
                <p className="font-mono text-xs font-semibold text-secondary">
                  {work.classification} · {work.format}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold leading-snug text-primary sm:text-2xl">
                  {work.title}
                </h3>
              </div>

              <div className="flex md:col-span-3 md:justify-end">
                <button
                  type="button"
                  onClick={() => setActiveWork(work)}
                  className="inline-flex items-center gap-2 rounded-md border border-outline-variant bg-surface-lowest px-4 py-2 text-xs font-bold text-primary transition-colors duration-150 hover:border-gold hover:bg-surface-container whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Read Abstract</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Abstract & Topics Reader Modal */}
      <DetailModal
        isOpen={activeWork !== null}
        onClose={() => setActiveWork(null)}
        title={activeWork?.title ?? ''}
        kicker={
          activeWork
            ? `${activeWork.format} · ${activeWork.year} · ${activeWork.classification}`
            : undefined
        }
      >
        {activeWork && (
          <div className="space-y-6">
            <div>
              <h4 className="font-mono text-xs font-semibold text-on-surface-variant">
                Summary Abstract
              </h4>
              <p className="mt-2 text-base leading-7 text-on-surface">
                {activeWork.abstract}
              </p>
            </div>

            <div className="border-t border-outline-variant pt-5">
              <h4 className="font-mono text-xs font-semibold text-on-surface-variant">
                Covered Domains &amp; Standards
              </h4>
              <p className="mt-2 font-mono text-sm font-semibold text-primary">
                {activeWork.keyTopics.join(' · ')}
              </p>
            </div>
          </div>
        )}
      </DetailModal>
    </section>
  );
}
