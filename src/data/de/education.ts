/** German text for each degree, keyed by the English `school`. Degree names stay official. */
export type DegreeDe = { school: string; place: string; grade: string; notes: string[]; degree?: string };

export const educationDe: Record<string, DegreeDe> = {
  'Karlsruhe Institute of Technology (KIT)': {
    school: 'Karlsruher Institut für Technologie (KIT)',
    place: 'Karlsruhe, Deutschland',
    grade: 'Note 1,6',
    notes: [
      'Masterarbeit am Fraunhofer IEE, gemeinsam mit dem KIT-Institut für Photogrammetrie und Fernerkundung: Note 1,0.',
      'Studienprofil Computer Vision und Fernerkundung der Atmosphäre (1,7), mit Kursen zu Deep Learning für Computer Vision und zu Machine Learning in den Klima- und Umweltwissenschaften.',
    ],
  },
  'Istanbul Technical University (ITU)': {
    school: 'Technische Universität Istanbul (ITU)',
    place: 'Istanbul, Türkei',
    grade: '',
    notes: ['Abschlussprojekt: Indimate, ein SaaS für Klimarisiken in der Luftfahrt (siehe Projekte).'],
  },
};
