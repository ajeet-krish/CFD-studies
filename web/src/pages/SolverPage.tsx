import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import {
  BooktabsTable,
  MarginNote,
  MonographChapter,
  ReportSection,
} from '../components/ReportPrimitives';
import { SolverWorkflowDiagram } from '../components/SolverWorkflowDiagram';

const primaryActionClass =
  'inline-flex items-center gap-2 rounded-[2px] border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-3.5 py-2 font-sans-ui text-xs font-medium text-[var(--bg-canvas)] transition hover:border-[var(--accent-blueprint)] hover:bg-[var(--accent-blueprint)]';

const secondaryActionClass =
  'inline-flex items-center gap-2 rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] px-3.5 py-2 font-sans-ui text-xs font-medium text-[var(--ink-primary)] transition hover:border-[var(--accent-blueprint)] hover:text-[var(--accent-blueprint)]';

const repoLinks = [
  {
    label: 'Solver repository',
    href: 'https://github.com/ajeet-krish/vortex-cfd',
    detail: 'Source, README, schemas and releases',
  },
  {
    label: 'Quickstart',
    href: 'https://github.com/ajeet-krish/vortex-cfd#60-second-quickstart-demo',
    detail: 'Build, doctor, check, plan and run',
  },
  {
    label: 'Agent usage',
    href: 'https://github.com/ajeet-krish/vortex-cfd/blob/main/docs/AGENT_USAGE.md',
    detail: 'The reviewable job and approval loop',
  },
  {
    label: 'CLI contract',
    href: 'https://github.com/ajeet-krish/vortex-cfd/blob/main/docs/sim-contract-v2.md',
    detail: 'Shared verbs, exit codes and schemas',
  },
  {
    label: 'FSI and CHT exchange',
    href: 'https://github.com/ajeet-krish/vortex-cfd/blob/main/docs/fsi-cht-exchange-v1.md',
    detail: 'SI surface manifest for CrucibleFEA',
  },
  {
    label: 'Hardware budget',
    href: 'https://github.com/ajeet-krish/vortex-cfd/blob/main/docs/HARDWARE_BUDGET.md',
    detail: 'Pacing, memory model and polite defaults',
  },
];

