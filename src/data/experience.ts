import type { Role } from './types';

/** Newest first. Source: career-ops/cv.md (2026-12-17). */
export const experience: Role[] = [
  {
    org: 'Gofrret',
    title: 'Founder and software engineer',
    place: 'Kassel, Germany',
    start: 'Sep 2026',
    end: 'Present',
    bullets: [
      'Building a drone-based solar panel inspection platform on my own, from upload and GPU processing to panel-level results (see Work).',
      'Spec-first planning with Claude Code, with every agent change gated by tests and CI; I review all infrastructure, auth and data-access code by hand.',
    ],
    tags: ['TypeScript', 'React', 'AWS', 'Terraform', 'PostgreSQL'],
  },
  {
    org: 'Fraunhofer IEE',
    title: 'Master’s thesis student',
    place: 'Kassel, Germany',
    start: 'Jun 2025',
    end: 'Apr 2026',
    bullets: [
      'Built an ensemble prediction workflow over several ML models that reduced data collection requirements by 4×; thesis graded 1.0.',
      'Automated training workflows on HPC Slurm clusters in Python.',
      'Processed large volumes of station, reanalysis and weather-model time series, and evaluated XGBoost, ensemble methods and transfer learning.',
    ],
    tags: ['Python', 'XGBoost', 'Slurm', 'time series'],
  },
  {
    org: 'Deutscher Wetterdienst',
    title: 'Intern',
    place: 'Offenbach, Germany',
    start: 'Mar 2025',
    end: 'May 2025',
    bullets: [
      'Refactored a legacy FORTRAN codebase into Python so it fits modern frameworks and is easier to maintain.',
      'Wrote statistical analysis modules for multi-year time series.',
    ],
    tags: ['Python', 'FORTRAN'],
  },
  {
    org: 'Karlsruhe Institute of Technology',
    title: 'Student research assistant (HiWi)',
    place: 'Karlsruhe, Germany',
    start: 'Oct 2024',
    end: 'Mar 2025',
    bullets: [
      'Built full-stack features for FAIR-Save, a FAIR-compliant data suite on top of the Kadi4Mat lab notebook, including graph traversal across related experiment records.',
      'Trained a PyTorch classifier on SEVIRI satellite imagery; targeted data augmentation raised F1 by 40 %. Presented as a poster at Helmholtz AI 2025.',
    ],
    tags: ['JavaScript', 'Flask', 'Neo4j', 'PyTorch'],
  },
  {
    org: 'KIT Institute of Meteorology and Climate Research',
    title: 'Intern',
    place: 'Karlsruhe, Germany',
    start: 'Oct 2024',
    end: 'Feb 2025',
    bullets: ['Automated monitoring with optical flow on multi-temporal satellite data, with Python processing pipelines.'],
    tags: [],
    compact: true,
  },
  {
    org: 'Inveon',
    title: 'Software engineer',
    place: 'Istanbul, Turkey',
    start: 'Jan 2022',
    end: 'Sep 2023',
    bullets: [
      'Designed and built a reconciliation service in C# (.NET Core) and SQL over large-scale order data, which reduced overselling by 90 %.',
      'Integrated SOAP and REST web services with the ERP system, working directly with customers to turn business needs into backend and data solutions.',
      'Monitored production logs and database performance across Kibana, MySQL, SQL Server and MongoDB.',
    ],
    tags: ['C#', '.NET Core', 'SQL', 'REST', 'SOAP'],
  },
  {
    org: 'Doktar',
    title: 'Intern',
    place: 'Istanbul, Turkey',
    start: 'Jun 2020',
    end: 'Dec 2020',
    bullets: [
      'Built a live Sentinel-2 ingestion pipeline and a random forest crop-type model that went into production; a large Turkish conglomerate used its statistics to estimate prices per crop type.',
    ],
    tags: [],
    compact: true,
  },
];
