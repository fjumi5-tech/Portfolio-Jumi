import { ArrowDownRight, Moon, Sun } from 'lucide-react';
import { HERO_IMAGE } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
}

const KEY_PILLARS = [
  {
    metric: '15+ Years',
    detail: 'University Librarianship & Academic Stewardship',
  },
  {
    metric: 'KOHA & MARC21',
    detail: 'Integrated Catalog & RDA Authority Architecture',
  },
  {
    metric: 'DSpace',
    detail: 'Institutional Repository & Dublin Core Governance',
  },
  {
    metric: 'Research4Life',
    detail: 'Scholarly Discovery & Information Literacy',
  },
];

export function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-10 lg:pb-20"
    >
      {/* Operational Metadata & Reading Mode Bar */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-5">
        <p className="font-mono text-xs font-semibold tracking-wider text-on-surface-variant">
          Senior University Librarian · Information Management · Over 15 Years of Practice
        </p>

        <div
          role="group"
          aria-label="Reading theme mode"
          className="inline-flex items-center gap-1 rounded-md border border-outline-variant bg-surface-low p-1"
        >
          <button
            type="button"
            onClick={() => onToggleTheme('light')}
            aria-pressed={theme === 'light'}
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              theme === 'light'
                ? 'bg-surface-lowest text-primary shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Sun className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Daylight</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleTheme('dark')}
            aria-pressed={theme === 'dark'}
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              theme === 'dark'
                ? 'bg-surface-lowest text-primary shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Moon className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Evening</span>
          </button>
        </div>
      </div>

      {/* 2-Column Editorial Hero Split */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-sm font-bold tracking-wide text-secondary">
            Academic Library Leadership &amp; Digital Stewardship
          </p>

          <h1
            className="mt-3 font-serif font-bold tracking-[-0.02em] text-primary text-balance"
            style={{
              fontSize: 'clamp(2.15rem, 4.1vw, 3.25rem)',
              lineHeight: 1.12,
            }}
          >
            Stewarding Scholarly Archives &amp; Modern Library Systems
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-7 text-on-surface-variant">
            With more than fifteen years in university librarianship, I bridge classical
            bibliographic rigor with resilient open-source infrastructure—uniting KOHA
            cataloging, MARC21 authority control, DSpace institutional repositories,
            Research4Life access, and faculty-integrated information literacy.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('experience')}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-bold text-on-primary transition-colors duration-150 hover:bg-primary-container hover:text-on-primary-container whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Career &amp; Systems</span>
              <ArrowDownRight className="h-4 w-4 text-gold" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('profile')}
              className="inline-flex items-center justify-center rounded-md border border-outline-variant bg-surface-lowest px-5 py-2.5 text-sm font-bold text-primary transition-colors duration-150 hover:bg-surface-container whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Academic Credentials
            </button>
          </div>
        </div>

        <figure className="flex flex-col lg:col-span-5">
          <div className="flex-1 overflow-hidden rounded-lg border border-outline-variant bg-surface-lowest">
            <ResilientImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fallbackTitle="University Research Reading Room"
              className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto"
            />
          </div>
          <figcaption className="mt-2.5 font-serif text-xs italic text-on-surface-variant">
            {HERO_IMAGE.caption}
          </figcaption>
        </figure>
      </div>

      {/* Full-Width 4-Column Summary Strip below Hero Split */}
      <div className="mt-14 grid grid-cols-1 divide-y divide-outline-variant border-y border-outline-variant sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {KEY_PILLARS.map((item, idx) => (
          <div
            key={item.metric}
            className={`py-5 sm:px-6 ${idx === 0 ? 'sm:pl-0' : ''} ${
              idx === KEY_PILLARS.length - 1 ? 'sm:pr-0' : ''
            } ${idx % 2 === 1 ? 'sm:border-l sm:border-outline-variant lg:border-l-0' : ''} ${
              idx >= 2 ? 'sm:border-t sm:border-outline-variant lg:border-t-0' : ''
            }`}
          >
            <p className="font-mono text-base font-semibold tabular-nums text-primary">
              {item.metric}
            </p>
            <p className="mt-1 text-sm leading-5 text-on-surface-variant">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
