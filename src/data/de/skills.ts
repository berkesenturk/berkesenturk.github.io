/** German skill group labels, keyed by the English label, with replacements for the few non-name items. */
export type SkillGroupDe = { label: string; items?: Record<string, string> };

export const skillsDe: Record<string, SkillGroupDe> = {
  Programming: { label: 'Programmierung' },
  'Backend and data': { label: 'Backend und Daten', items: { 'REST and SOAP': 'REST und SOAP', 'ETL pipelines': 'ETL-Pipelines' } },
  'Machine learning': { label: 'Machine Learning', items: { 'time series': 'Zeitreihen' } },
  'Cloud and ops': { label: 'Cloud und Betrieb' },
  Geospatial: { label: 'Geodaten' },
};
