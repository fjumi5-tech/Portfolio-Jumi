import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LIBRARY_SYSTEMS, type LibrarySystem } from '../data/portfolioData';
import { DetailModal } from './DetailModal';

type DomainFilter = 'all' | 'cataloging' | 'repository' | 'literacy';

const DOMAIN_TABS: { id: DomainFilter; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'cataloging', label: 'Cataloging & Metadata' },
  { id: 'repository', label: 'Digital Repositories' },
  { id: 'literacy', label: 'Research & Literacy' },
];

export function SystemsSection() {
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [selectedSystem, setSelectedSystem] = useState<LibrarySystem | null>(null);

  const visibleSystems = LIBRARY_SYSTEMS.filter((item) =>
    domainFilter === 'all' ? true : item.domain === domainFilter
  );

  return (
    <section
      id="systems"
      className="border-t border-outline-variant bg-surface-low/60 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-secondary">
              03. Core Competencies &amp; Platforms
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-primary sm:text-4xl text-balance">
              Library Systems, Metadata &amp; Discovery
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter library systems by domain"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-md border border-outline-variant bg-surface-lowest p-1"
          >
            {DOMAIN_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDomainFilter(tab.id)}
                aria-pressed={domainFilter === tab.id}
                className={`rounded px-3 py-1.5 text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  domainFilter === tab.id
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleSystems.map((system) => (
            <button
              key={system.id}
              type="button"
              onClick={() => setSelectedSystem(system)}
              className="group flex flex-col justify-between rounded-lg border border-outline-variant bg-surface-lowest p-6 text-left transition-all duration-150 hover:border-gold hover:shadow-sm cursor-pointer"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-secondary">
                  {system.domainLabel} · {system.platformOrStandard}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-primary">
                  {system.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                  {system.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-outline-variant pt-4">
                <p className="font-mono text-xs text-on-surface-variant">
                  {system.standardsSupported.join(' · ')}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-primary group-hover:underline underline-offset-4 decoration-gold">
                  <span>Inspect Technical Practice</span>
                  <ArrowUpRight className="h-4 w-4 text-gold" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* System Technical Specification Modal */}
      <DetailModal
        isOpen={selectedSystem !== null}
        onClose={() => setSelectedSystem(null)}
        title={selectedSystem?.title ?? ''}
        kicker={
          selectedSystem
            ? `${selectedSystem.domainLabel} · ${selectedSystem.platformOrStandard}`
            : undefined
        }
      >
        {selectedSystem && (
          <div className="space-y-6">
            <p className="text-base leading-7 text-on-surface">
              {selectedSystem.summary}
            </p>

            <div>
              <h4 className="font-serif text-lg font-semibold text-primary">
                Operational Workflows
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-6 text-on-surface-variant">
                {selectedSystem.workflows.map((flow) => (
                  <li key={flow} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1 w-3 shrink-0 bg-gold"
                    />
                    <span>{flow}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-outline-variant pt-5">
              <h4 className="font-serif text-lg font-semibold text-primary">
                Standards &amp; Protocols
              </h4>
              <p className="mt-2 font-mono text-sm font-semibold text-secondary">
                {selectedSystem.standardsSupported.join(' / ')}
              </p>
            </div>

            <div className="rounded-md border border-outline-variant bg-surface-low p-4">
              <p className="font-mono text-xs font-semibold text-on-surface-variant">
                Institutional Value
              </p>
              <p className="mt-1.5 text-sm leading-6 text-on-surface">
                {selectedSystem.institutionalOutcome}
              </p>
            </div>
          </div>
        )}
      </DetailModal>
    </section>
  );
}
