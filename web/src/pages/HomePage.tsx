import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { CASE_STUDIES, FEATURED_CASES } from '../lib/caseStudies';

const PROOF_POINTS = [
  {
    value: 'Pure Rust',
    label: 'Solver and CLI',
    detail: 'One language from geometry checks to reports',
  },
  {
    value: '4',
    label: 'Solver paths',
    detail: 'GPU LBM, 2D RANS, steady/CHT and compressible FVM',
  },
  {
    value: String(CASE_STUDIES.length),
    label: 'Hardware studies',
    detail: 'Space, motorsport, propulsion and robotics',
  },
  {
    value: '3',
    label: 'Validation tracks',
    detail: '2D, 3D and compressible benchmark suites',
  },
];

const SITE_GUIDE = [
  {
    label: 'Product',
    title: 'Read the solver breakdown',
    description:
      'What VortexCFD is, how a study runs end to end, solver engines, numerical safeguards and scope limits.',
    path: '/solver',
    action: 'Explore the solver',
  },
  {
    label: 'Applications',
    title: 'Browse the hardware studies',
    description:
      'Eleven 3D case studies spanning re-entry, intakes, motorsport aero, propulsion and robotics cooling.',
    path: '/case-studies',
    action: 'Open case studies',
  },
  {
    label: 'Evidence',
    title: 'Check the validation record',
    description:
      'Published-reference benchmarks, CPU/GPU parity checks and the consolidated V&V scorecard.',
    path: '/validation',
    action: 'Review validation',
  },
];

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-14">
      <section className="border-b border-[var(--rule-strong)] pb-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
              <span className="text-[var(--accent-blueprint)]">VortexCFD Studies</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--rule-hairline)]" />
              <span>CFD case studies and validation</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--rule-hairline)]" />
              <span>Pinned v0.1.0</span>
            </div>

            <h1 className="max-w-[20ch] font-serif-body text-4xl sm:text-5xl font-semibold leading-[1.05] tracking-tight text-[var(--ink-primary)] text-balance">
              VortexCFD: from 3D CAD to verified flow physics
            </h1>

            <p className="mt-5 max-w-[62ch] font-serif-body text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
              Before an aerospace, motorsport or robotics team commits a part to a tunnel test or a build,
              it needs to know how air will move around it, where pressure will load it and whether the
              solver can be trusted. VortexCFD is a pure-Rust CFD solver that carries a study from geometry
              and meshing through approved GPU or CPU compute, verification and surface export into
              CrucibleFEA structural analysis.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/solver"
                className="inline-flex items-center gap-2 rounded-[2px] border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2.5 font-sans-ui text-sm font-medium text-[var(--bg-canvas)] transition hover:border-[var(--accent-blueprint)] hover:bg-[var(--accent-blueprint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blueprint)]"
              >
                Explore the solver
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <a
                href="https://github.com/ajeet-krish/vortex-cfd"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] px-4 py-2.5 font-sans-ui text-sm font-medium text-[var(--ink-primary)] transition hover:border-[var(--accent-blueprint)] hover:text-[var(--accent-blueprint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blueprint)]"
              >
                <Github className="h-4 w-4" strokeWidth={1.5} />
                Solver repository
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-[var(--ink-muted)]">
              <Link to="/case-studies" className="inline-flex items-center gap-1 hover:text-[var(--accent-blueprint)]">
                Browse {CASE_STUDIES.length} case studies
                <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
              </Link>
              <Link to="/validation" className="inline-flex items-center gap-1 hover:text-[var(--accent-blueprint)]">
                See validation results
                <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
              </Link>
              <span>vortex-cfd v0.1.0 | commit 294913d</span>
            </div>
          </div>

          <figure className="rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] p-3">
            <div className="overflow-hidden rounded-[2px] border border-[var(--rule-hairline)] bg-[#0f172a]">
              <img
                src="./assets/gt_wing_fsi/gt_wing_split_hero_v4.png"
                alt="GT swan-neck rear wing coupled CFD and structural analysis"
                className="block w-full aspect-[16/9] object-cover"
              />
            </div>
            <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--rule-hairline)] pt-2.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-blueprint)]">
                CH. 11 | Coupled one-way FSI
              </span>
              <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                340.4 N | tip 0.62 mm
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        aria-label="VortexCFD at a glance"
        className="grid grid-cols-2 gap-px border border-[var(--rule-hairline)] bg-[var(--rule-hairline)] md:grid-cols-4"
      >
        {PROOF_POINTS.map((item) => (
          <div key={item.label} className="bg-[var(--bg-plate)] p-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
              {item.label}
            </div>
            <div className="mt-1.5 font-serif-body text-2xl sm:text-3xl font-semibold leading-tight text-[var(--ink-primary)]">
              {item.value}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">{item.detail}</p>
          </div>
        ))}
      </section>

      <section>
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-blueprint)]">
              Site guide
            </div>
            <h2 className="mt-1 font-serif-body text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
              Three ways into the work
            </h2>
          </div>
          <p className="max-w-[52ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
            Start with the product explanation, jump to an application, or audit the evidence first.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {SITE_GUIDE.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="group flex flex-col rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] p-4 transition hover:border-[var(--accent-blueprint)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-blueprint)]">
                  {item.label}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[var(--ink-muted)] transition group-hover:text-[var(--accent-blueprint)]"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="mt-2 font-serif-body text-lg font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-blueprint)]">
                {item.title}
              </h3>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {item.description}
              </p>
              <span className="mt-4 font-mono text-[11px] text-[var(--accent-blueprint)]">{item.action}</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-blueprint)]">
              Selected hardware studies
            </div>
            <h2 className="mt-1 font-serif-body text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
              Three studies, three kinds of flow
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Compressible FVM, internal-flow LBM and coupled aero-structural analysis across real CAD.
            </p>
          </div>
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent-blueprint)] hover:underline"
          >
            All {CASE_STUDIES.length} case studies
            <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {FEATURED_CASES.map((study) => (
            <Link
              key={study.path}
              to={study.path}
              className="group flex flex-col overflow-hidden rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] transition hover:border-[var(--accent-blueprint)]"
            >
              <div className="flex h-48 items-center justify-center border-b border-[var(--rule-hairline)] bg-[var(--bg-plate)] p-2">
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

      <section className="border-y-2 border-[var(--rule-strong)] py-8">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-blueprint)]">
              Validation first
            </div>
            <h2 className="mt-1 font-serif-body text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
              Accuracy is part of the case for the solver
            </h2>
            <p className="mt-3 max-w-[52ch] font-serif-body text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
              Before the hardware studies, the solver is checked against published and analytical flows:
              Ghia cavity profiles, cylinder drag, separated steps, orifice contraction, sphere drag,
              the Ahmed body, the Sod shock tube and a Mach 2.0 bow shock.
            </p>
            <Link
              to="/validation"
              className="mt-4 inline-flex items-center gap-2 rounded-[2px] border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-3.5 py-2 font-sans-ui text-xs font-medium text-[var(--bg-canvas)] transition hover:border-[var(--accent-blueprint)] hover:bg-[var(--accent-blueprint)]"
            >
              Open validation hub
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <figure className="rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] p-3">
            <img
              src="./assets/images/vv_master_scorecard.png"
              alt="VortexCFD Master V&V Accuracy Scorecard across 2D and 3D benchmarks"
              loading="lazy"
              className="block h-auto w-full rounded-[2px]"
            />
            <figcaption className="mt-3 border-t border-[var(--rule-hairline)] pt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
              <span className="mr-2 font-mono font-semibold text-[var(--ink-primary)]">FIG 0.1</span>
              Master V&V Accuracy Scorecard across Tier 1 (2D) and Tier 2 (3D) benchmarks.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="rounded-[2px] bg-[var(--ink-primary)] px-5 py-7 text-[var(--bg-canvas)] sm:px-8 sm:py-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[62ch]">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-blueprint)]">
              Lean product repository
            </div>
            <h2 className="mt-2 font-serif-body text-2xl sm:text-3xl font-semibold leading-tight">
              The solver stays separate. The evidence lives here.
            </h2>
            <p className="mt-3 font-serif-body text-sm sm:text-base leading-relaxed opacity-85">
              VortexCFD source, CLI contract, benchmarks and release notes live in ajeet-krish/vortex-cfd.
              This site holds the applications, figures and validation record pinned to v0.1.0
              (commit 294913d), with CrucibleFEA surface exchange for structural follow-on work.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/ajeet-krish/vortex-cfd"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-[2px] bg-[var(--bg-canvas)] px-4 py-2.5 font-sans-ui text-sm font-medium text-[var(--ink-primary)] transition hover:bg-[var(--accent-blueprint)] hover:text-white"
            >
              Open solver repo
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href="https://github.com/ajeet-krish/vortex-cfd#60-second-quickstart-demo"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-[2px] border border-[var(--bg-canvas)]/30 px-4 py-2.5 font-sans-ui text-sm font-medium text-[var(--bg-canvas)] transition hover:border-[var(--bg-canvas)]"
            >
              Quickstart
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
