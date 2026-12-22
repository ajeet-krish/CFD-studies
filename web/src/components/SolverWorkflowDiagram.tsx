import React from 'react';
import { ArrowDown } from 'lucide-react';

interface WorkflowStage {
  kicker: string;
  title: string;
  detail: string;
  artifact: string;
}

const STAGES: WorkflowStage[] = [
  {
    kicker: 'Geometry',
    title: 'CAD or mesh',
    detail: 'Watertight STL, STEP or B-rep geometry becomes a solver mesh or voxelized solid.',
    artifact: 'STL | MSH 2.2 | .su2',
  },
  {
    kicker: 'Preflight',
    title: 'Check and plan',
    detail: 'Schema, boundary conditions, units, budget and resource estimate are resolved before compute.',
    artifact: 'job.json + plan_hash',
  },
  {
    kicker: 'Compute',
    title: 'Approve and solve',
    detail: 'The approved plan runs on GPU LBM, 2D RANS, steady/CHT FVM or compressible FVM.',
    artifact: 'result.json + checkpoint.bin',
  },
  {
    kicker: 'Evidence',
    title: 'Verify and report',
    detail: 'Verification verdict, diagnostics, plots and provenance are written into the run directory.',
    artifact: 'report.html + PNG plots',
  },
  {
    kicker: 'Handoff',
    title: 'Export to FEA',
    detail: 'Surface pressure, traction, temperature or heat flux leaves as an SI-unit manifest.',
    artifact: 'fsi-cht-exchange-v1 to CrucibleFEA',
  },
];

export const SolverWorkflowDiagram: React.FC = () => (
  <figure className="rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] p-4 sm:p-5">
    <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
      <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-blueprint)]">
        Workflow blueprint
      </div>
      <div className="font-sans-ui text-xs text-[var(--ink-muted)]">
        One approved plan, reproducible artifacts, one exchange bundle
      </div>
    </div>

    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute left-[8%] right-[8%] top-4 hidden h-px bg-[var(--rule-hairline)] lg:block"
      />
      <ol className="relative grid gap-5 lg:grid-cols-5 lg:gap-3">
        {STAGES.map((stage, index) => (
          <li key={stage.kicker} className="relative flex flex-col">
            <div className="flex items-center gap-2">
              <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--accent-blueprint)] bg-[var(--bg-canvas)] font-mono text-[11px] font-semibold text-[var(--accent-blueprint)]">
                {index + 1}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                {stage.kicker}
              </span>
            </div>
            <div className="mt-3 flex-1 rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-canvas)] p-3">
              <h3 className="font-serif-body text-sm font-semibold text-[var(--ink-primary)]">
                {stage.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {stage.detail}
              </p>
              <div className="mt-3 border-t border-[var(--rule-hairline)] pt-2 font-mono text-[10px] leading-relaxed text-[var(--ink-muted)]">
                {stage.artifact}
              </div>
            </div>
            {index < STAGES.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute -bottom-[18px] left-1/2 -translate-x-1/2 text-[var(--accent-blueprint)] lg:hidden"
              >
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>

    <figcaption className="mt-4 border-t border-[var(--rule-hairline)] pt-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
      The workflow separates inspection, planning and compute. A run starts only after the printed plan
      hash is approved, so the run record shows exactly what was solved.
    </figcaption>
  </figure>
);