export const SolverPage: React.FC = () => {
  return (
    <MonographChapter
      chapterLabel="VortexCFD | Solver Breakdown"
      title="A pure-Rust CFD solver built for inspectable engineering runs"
      lead="VortexCFD carries a flow study from CAD or mesh geometry through approved GPU or CPU compute to verification, reports and surface export for structural analysis. This breakdown explains what the product does, how the pieces fit and where the evidence stops."
      actions={
        <>
          <a
            href="https://github.com/ajeet-krish/vortex-cfd"
            target="_blank"
            rel="noreferrer"
            className={primaryActionClass}
          >
            <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
            Open solver repo
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
          <a
            href="https://github.com/ajeet-krish/vortex-cfd#60-second-quickstart-demo"
            target="_blank"
            rel="noreferrer"
            className={secondaryActionClass}
          >
            Quickstart guide
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
          <Link to="/validation" className={secondaryActionClass}>
            Validation record
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </>
      }
    >
      <ReportSection number="01" title="What VortexCFD is">
        <MarginNote label="Pinned study release">
          v0.1.0 at commit 294913d. The solver repo can move ahead independently of this study archive.
        </MarginNote>
        <p>
          VortexCFD is a pure-Rust CFD solver and command line tool. It is built for studies that have to
          be inspectable: a run starts from an explicit job, resolves a resource budget, prints a plan
          hash, waits for approval and then writes solver outputs, verification evidence and reports into
          a run directory.
        </p>
        <p>
          In this portfolio, VortexCFD is the flow solver. The studies repository holds the CAD geometry,
          application data and published reports. CrucibleFEA handles structural and thermal follow-on
          analysis through a neutral SI-unit surface exchange.
        </p>
      </ReportSection>

      <BooktabsTable
        tableNumber="Table 1.1"
        caption="VortexCFD at a glance."
        columns={[
          { key: 'item', header: 'Aspect' },
          { key: 'detail', header: 'Detail' },
        ]}
        rows={[
          { item: 'Language and packaging', detail: 'Rust workspace with the vortex CLI binary' },
          {
            item: 'Study snapshot',
            detail: 'vortex-cfd v0.1.0 at source commit 294913d',
          },
          {
            item: 'Flow paths',
            detail: 'GPU/CPU LBM, unstructured 2D RANS, steady and CHT FVM, 3D compressible FVM',
          },
          {
            item: 'Coupling',
            detail: 'SI surface export through fsi-cht-exchange-v1 for CrucibleFEA',
          },
          { item: 'License', detail: 'MIT' },
        ]}
      />

      <ReportSection number="02" title="How a study runs end to end">
        <p>
          The workflow separates inspection, planning and compute. Geometry is checked first, the job is
          planned against a memory and runtime budget, and the engineer or agent approves the exact plan
          hash before any solver buffer or GPU lock is allocated. The run directory then holds the inputs,
          result, history, logs, plots and provenance needed to reproduce the claim.
        </p>
      </ReportSection>

      <SolverWorkflowDiagram />

      <ReportSection number="03" title="Solver engines">
        <p>
          VortexCFD covers incompressible and compressible flow, internal and external geometries, and
          thermal coupling. The engines share the same case, planning, approval and reporting layer, so
          the method is visible in the record rather than hidden behind a preset.
        </p>
      </ReportSection>

      <BooktabsTable
        tableNumber="Table 3.1"
        caption="Solver paths and the physics each one covers."
        columns={[
          { key: 'engine', header: 'Engine' },
          { key: 'scope', header: 'What it solves' },
          { key: 'method', header: 'Numerics and geometry' },
        ]}
        rows={[
          {
            engine: 'GPU LBM (vortex-lbm)',
            scope: '2D and 3D external or internal flows, wall-modeled LES and thermal coupling',
            method:
              'D2Q9 and D3Q19 lattices, MRT/TRT collision, Boussinesq thermal coupling, WALE/Vreman wall-modeled LES, watertight STL voxelization, wgpu (Metal/Vulkan/DX12) or CPU.',
          },
          {
            engine: 'Unstructured 2D steady RANS (vortex-rans)',
            scope: '2D incompressible turbulent flows on unstructured meshes',
            method:
              'Cell-centered SIMPLE FVM on MSH 2.2 and .su2 meshes, Spalart-Allmaras and k-omega SST turbulence models, Jacobi-preconditioned BiCGSTAB momentum/turbulence solves and PCG pressure correction.',
          },
          {
            engine: '3D steady and CHT FVM',
            scope: 'Obstacle-resolved steady flow and conjugate heat transfer',
            method:
              'Cartesian FVM with obstacle solid-fluid interface extraction, wall-temperature exchange for CHT and surface fields for FEA handoff.',
          },
          {
            engine: '3D compressible FVM (vortex-compressible)',
            scope: 'Supersonic and hypersonic Euler or Navier-Stokes flows',
            method: 'HLLC fluxes with MUSCL reconstruction and SSP-RK2 time integration.',
          },
        ]}
      />

      <ReportSection number="04" title="Numerical methods and engineering safeguards">
        <p>
          The solver is a multi-crate Rust workspace. On top of the numerics, the CLI enforces the same
          discipline for human engineers and coding agents: validate, estimate, plan, approve, run,
          verify and record.
        </p>
        <MarginNote label="Numerics">
          LBM uses MRT/TRT collision, Smagorinsky LES and WALE or Vreman wall models. Compressible flow uses
          HLLC, MUSCL and SSP-RK2. RANS uses SIMPLE with Spalart-Allmaras or k-omega SST. Three-level mesh
          refinement and ASME V&V 20 GCI studies are built in.
        </MarginNote>
        <p>
          Thermal and memory controls are part of the product rather than an afterthought. The default
          polite profile caps GPU duty and CPU threads so a laptop stays usable; an explicit workstation
          profile removes pacing for dedicated runs. The same pass sequence runs regardless of duty cycle,
          so scheduling does not change the physics.
        </p>
      </ReportSection>

      <BooktabsTable
        tableNumber="Table 4.1"
        caption="Run-time safeguards enforced by the CLI and run directory."
        columns={[
          { key: 'guardrail', header: 'Guardrail' },
          { key: 'effect', header: 'What it does' },
        ]}
        rows={[
          {
            guardrail: 'Approval gate',
            effect:
              'Every mutating compute command requires the exact SHA-256 plan_hash. A missing or mismatched approval is refused.',
          },
          {
            guardrail: 'Resource admission',
            effect:
              'Estimates peak GPU or CPU memory before allocation and refuses over-budget runs with the largest grid that fits.',
          },
          {
            guardrail: 'Pacing and locks',
            effect:
              'Polite GPU duty, bounded CPU threads and a per-user GPU advisory lock keep shared machines responsive.',
          },
          {
            guardrail: 'Reproducibility',
            effect:
              'Deterministic run reuse, bit-exact checkpoint/resume and provenance recorded in the run directory.',
          },
          {
            guardrail: 'Failure semantics',
            effect:
              'Exit codes distinguish invalid input, divergence, refusal, cancellation and verification failure.',
          },
        ]}
      />

      <ReportSection number="05" title="Verification and accuracy">
        <MarginNote label="Verification is test-specific">
          Each check applies to the method and flow regime it exercises. The validation hub links every
          result to the chapter that states its grid and reference.
        </MarginNote>
        <p>
          The study benchmark tracks cover 2D incompressible flow, 3D incompressible flow and 3D
          compressible verification. The product repository also tracks verification suites that sit
          beside the portfolio record: NASA TMR NACA 0012, the ERCOFTAC 2D backward-facing step, turbulent
          flat plate solutions with Spalart-Allmaras and SST, checkpoint/resume equivalence and surface
          exchange validation.
        </p>
        <p>
          The case studies add application-level cross-checks where a reference exists, including the
          Billig bow-shock comparison on the re-entry capsule, AIP pressure recovery on the DSI intake and
          load conservation plus FSI validity checks on the GT wing. The validation hub collects the
          benchmark evidence in one place.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link to="/validation" className={secondaryActionClass}>
            Open validation hub
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
          <a
            href="https://github.com/ajeet-krish/vortex-cfd#solver-capabilities-benchmarks-vv"
            target="_blank"
            rel="noreferrer"
            className={secondaryActionClass}
          >
            Product verification suite
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </ReportSection>

      <ReportSection number="06" title="Repository map and quickstart">
        <p>
          The product repository is deliberately lean: solver crates, schemas, benchmark cases, product
          documentation and packaging. This website and the application studies stay in CFD-studies.
        </p>
      </ReportSection>

      <BooktabsTable
        tableNumber="Table 6.1"
        caption="Crates in the vortex-cfd Cargo workspace."
        columns={[
          { key: 'crate', header: 'Crate' },
          { key: 'role', header: 'Responsibility' },
        ]}
        rows={[
          {
            crate: 'vortex-ir',
            role: 'CaseDocument, grid, geometry, boundary conditions, field snapshots, telemetry and resource estimator.',
          },
          {
            crate: 'vortex-geom',
            role: 'Triangle mesh topology: watertight, manifold and orientation checks, bounds, volume, area and feature size.',
          },
          {
            crate: 'vortex-lbm',
            role: 'D2Q9/D3Q19 LBM on wgpu GPU and rayon CPU, MRT collision, Smagorinsky LES, thermal coupling, budget and pacing, GPU lock and adapter probe.',
          },
          {
            crate: 'vortex-rans',
            role: 'Unstructured 2D steady RANS with SIMPLE, Spalart-Allmaras and k-omega SST.',
          },
          {
            crate: 'vortex-compressible',
            role: '3D compressible finite-volume Euler solver with HLLC and MUSCL reconstruction.',
          },
          {
            crate: 'vortex-cli',
            role: 'Commands, schemas, approval gate, verification, diagnostics, provenance, history and plots.',
          },
        ]}
      />

      <div className="prose-monograph space-y-3">
        <p>
          For a release build and a first verified job, the product quickstart runs the same sequence the
          workflow diagram describes.
        </p>
      </div>

      <pre className="overflow-x-auto rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] p-4 font-mono text-[11px] leading-relaxed text-[var(--ink-primary)]">
        <code>{`cargo build --release -p vortex-cli
cargo test --workspace

./target/release/vortex doctor
./target/release/vortex check examples/job_3d_sphere_re100.json
./target/release/vortex plan examples/job_3d_sphere_re100.json
./target/release/vortex run examples/job_3d_sphere_re100.json --approve <plan_hash>
./target/release/vortex export-surface runs/<run_id> --surface wall --out runs/exchange_wall --json
./target/release/vortex report runs/<run_id>`}</code>
      </pre>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {repoLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] p-3.5 transition hover:border-[var(--accent-blueprint)]"
          >
            <span className="flex items-center justify-between gap-2 font-sans-ui text-sm font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-blueprint)]">
              {link.label}
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent-blueprint)]" strokeWidth={1.5} />
            </span>
            <span className="mt-1 font-mono text-[10px] leading-relaxed text-[var(--ink-muted)]">
              {link.detail}
            </span>
          </a>
        ))}
      </div>

      <ReportSection number="07" title="Verified scope and limits">
        <MarginNote label="Read this before citing a number">
          Passing one benchmark is not a universal accuracy guarantee. Each result is tied to a geometry,
          grid, method and reference.
        </MarginNote>
        <ul className="list-disc space-y-2 pl-5 font-serif-body text-base leading-relaxed text-[var(--ink-secondary)]">
          <li>
            <strong className="text-[var(--ink-primary)]">Study provenance.</strong> The results on this
            site are pinned to vortex-cfd v0.1.0 at commit 294913d. The product repository may move ahead
            independently.
          </li>
          <li>
            <strong className="text-[var(--ink-primary)]">Headless product.</strong> VortexCFD is a CLI
            and Rust library, not a desktop GUI. This site is the report and portfolio layer around the
            solver.
          </li>
          <li>
            <strong className="text-[var(--ink-primary)]">Test-specific claims.</strong> Each benchmark
            and case study states its grid, method and measured metric. Accuracy on one flow does not
            establish accuracy on every geometry or regime.
          </li>
          <li>
            <strong className="text-[var(--ink-primary)]">Recorded runtimes.</strong> Reported times are
            evidence from a specific machine and configuration, not portable performance guarantees.
          </li>
          <li>
            <strong className="text-[var(--ink-primary)]">FSI and CHT scope.</strong> One-way FSI cases
            report deflection, twist and load-conservation checks to justify the coupling assumption. The
            exchange contract also carries wall temperatures for two-way CHT.
          </li>
          <li>
            <strong className="text-[var(--ink-primary)]">Current release.</strong> Check the product
            repository for the latest release, contract changes and open issues before starting a new
            study.
          </li>
        </ul>
      </ReportSection>
    </MonographChapter>
  );
};
