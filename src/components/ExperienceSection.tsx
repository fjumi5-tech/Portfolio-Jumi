import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CAREER_APPOINTMENTS } from '../data/portfolioData';

type FilterType = 'all' | 'systems' | 'instruction';

const FILTER_TABS: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All Appointments' },
  { id: 'systems', label: 'Systems & Digital' },
  { id: 'instruction', label: 'Instruction & Reference' },
];

export function ExperienceSection() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'senior-university-librarian': true,
    'systems-repository-librarian': true,
    'reference-literacy-librarian': true,
  });

  const filteredAppointments = CAREER_APPOINTMENTS.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="border-t border-outline-variant py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-secondary">
              02. Career Chronology
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-primary sm:text-4xl text-balance">
              Academic Appointments &amp; Stewardship
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter career appointments"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-md border border-outline-variant bg-surface-low p-1"
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                aria-pressed={filter === tab.id}
                className={`rounded px-3 py-1.5 text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-surface-lowest text-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {filteredAppointments.map((appointment) => {
            const isExpanded = Boolean(expandedIds[appointment.id]);
            return (
              <article
                key={appointment.id}
                className="rounded-lg border border-outline-variant bg-surface-lowest p-6 transition-colors duration-150 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                  {/* Chronology Metadata Column */}
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-xs bg-gold"
                      />
                      <time className="font-mono text-sm font-semibold tabular-nums text-primary">
                        {appointment.period}
                      </time>
                    </div>
                    <p className="mt-2 text-sm font-bold text-on-surface">
                      {appointment.division}
                    </p>
                    <p className="mt-3 font-mono text-xs text-on-surface-variant">
                      {appointment.standards}
                    </p>
                  </div>

                  {/* Role & Deliverables Column */}
                  <div className="lg:col-span-8">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif text-2xl font-semibold leading-snug text-primary">
                        {appointment.role}
                      </h3>
                      <button
                        type="button"
                        onClick={() => toggleExpand(appointment.id)}
                        aria-expanded={isExpanded}
                        aria-label={
                          isExpanded
                            ? `Collapse responsibilities for ${appointment.role}`
                            : `Expand responsibilities for ${appointment.role}`
                        }
                        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-outline-variant bg-surface px-3 text-xs font-bold text-primary transition-colors duration-150 hover:bg-surface-container whitespace-nowrap cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Notes' : 'Responsibilities'}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <p className="mt-3 text-base leading-7 text-on-surface-variant">
                      {appointment.summary}
                    </p>

                    {isExpanded && (
                      <ul className="mt-5 space-y-2.5 border-t border-outline-variant pt-5 text-sm leading-6 text-on-surface">
                        {appointment.deliverables.map((line) => (
                          <li key={line} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1 w-3 shrink-0 bg-gold"
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
