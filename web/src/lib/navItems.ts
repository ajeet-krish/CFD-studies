export type NavGroup = 'Product' | 'Case Studies' | 'Validation';

export interface NavEntry {
  chapter?: string;
  path: string;
  label: string;
  group: NavGroup;
  keywords: string;
  summary: string;
}

export const NAV_ITEMS: NavEntry[] = [
  {
    path: '/',
    label: 'Overview',
    group: 'Product',
    keywords: 'home overview vortexcfd studies product landing featured validation solver repo',
    summary: 'VortexCFD product overview, featured case studies and validation entry points',
  },
  {
    path: '/solver',
    label: 'Solver Breakdown',
    group: 'Product',
    keywords:
      'vortexcfd solver breakdown architecture workflow lbm rans fvm cht compressible cli quickstart safeguards limits',
    summary:
      'What VortexCFD is, how a study runs, solver engines, numerical safeguards, verification and repo links',
  },
  {
    path: '/case-studies',
    label: 'Case Studies Index',
    group: 'Case Studies',
    keywords:
      'case studies index aerospace space motorsport automotive propulsion robotics mechanical grouped domains',
    summary: 'All 11 hardware studies grouped by engineering domain',
  },
  {
    chapter: '01',
    path: '/reentry-capsule',
    label: 'Supersonic Blunt Re-entry Capsule (Ma=3.0)',
    group: 'Case Studies',
    keywords: 'space reentry capsule rcs pods bow shock schlieren billig fsi crucible ma 3.0',
    summary: 'Blunt heatshield + 4 RCS pods at AoA 0 vs 15 deg + CrucibleFEA FSI handoff',
  },
  {
    chapter: '02',
    path: '/dsi-sduct',
    label: 'Supersonic DSI & S-Duct Fighter Intake',
    group: 'Case Studies',
    keywords: 'aerospace dsi s-duct intake vortex generator aip distortion ma 1.6 fvm',
    summary: '3D DSI bump + S-duct diffuser comparing baseline vs. 4 vortex generators (Ma=1.6)',
  },
  {
    chapter: '03',
    path: '/venturi-diffuser',
    label: 'Formula Underbody Venturi & Diffuser',
    group: 'Case Studies',
    keywords: 'automotive motorsport f1 venturi tunnel diffuser strakes ground effect downforce',
    summary: 'Ground-effect Venturi tunnel + 15 deg straked diffuser vs. flat floor (224x88x88)',
  },
  {
    chapter: '04',
    path: '/tesla-valve',
    label: '3D Multi-Stage Tesla Valve Diode',
    group: 'Case Studies',
    keywords: 'mechanical fluidic diode tesla valve forward reverse diodicity pressure drop',
    summary: '4-stage no-moving-parts fluidic diode in forward vs. reverse flow (224x88x64)',
  },
  {
    chapter: '05',
    path: '/uav-wing',
    label: '3D Swept UAV Wing with Winglet',
    group: 'Case Studies',
    keywords: 'aerospace uav naca 2412 winglet lift drag cd 0.7144 cl 2.4393 lbm',
    summary: 'Swept, tapered NACA 2412 wing at 6 deg AoA (224x88x96 Metal GPU)',
  },
  {
    chapter: '06',
    path: '/rear-wing-drs',
    label: 'Motorsport Rear Wing & DRS Flap',
    group: 'Case Studies',
    keywords: 'motorsport f1 rear wing drs downforce closed open -2.1692 -1.4004',
    summary: 'Dual-element inverted wing comparing DRS Closed vs. DRS Open (224x88x88)',
  },
  {
    chapter: '07',
    path: '/ducted-fan',
    label: '3D Ducted Fan Shroud & Stators',
    group: 'Case Studies',
    keywords: 'turbomachinery propulsor ducted fan bellmouth shroud stator struts',
    summary: 'Axisymmetric bellmouth shroud, center hub, and 4 radial stator struts',
  },
  {
    chapter: '08',
    path: '/finned-actuator',
    label: '3D Finned Robotics Actuator Housing',
    group: 'Case Studies',
    keywords: 'robotics cooling thermal finned actuator housing crossflow cd 1.8313',
    summary: 'Cylindrical robot joint actuator with 6 radial cooling fins in crossflow',
  },
  {
    chapter: '09',
    path: '/grid-fin',
    label: 'Supersonic Titanium Grid Fin (Ma=2.5)',
    group: 'Case Studies',
    keywords: 'supersonic compressible fvm hllc muscl titanium grid fin bow shock ma 2.5',
    summary: '9-cell aerospace lattice fin in Mach 2.5 flow via HLLC + MUSCL Euler',
  },
  {
    chapter: '10',
    path: '/rocket-injector',
    label: 'Liquid Rocket Injector Manifold & Faceplate',
    group: 'Case Studies',
    keywords: 'rocket injector manifold baffle 49 orifice faceplate fsi crucible cold flow water lbm',
    summary: 'Baffled vs. unbaffled 49-port injector on 256x248x248 Metal GPU + CrucibleFEA FSI',
  },
  {
    chapter: '11',
    path: '/gt-wing-fsi',
    label: 'GT Swan-Neck Rear Wing (One-Way FSI)',
    group: 'Case Studies',
    keywords: 'gt wing swan neck fsi cruciblefea gurney flap downforce pylon stress lbm',
    summary: '4-variant GT rear wing coupled LBM-LES + Crucible-FEA Tet10 trade study at 200 km/h',
  },
  {
    path: '/validation',
    label: 'Validation Hub',
    group: 'Validation',
    keywords:
      'validation verification vv benchmarks scorecard ghia cavity cylinder armaly orifice sod shock tube ahmed sphere',
    summary: 'Master scorecard, three verification tracks and consolidated benchmark results',
  },
  {
    chapter: '12',
    path: '/benchmarks-2d',
    label: '2D Incompressible Benchmarks',
    group: 'Validation',
    keywords: '2d ghia cavity mei cylinder armaly step orifice plate validation verification',
    summary: 'Ghia cavity Re=100/400 overlays, Von Karman cylinder, Armaly step, ISO orifice',
  },
  {
    chapter: '13',
    path: '/benchmarks-3d',
    label: '3D Incompressible Benchmarks',
    group: 'Validation',
    keywords: '3d cubic cavity sphere drag stl ahmed body 25 deg wake validation verification',
    summary: '3D cubic cavity, STL sphere drag, and 25 deg slant Ahmed body with 3D viewers',
  },
  {
    chapter: '14',
    path: '/benchmarks-compressible',
    label: '3D Compressible Benchmarks & Scorecard',
    group: 'Validation',
    keywords: 'sod shock tube exact riemann bow shock ma 2.0 vv scorecard validation verification',
    summary: 'Sod shock tube exact Riemann overlay, Ma=2.0 bow shock, and V&V scorecard',
  },
];
