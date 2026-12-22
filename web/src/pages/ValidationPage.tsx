import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  BooktabsTable,
  MarginNote,
  MonographChapter,
  ReportSection,
  StaticFigure,
} from '../components/ReportPrimitives';
import { VALIDATION_ROWS, VALIDATION_TRACKS } from '../lib/validationData';

export const ValidationPage: React.FC = () => {
  return (
    <MonographChapter
      chapterLabel="Validation and Verification"
      title="What the solver gets right, and how we know"
      lead="A CFD result is only useful when the solver has been tested against flows with known answers. This page gathers the VortexCFD verification record: three benchmark tracks, the master accuracy scorecard and the recorded measurement table behind the case studies."
    >
      <ReportSection number="01" title="Master V&V Accuracy Scorecard">
        <MarginNote label="Reading the scorecard">
          Lower bars mean closer agreement with the published or analytical reference. Tier 1 covers 2D
          incompressible benchmarks; Tier 2 covers 3D incompressible benchmarks.
        </MarginNote>
        <p>
          The scorecard records relative discrepancy against the reference for each benchmark that has one.
          It is a summary, not a replacement for the individual chapters: each detail page states the grid,
          solver path, reference source and measured value.
        </p>
      </ReportSection>

      <StaticFigure
        src="./assets/images/vv_master_scorecard.png"
        alt="VortexCFD Master V&V Accuracy Scorecard across 2D and 3D benchmarks"
        figureNumber="FIG V.1"
        caption="Master V&V Accuracy Scorecard across Tier 1 (2D) and Tier 2 (3D) incompressible benchmarks."
      />

      <div className="-mt-4 font-mono text-[11px]">
        <a
          href="./assets/images/vv_master_scorecard.png"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-[var(--accent-blueprint)] hover:underline"
        >
          Open full-size scorecard
          <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
        </a>
      </div>

      <ReportSection number="02" title="Three verification tracks">
        <p>
          The benchmark suite is split by physics and numerical method. Start with the track that matches
          the solver path you care about, then open the chapter for the full figures and tables.
        </p>
      </ReportSection>

      <div className="grid gap-4 md:grid-cols-3">
        {VALIDATION_TRACKS.map((track) => (
          <article
            key={track.path}
            className="flex flex-col rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-blueprint)]">
                {track.tier} | CH. {track.chapter}
              </span>
            </div>
            <h3 className="mt-1.5 font-serif-body text-lg font-semibold leading-snug text-[var(--ink-primary)]">
              {track.title}
            </h3>
            <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {track.summary}
            </p>
            <div className="mt-3 border-t border-[var(--rule-hairline)] pt-2 font-mono text-[10px] leading-relaxed text-[var(--ink-muted)]">
              {track.detail}
            </div>
            <div className="mt-2 font-mono text-[11px] leading-relaxed text-[var(--ink-primary)]">
              {track.metrics.split(' | ').map((metric) => (
                <div key={metric}>{metric}</div>
              ))}
            </div>
            <Link
              to={track.path}
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent-blueprint)] hover:underline"
            >
              Read chapter {track.chapter}
              <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
            </Link>
          </article>
        ))}
      </div>

      <ReportSection number="03" title="Consolidated benchmark record">
        <p>
          The table below collects the recorded benchmark checks from the three track pages. Grid sizes,
          runtimes and measured values are reproduced from the study record and the benchmark tables.
        </p>
      </ReportSection>

      <BooktabsTable
        tableNumber="Table V.1"
        caption="Recorded benchmark checks across 2D incompressible, 3D incompressible and 3D compressible verification."
        columns={[
          { key: 'tier', header: 'Track', mono: true },
          { key: 'benchmark', header: 'Benchmark' },
          { key: 'setup', header: 'Setup', mono: true },
          { key: 'result', header: 'Recorded result', mono: true },
          { key: 'source', header: 'Source', align: 'right' },
        ]}
        rows={VALIDATION_ROWS.map((row) => ({
          ...row,
          source: (
            <Link
              to={
                row.source === 'CH. 12'
                  ? '/benchmarks-2d'
                  : row.source === 'CH. 13'
                    ? '/benchmarks-3d'
                    : '/benchmarks-compressible'
              }
              className="text-[var(--accent-blueprint)] hover:underline"
            >
              {row.source}
            </Link>
          ),
        }))}
      />

      <ReportSection number="04" title="Method, provenance and scope">
        <MarginNote label="Pinned study release">
          vortex-cfd v0.1.0 at source commit 294913d, recorded in solver_version.json.
        </MarginNote>
        <p>
          Benchmarks compare solver output against published or analytical references where available, and
          against internal consistency checks such as CPU/GPU parity where a second implementation exists.
          Application-specific checks, such as bow-shock stand-off and FSI load conservation, stay with
          their case studies in the case-study chapters.
        </p>
        <p>
          Reported runtimes preserve provenance for the tested machine and configuration. They are not
          portable performance guarantees. The verification record here is pinned to the v0.1.0 study
          snapshot; the product repository carries the active CLI contract, verification suite and release
          notes.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--rule-hairline)] pt-4 font-mono text-[11px]">
          <a
            href="./assets/data/metrics_summary.json"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[var(--accent-blueprint)] hover:underline"
          >
            Recorded metrics summary (JSON)
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
          </a>
          <a
            href="https://github.com/ajeet-krish/vortex-cfd#solver-capabilities-benchmarks-vv"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[var(--accent-blueprint)] hover:underline"
          >
            Product verification suite
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
          </a>
          <Link to="/case-studies" className="inline-flex items-center gap-1 text-[var(--accent-blueprint)] hover:underline">
            Browse case studies
            <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
          </Link>
        </div>
      </ReportSection>
    </MonographChapter>
  );
};
