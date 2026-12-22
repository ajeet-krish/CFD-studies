export type CaseDomainId = 'aerospace' | 'motorsport' | 'propulsion' | 'robotics';

export interface CaseDomain {
  id: CaseDomainId;
  label: string;
  summary: string;
}

export interface CaseStudy {
  id: string;
  chapter: string;
  path: string;
  domain: CaseDomainId;
  tag: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  metrics: string;
  featured?: boolean;
}

export const CASE_DOMAINS: CaseDomain[] = [
  {
    id: 'aerospace',
    label: 'Aerospace and Space',
    summary: 'Supersonic and hypersonic external flows, intakes, wings and re-entry hardware.',
  },
  {
    id: 'motorsport',
    label: 'Motorsport and Automotive',
    summary: 'Ground-effect underbodies, rear wings and coupled aerodynamic-structural trade studies.',
  },
  {
    id: 'propulsion',
    label: 'Propulsion and Energy',
    summary: 'Internal injector hydraulics and ducted fan propulsor hardware.',
  },
  {
    id: 'robotics',
    label: 'Robotics and Mechanical',
    summary: 'Cooling fins and a multi-stage fluidic diode with no moving parts.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'reentry-capsule',
    chapter: '01',
    path: '/reentry-capsule',
    domain: 'aerospace',
    tag: 'Space / Compressible FVM + FSI',
    title: 'Supersonic Blunt Re-entry Capsule (Ma=3.0)',
    summary:
      'Spherical-segment heatshield + 4 RCS pods at AoA = 0 vs. 15 deg (144x68x68 HLLC/MUSCL) with Billig bow-shock comparison and CrucibleFEA FSI handoff.',
    image: './assets/images/cases3d/reentry_capsule_triptych3d.png',
    imageAlt: 'Supersonic re-entry capsule flow visualization at Mach 3.0',
    metrics: 'Cd = 1.1805 | Cl = -0.1030 | Peak +120.8 kPa FSI',
    featured: true,
  },
  {
    id: 'dsi-sduct',
    chapter: '02',
    path: '/dsi-sduct',
    domain: 'aerospace',
    tag: 'Aerospace / Propulsion',
    title: 'Supersonic DSI & S-Duct Fighter Intake (Ma=1.6)',
    summary:
      '3D Diverterless Supersonic Inlet bump + curved S-duct diffuser comparing smooth baseline vs. 4 internal vortex generators on 160x72x72.',
    image: './assets/images/cases3d/dsi_sduct_triptych3d.png',
    imageAlt: 'Supersonic DSI inlet and S-duct flow visualization',
    metrics: 'AIP Ma = 1.235 | -2.4% pressure spread w/ VGs',
  },
  {
    id: 'venturi-diffuser',
    chapter: '03',
    path: '/venturi-diffuser',
    domain: 'motorsport',
    tag: 'Automotive / Motorsport',
    title: 'Formula Underbody Venturi & Straked Diffuser',
    summary:
      'OpenCASCADE 2022+ F1 central plank, dual Venturi tunnels, forward floor-edge strakes, and 15 deg straked diffuser vs. flat floor on 224x88x88.',
    image: './assets/images/cases3d/venturi_diffuser_triptych3d.png',
    imageAlt: 'Formula underbody Venturi tunnels and diffuser flow visualization',
    metrics: 'Cl = +0.8077 to -1.1937 | -Cl/Cd = 1.075',
  },
  {
    id: 'tesla-valve',
    chapter: '04',
    path: '/tesla-valve',
    domain: 'robotics',
    tag: 'Mechanical / Fluidics',
    title: '3D Multi-Stage Tesla Valve Fluidic Diode',
    summary:
      '4-stage OpenCASCADE alternating teardrop fluidic diode simulated in forward vs. reverse flow on a 224x88x64 internal duct grid.',
    image: './assets/images/cases3d/tesla_valve_triptych3d.png',
    imageAlt: 'Multi-stage Tesla valve forward and reverse flow visualization',
    metrics: 'Di = 1.0021 | dP_rev = 0.06147 vs dP_fwd = 0.06134',
  },
  {
    id: 'uav-wing',
    chapter: '05',
    path: '/uav-wing',
    domain: 'aerospace',
    tag: 'Aerospace / UAV',
    title: '3D Swept UAV Wing with Winglet',
    summary:
      'Swept, tapered NACA 2412 wing at 6 deg angle of attack with a blended upturned winglet on a 224x88x96 grid (1.89M cells).',
    image: './assets/images/cases3d/uav_wing_winglet_triptych3d.png',
    imageAlt: 'Swept UAV wing with winglet flow visualization',
    metrics: 'Cd = 0.7144 | Cl = +2.4393 | 12,032 ms',
  },
  {
    id: 'rear-wing-drs',
    chapter: '06',
    path: '/rear-wing-drs',
    domain: 'motorsport',
    tag: 'Automotive / Motorsport',
    title: 'Motorsport Rear Wing & DRS Flap',
    summary:
      'Dual-element inverted cambered rear wing with endplates comparing DRS Closed (28 deg flap) vs. DRS Open (4 deg flap) on 224x88x88.',
    image: './assets/images/cases3d/rear_wing_drs_triptych3d.png',
    imageAlt: 'Motorsport rear wing DRS closed and open flow visualization',
    metrics: 'Cl = -2.1692 to -1.4004 | -35.4% downforce',
  },
  {
    id: 'ducted-fan',
    chapter: '07',
    path: '/ducted-fan',
    domain: 'propulsion',
    tag: 'Turbomachinery / Propulsors',
    title: '3D Ducted Fan Shroud & Stators',
    summary:
      'OpenCASCADE bellmouth inlet shroud, central nosecone hub, and four radial stator struts on a 224x88x88 grid (1.73M cells).',
    image: './assets/images/cases3d/ducted_fan_shroud_triptych3d.png',
    imageAlt: 'Ducted fan shroud, nosecone and stator flow visualization',
    metrics: 'Cd = 0.2813 | Cl = 0.0005 | 11,145 ms',
  },
  {
    id: 'finned-actuator',
    chapter: '08',
    path: '/finned-actuator',
    domain: 'robotics',
    tag: 'Robotics / Cooling',
    title: '3D Finned Robotics Actuator Housing',
    summary:
      'Cylindrical robot joint actuator shell with six radial aluminum cooling fins in crossflow (Re = 800, 224x88x88 grid).',
    image: './assets/images/cases3d/finned_actuator_triptych3d.png',
    imageAlt: 'Finned robotics actuator housing crossflow visualization',
    metrics: 'Cd = 1.8313 | 13,058 faces | 10,483 ms',
  },
  {
    id: 'grid-fin',
    chapter: '09',
    path: '/grid-fin',
    domain: 'aerospace',
    tag: 'High-Mach / Compressible FVM',
    title: 'Supersonic Titanium Grid Fin (Ma=2.5)',
    summary:
      'Shared CrucibleFEA titanium lattice fin CAD at Mach 2.5 solved with 3D HLLC + MUSCL + SSP-RK2 compressible Euler (160x80x80).',
    image: './assets/images/cases3d/titanium_grid_fin_triptych3d.png',
    imageAlt: 'Supersonic titanium grid fin bow shock visualization',
    metrics: 'Cd = 1.4564 | Cl = +0.0844 | 8,540 ms',
  },
  {
    id: 'rocket-injector',
    chapter: '10',
    path: '/rocket-injector',
    domain: 'propulsion',
    tag: 'Propulsion / Internal LBM + FSI',
    title: '3D Liquid Rocket Injector Manifold & Faceplate',
    summary:
      '4-body SolidCraft injector assembly with 12-hole baffle and 49 orifices on a 256x248x248 Metal GPU grid (15.74M cells) + CrucibleFEA FSI loads.',
    image: './assets/images/cases3d/injector_baffled_vs_unbaffled_rings.png',
    imageAlt: 'Liquid rocket injector baffled and unbaffled manifold flow visualization',
    metrics: 'dP = 7.42 bar | 2.97% RMS maldist | 386,742 FSI pts',
    featured: true,
  },
  {
    id: 'gt-wing-fsi',
    chapter: '11',
    path: '/gt-wing-fsi',
    domain: 'motorsport',
    tag: 'Motorsport / Coupled One-Way FSI',
    title: 'GT Swan-Neck Rear Wing (4-Variant FSI)',
    summary:
      '4-variant GT rear wing trade study (taper, pylon stance, AoA + 12 mm Gurney) coupling 8.92M-cell Metal LBM-LES to Crucible-FEA Tet10 at 200 km/h.',
    image: './assets/gt_wing_fsi/gt_wing_split_hero_v4.png',
    imageAlt: 'GT swan-neck rear wing coupled CFD and structural FSI visualization',
    metrics: 'Downforce 340.4 N | L/D 3.20 (V3) | Tip <= 0.62 mm',
    featured: true,
  },
];

export const FEATURED_CASES = CASE_STUDIES.filter((study) => study.featured);
