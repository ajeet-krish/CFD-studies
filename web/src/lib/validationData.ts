export interface ValidationTrack {
  tier: string;
  chapter: string;
  path: string;
  title: string;
  summary: string;
  detail: string;
  metrics: string;
}

export interface ValidationRow {
  tier: string;
  benchmark: string;
  setup: string;
  result: string;
  source: string;
}

export const VALIDATION_TRACKS: ValidationTrack[] = [
  {
    tier: 'Tier 1',
    chapter: '12',
    path: '/benchmarks-2d',
    title: '2D Incompressible Benchmarks',
    summary:
      'D2Q9 MRT with Smagorinsky LES checked on canonical cavity, cylinder, separated-step and orifice flows.',
    detail: 'Ghia cavity | Mei cylinder | Armaly step | ISO 5167 orifice',
    metrics: '128x128 to 320x64 | Cd = 1.6733 | jet = 2.77x inlet',
  },
  {
    tier: 'Tier 2',
    chapter: '13',
    path: '/benchmarks-3d',
    title: '3D Incompressible Benchmarks',
    summary:
      'Watertight STL voxelization and D3Q19 Metal GPU solver checked on cubic cavity parity, sphere drag and the Ahmed body.',
    detail: 'Cavity parity | Sphere STL | Ahmed 25 deg',
    metrics: 'CPU/GPU RMS < 1e-4 | Cd = 0.6364 | Cd = 1.2254',
  },
  {
    tier: 'Tier 3',
    chapter: '14',
    path: '/benchmarks-compressible',
    title: '3D Compressible Verification',
    summary:
      'HLLC + MUSCL + SSP-RK2 compressible FVM checked against the exact Sod Riemann solution and a Mach 2.0 bow shock.',
    detail: 'Sod shock tube | Ma 2.0 sphere | Supersonic freestream',
    metrics: 'p* within 5% | Cd = 1.1457 | residual < 1e-6',
  },
];

export const VALIDATION_ROWS: ValidationRow[] = [
  {
    tier: 'Tier 1',
    benchmark: 'Lid-driven cavity, Re = 100 and 400',
    setup: '128x128, 6,000 to 8,000 steps',
    result: 'Centerline u(y) matches Ghia et al. (1982)',
    source: 'CH. 12',
  },
  {
    tier: 'Tier 1',
    benchmark: 'Circular cylinder, Re = 100',
    setup: '256x128, 4,000 steps',
    result: 'Cd = 1.6733 with periodic vortex shedding',
    source: 'CH. 12',
  },
  {
    tier: 'Tier 1',
    benchmark: 'Backward-facing step, Re = 100',
    setup: '320x64, 5,000 steps',
    result: 'Separated shear layer and primary recirculation resolved',
    source: 'CH. 12',
  },
  {
    tier: 'Tier 1',
    benchmark: 'Orifice plate, ISO 5167 1p1h, Re = 100',
    setup: '256x64, 4,000 steps',
    result: 'Vena contracta peak speed 2.77x inlet',
    source: 'CH. 12',
  },
  {
    tier: 'Tier 2',
    benchmark: '3D cubic lid-driven cavity, Re = 100',
    setup: '48x48x48',
    result: 'CPU/GPU RMS velocity difference < 1e-4',
    source: 'CH. 13',
  },
  {
    tier: 'Tier 2',
    benchmark: 'Sphere STL, Re = 100',
    setup: '192x80x80 Metal GPU',
    result: 'Cd = 0.6364, Cl = 0.0000',
    source: 'CH. 13',
  },
  {
    tier: 'Tier 2',
    benchmark: 'Ahmed body, 25 deg slant',
    setup: '208x80x80 Metal GPU',
    result: 'Cd = 1.2254, Cl = 0.3997',
    source: 'CH. 13',
  },
  {
    tier: 'Tier 3',
    benchmark: 'Sod shock tube, t = 0.20',
    setup: '128x4x4, 189 SSP-RK2 steps',
    result: 'p* within 5%, u* within 8% of exact Riemann solution',
    source: 'CH. 14',
  },
  {
    tier: 'Tier 3',
    benchmark: 'Sphere bow shock, Ma = 2.0',
    setup: '80x40x40, 712 ms',
    result: 'Cd = 1.1457, Cl = 0.0000',
    source: 'CH. 14',
  },
  {
    tier: 'Tier 3',
    benchmark: 'Uniform supersonic freestream',
    setup: '16x8x8',
    result: 'Residual < 1e-6',
    source: 'CH. 14',
  },
];
