import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ARCHIVAL_SHOWCASE,
  CREDENTIALS_LIST,
  PORTRAIT_IMAGE,
  type ArchivalShowcaseItem,
} from '../data/portfolioData';
import { DetailModal } from './DetailModal';
import { ResilientImage } from './ResilientImage';

export function ProfileSection() {
  const [selectedShowcase, setSelectedShowcase] =
    useState<ArchivalShowcaseItem | null>(null);

  return (
    <section
      id="profile"
      className="border-t border-outline-variant bg-surface-low/60 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-2">
          <p className="font-mono text-xs font-semibold tracking-wider text-secondary">
            01. Scholarly Profile &amp; Philosophy
          </p>
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-primary sm:text-4xl text-balance">
            Balancing Archival Permanence with Open Discovery
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Portrait + Verified Credentials Definition List */}
          <div className="lg:col-span-4">
            <figure className="overflow-hidden rounded-lg border border-outline-variant bg-white">
              <ResilientImage
                src={PORTRAIT_IMAGE.src}
                alt={PORTRAIT_IMAGE.alt}
                fallbackTitle="Jumi — Senior University Librarian"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </figure>
            <p className="mt-2.5 font-serif text-xs italic text-on-surface-variant">
              {PORTRAIT_IMAGE.caption}
            </p>

            <div className="mt-8 rounded-lg border border-outline-variant bg-surface-lowest p-6">
              <h3 className="font-serif text-xl font-semibold text-primary">
                Academic Credentials
              </h3>
              <dl className="mt-4 divide-y divide-outline-variant">
                {CREDENTIALS_LIST.map((cred) => (
                  <div key={cred.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="font-mono text-xs font-semibold text-on-surface-variant">
                      {cred.label}
                    </dt>
                    <dd className="mt-1 text-sm font-bold leading-5 text-on-surface">
                      {cred.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Curatorial Essay, Hairline Pull Quote, & Visual Practice Cards */}
          <div className="lg:col-span-8">
            <div className="max-w-prose space-y-5 text-base leading-7 text-on-surface sm:text-lg sm:leading-8">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-primary">
                A university library is simultaneously a custodian of scholarly heritage and
                an evolving engine for inquiry. Over fifteen years of academic service, my
                work has focused on ensuring that physical collections, institutional
                repositories, and licensed research portals operate as a single coherent
                knowledge ecosystem for students and faculty.
              </p>

              <p className="text-on-surface-variant">
                Whether designing MARC21 authority frameworks inside KOHA, curating thesis
                preservation pipelines in DSpace, or guiding postgraduate cohorts through
                Research4Life literature discovery, effective librarianship rests on quiet
                precision: clean metadata today guarantees discoverability decades from now.
              </p>
            </div>

            {/* Pull Quote bounded by subtle horizontal hairlines (zero thick left bar) */}
            <blockquote className="my-10 border-y border-outline-variant py-6">
              <p className="font-serif text-2xl italic leading-relaxed text-primary">
                “Classification is never merely administrative; clear bibliographic
                structure is the quiet infrastructure that turns scattered holdings into
                retrievable scholarship.”
              </p>
              <footer className="mt-3 font-mono text-xs font-semibold tracking-wider text-secondary">
                Jumi · Academic Library Practice Statement
              </footer>
            </blockquote>

            {/* Two Archival Showcase Cards (Single-Level Elevation, Clickable Lightbox) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {ARCHIVAL_SHOWCASE.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedShowcase(item)}
                  className="group flex flex-col overflow-hidden rounded-lg border border-outline-variant bg-surface-lowest text-left transition-all duration-150 hover:border-gold hover:shadow-sm cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-outline-variant bg-surface-container">
                    <ResilientImage
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="font-mono text-xs font-semibold text-secondary">
                        {item.subtitle}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl font-semibold text-primary">
                        {item.title}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary group-hover:underline underline-offset-4 decoration-gold">
                      <span>Inspect Practice Notes</span>
                      <ArrowUpRight className="h-4 w-4 text-gold" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Archival Practice Detail Lightbox Modal */}
      <DetailModal
        isOpen={selectedShowcase !== null}
        onClose={() => setSelectedShowcase(null)}
        title={selectedShowcase?.title ?? ''}
        kicker={selectedShowcase?.subtitle}
      >
        {selectedShowcase && (
          <div className="space-y-6">
            <div className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container">
              <ResilientImage
                src={selectedShowcase.imageSrc}
                alt={selectedShowcase.imageAlt}
                fallbackTitle={selectedShowcase.title}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <p className="font-serif text-xs italic text-on-surface-variant">
              {selectedShowcase.caption}
            </p>
            <p className="text-base leading-7 text-on-surface">
              {selectedShowcase.description}
            </p>
            <dl className="divide-y divide-outline-variant border-t border-outline-variant pt-2">
              {selectedShowcase.metadata.map((meta) => (
                <div
                  key={meta.label}
                  className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="font-mono text-xs font-semibold text-on-surface-variant">
                    {meta.label}
                  </dt>
                  <dd className="text-sm font-bold text-on-surface sm:col-span-2">
                    {meta.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </DetailModal>
    </section>
  );
}
