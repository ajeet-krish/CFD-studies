import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CASE_DOMAINS, CASE_STUDIES } from '../lib/caseStudies';
import { MonographChapter } from '../components/ReportPrimitives';

export const CaseStudiesPage: React.FC = () => {
  return (
    <MonographChapter
      chapterLabel="Case Studies Index"
      title="Eleven hardware studies across four engineering domains"
      lead="Every study starts from a watertight 3D CAD or STL model, runs through a VortexCFD solver path on Metal GPU or CPU, and publishes the geometry, flow visualization, measured metrics and verification context. Browse by domain, then open a chapter for the full report."
    >
      <div className="space-y-12">
        {CASE_DOMAINS.map((domain) => {
          const studies = CASE_STUDIES.filter((study) => study.domain === domain.id);
          return (
            <section key={domain.id} id={domain.id} className="space-y-4">
              <div className="flex flex-col gap-2 border-b border-[var(--rule-hairline)] pb-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-blueprint)]">
                    {String(studies.length).padStart(2, '0')} studies
                  </div>
                  <h2 className="mt-1 font-serif-body text-2xl font-semibold text-[var(--ink-primary)]">
                    {domain.label}
                  </h2>
                  <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {domain.summary}
                  </p>
                </div>
                <div className="font-mono text-[10px] text-[var(--ink-muted)]">
                  Chapters {studies.map((study) => study.chapter).join(', ')}
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {studies.map((study) => (
                  <Link
                    key={study.path}
                    to={study.path}
                    className="group flex flex-col overflow-hidden rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] transition hover:border-[var(--accent-blueprint)]"
                  >
                    <div className="flex h-52 items-center justify-center border-b border-[var(--rule-hairline)] bg-[var(--bg-plate)] p-2">
                      <img
                        src={study.image}
                        alt={study.imageAlt}
                        loading="lazy"
                        className="max-h-full w-full object-contain"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-blueprint)]">
                          CH. {study.chapter} | {study.tag}
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition group-hover:text-[var(--accent-blueprint)]"
                          strokeWidth={1.5}
                        />
                      </div>
                      <h3 className="font-serif-body text-lg font-semibold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent-blueprint)]">
                        {study.title}
                      </h3>
                      <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {study.summary}
                      </p>
                      <div className="mt-3 border-t border-[var(--rule-hairline)] pt-2.5 font-mono text-[11px] tabular-nums text-[var(--ink-primary)]">
                        {study.metrics}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </MonographChapter>
  );
};
