import type { SkillGroup } from './types';

export const skills: SkillGroup[] = [
  { label: 'Programming', items: ['Python', 'C# (.NET Core)', 'TypeScript', 'JavaScript', 'SQL', 'Shell'] },
  { label: 'Backend and data', items: ['FastAPI', 'Flask', 'PostgreSQL', 'PostGIS', 'Redis', 'RabbitMQ', 'SQL Server', 'Neo4j', 'REST and SOAP', 'ETL pipelines'] },
  { label: 'Machine learning', items: ['PyTorch', 'scikit-learn', 'XGBoost', 'YOLO', 'Airflow', 'MLflow', 'xarray', 'zarr', 'time series'] },
  { label: 'Cloud and ops', items: ['Docker', 'AWS (Batch, Step Functions, S3, Lambda)', 'Terraform', 'GitHub Actions', 'GitLab CI/CD', 'Slurm (HPC)', 'Linux', 'Git'] },
  { label: 'Geospatial', items: ['GDAL', 'rasterio', 'QGIS', 'Sentinel-2', 'SEVIRI'] },
];
