import type { Project } from './types';
import gofrretFly from '../assets/img/gofrret-fly.jpg';
import etlDiagram from '../assets/img/etl-diagram.jpg';

/** Featured first, in display order. Source: career-ops/cv.md (2026-12-17). */
export const projects: Project[] = [
  {
    slug: 'gofrret',
    featured: true,
    title: 'Gofrret',
    year: '2026, ongoing',
    blurb:
      'A platform I built on my own for drone-based solar panel inspection. Drone video goes in; the platform tracks each processing job and returns results for every panel.',
    bullets: [
      'Multi-tenant TypeScript and React app with resumable S3 multipart uploads, so an interrupted transfer picks up where it stopped and footage never passes through the API.',
      'GPU jobs on AWS Batch and Step Functions, managed with Terraform, scaling to zero with a Spot fallback.',
      'PostgreSQL row-level security, idempotent job submission and a transactional outbox for async dispatch.',
      'In progress: an assistant that answers questions about the results through Claude tool calls on read-only, tenant-scoped PostGIS queries, checked against a benchmark question set.',
    ],
    tags: ['TypeScript', 'React', 'AWS Batch', 'Step Functions', 'Terraform', 'PostgreSQL', 'PostGIS'],
    links: [{ label: 'gofrret.com', href: 'https://gofrret.com' }],
    image: gofrretFly,
    imageAlt: 'Gofrret upload step: a thermal and an RGB drone frame of the same solar roof, side by side',
  },
  {
    slug: 'satellite-etl',
    featured: true,
    title: 'Satellite ETL pipeline',
    year: '2026',
    blurb:
      'A containerised pipeline that pulls SEVIRI satellite data from the EUMETSAT API and turns it into training-ready arrays for a cloud-hole classifier.',
    bullets: [
      'Microservices in Docker that talk over Redis, with PostgreSQL archiving the metadata of every file.',
      'Raw data lands in AWS S3; normalisation, format conversion and feature engineering run automatically and write xarray and zarr outputs.',
      'Ingestion is decoupled from model training, so either side can change on its own.',
    ],
    tags: ['Python', 'Docker', 'Redis', 'PostgreSQL', 'AWS S3', 'xarray', 'zarr'],
    links: [
      { label: 'Code', href: 'https://github.com/berkesenturk/SatelliteETL' },
      { label: 'Blog series', href: '/blog/2026/02/17/eo-ml-series-overview/' },
    ],
    image: etlDiagram,
    imageAlt: 'Architecture diagram: an API poller, Redis queue, downloader and processor services, raw and processed storage, and a PostgreSQL metadata database',
  },
  {
    slug: 'fraunhofer-thesis',
    featured: true,
    title: 'Correcting short wind measurements',
    year: 'Master’s thesis, Fraunhofer IEE, 2025 to 2026',
    blurb:
      'Short wind measurement campaigns are biased by the season they happen to cover. My thesis corrects them with a similarity-guided ensemble over station, reanalysis and weather-model data.',
    bullets: [
      'Ensemble prediction workflow over several ML models, with transfer learning and similarity analysis to reduce seasonal bias.',
      'Training runs automated on HPC Slurm clusters in Python.',
      'Graded 1.0; a joint thesis with the KIT Institute of Photogrammetry and Remote Sensing.',
    ],
    figure: { value: '4×', label: 'less measurement data needed' },
    tags: ['Python', 'XGBoost', 'ensemble learning', 'transfer learning', 'Slurm'],
    links: [],
  },
  {
    slug: 'pv-thermal-inspect',
    title: 'Thermal PV inspection pipeline',
    private: true,
    status: 'Prototype on synthetic data',
    blurb:
      'Batch pipeline that finds defects in PV plants from drone thermal images and reports them per module on a map. Airflow runs QC gates, ONNX inference, per-string aggregation and drift checks.',
    tags: ['FastAPI', 'Airflow', 'PostgreSQL', 'MinIO', 'MLflow', 'React', 'MapLibre'],
    links: [],
  },
  {
    slug: 'solar-portal',
    title: 'Solar plant monitoring portal',
    private: true,
    status: 'Client work',
    blurb:
      'Built for a solar energy client: a multi-tenant portal where customers see production, netting and earnings, and staff run the data pipeline behind those pages.',
    tags: ['FastAPI', 'PostgreSQL', 'row-level security', 'Redis', 'React', 'TypeScript'],
    links: [],
  },
  {
    slug: 'url-shortener',
    title: 'URL shortener',
    blurb:
      'FastAPI service with base62 links, Redis cache-aside redirects, click analytics, link expiry, abuse detection and a load-balanced multi-replica deployment.',
    tags: ['FastAPI', 'Redis', 'PostgreSQL', 'React'],
    links: [{ label: 'Code', href: 'https://github.com/berkesenturk/url_shortener' }],
  },
  {
    slug: 'cloud-holes',
    title: 'Urban cloud-hole detection',
    blurb:
      'CNN on SEVIRI geostationary imagery that detects cloud holes over cities. Poster at Helmholtz AI 2025 with Dr. Julia Fuchs (KIT).',
    tags: ['PyTorch', 'CNN', 'satellite imagery'],
    links: [{ label: 'Code', href: 'https://github.com/berkesenturk/Cloud_hole_detection_CNN' }],
  },
  {
    slug: 'biodiversity-dashboard',
    title: 'Biodiversity dashboard',
    private: true,
    status: 'AI for Nature hackathon',
    blurb:
      'Dashboard for a game reserve that turns satellite data, camera traps and ranger reports into four indicators, with animal counts from drone video and a snare-risk map.',
    tags: ['Next.js', 'YOLOv8', 'BoT-SORT', 'logistic regression'],
    links: [],
  },
  {
    slug: 'indimate',
    title: 'Indimate',
    year: '2021',
    blurb:
      'B.Sc. project: a SaaS that estimates what climate change costs the aviation industry, using four Turkish airports as the case. Every push deploys the container to AWS Lambda through GitLab CI/CD.',
    tags: ['Python', 'Docker', 'Terraform', 'AWS Lambda'],
    links: [{ label: 'Code', href: 'https://github.com/berkesenturk/indimate' }],
  },
  {
    slug: 'fog-monitoring',
    title: 'Fog life-cycle monitoring',
    blurb: 'Optical flow between consecutive SEVIRI scenes to track fog and low stratus clouds (KIT lab rotation).',
    tags: ['Python', 'optical flow'],
    links: [{ label: 'Code', href: 'https://github.com/berkesenturk/Monitor_FLS_Clouds_SEVIRI' }],
  },
  {
    slug: 'water-masking',
    title: 'NDVI, NDWI and water masking',
    blurb:
      'Vegetation and water indices from Sentinel-2 and Landsat 8, with a measured NIR threshold for water instead of zero, since atmospheric effects keep NIR above zero over water.',
    tags: ['Python', 'Sentinel-2', 'Landsat 8'],
    links: [{ label: 'Code', href: 'https://github.com/berkesenturk/Remote-Sensing-Sentinel-2-EO-Data-Masking-Algorithm' }],
  },
  {
    slug: 'pose-fitness',
    title: 'Fitness app with pose tracking',
    year: '2024',
    blurb: 'ZEISS hackathon team project: a YOLO model that detects and tracks body poses from video.',
    tags: ['YOLO', 'computer vision'],
    links: [],
  },
];
