/** German text for each role, keyed by the English `org`. */
export type RoleDe = { title: string; place: string; bullets: string[]; org?: string };

export const experienceDe: Record<string, RoleDe> = {
  Gofrret: {
    title: 'Gründer und Software Engineer',
    place: 'Kassel, Deutschland',
    bullets: [
      'Ich entwickle allein eine Plattform für die Inspektion von Solarmodulen per Drohne, vom Upload über die GPU-Verarbeitung bis zu Ergebnissen pro Modul (siehe Projekte).',
      'Spec-first-Planung mit Claude Code, wobei jede Änderung des Agenten durch Tests und CI abgesichert ist; Infrastruktur-, Auth- und Datenzugriffscode prüfe ich vollständig selbst.',
    ],
  },
  'Fraunhofer IEE': {
    title: 'Masterand',
    place: 'Kassel, Deutschland',
    bullets: [
      'Einen Ensemble-Vorhersage-Workflow über mehrere ML-Modelle entwickelt, der den Bedarf an Messdaten um den Faktor 4 senkte; Masterarbeit mit 1,0 bewertet.',
      'Trainings-Workflows auf HPC-Slurm-Clustern in Python automatisiert.',
      'Große Mengen an Zeitreihen aus Stations-, Reanalyse- und Wettermodelldaten verarbeitet sowie XGBoost, Ensemble-Methoden und Transfer Learning evaluiert.',
    ],
  },
  'Deutscher Wetterdienst': {
    title: 'Praktikant',
    place: 'Offenbach, Deutschland',
    bullets: [
      'Eine historisch gewachsene FORTRAN-Codebasis nach Python überführt, damit sie zu modernen Frameworks passt und leichter zu warten ist.',
      'Module für die statistische Analyse mehrjähriger Zeitreihen geschrieben.',
    ],
  },
  'Karlsruhe Institute of Technology': {
    org: 'Karlsruher Institut für Technologie',
    title: 'Studentische Hilfskraft (HiWi)',
    place: 'Karlsruhe, Deutschland',
    bullets: [
      'Full-Stack-Funktionen für FAIR-Save entwickelt, eine FAIR-konforme Datensuite auf Basis des elektronischen Laborbuchs Kadi4Mat, einschließlich Graph-Traversierung über verknüpfte Versuchsdatensätze.',
      'Einen PyTorch-Klassifikator auf SEVIRI-Satellitenbildern trainiert; gezielte Datenaugmentierung steigerte den F1-Score um 40 %. Als Poster auf der Helmholtz AI 2025 vorgestellt.',
    ],
  },
  'KIT Institute of Meteorology and Climate Research': {
    org: 'KIT-Institut für Meteorologie und Klimaforschung',
    title: 'Praktikant',
    place: 'Karlsruhe, Deutschland',
    bullets: ['Monitoring mit optischem Fluss auf multitemporalen Satellitendaten automatisiert, mit Verarbeitungspipelines in Python.'],
  },
  Inveon: {
    title: 'Software Engineer',
    place: 'Istanbul, Türkei',
    bullets: [
      'Einen Abgleichsdienst in C# (.NET Core) und SQL für große Mengen an Bestelldaten konzipiert und entwickelt, der Überverkäufe um 90 % reduzierte.',
      'SOAP- und REST-Webservices an das ERP-System angebunden und dabei direkt mit Kunden zusammengearbeitet, um fachliche Anforderungen in Backend- und Datenlösungen umzusetzen.',
      'Produktionslogs und Datenbank-Performance über Kibana, MySQL, SQL Server und MongoDB überwacht.',
    ],
  },
  Doktar: {
    title: 'Praktikant',
    place: 'Istanbul, Türkei',
    bullets: [
      'Eine Live-Pipeline für Sentinel-2-Daten und ein Random-Forest-Modell zur Klassifikation von Anbaukulturen entwickelt, das in Produktion ging; ein großer türkischer Mischkonzern nutzte die Statistiken, um Preise pro Kulturart abzuschätzen.',
    ],
  },
};
