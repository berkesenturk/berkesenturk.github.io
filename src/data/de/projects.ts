/** German text for each project, keyed by slug. Facts come from the English record and career-ops/cv.md. */
export type ProjectDe = {
  blurb: string;
  title?: string;
  bullets?: string[];
  status?: string;
  year?: string;
  imageAlt?: string;
  figureLabel?: string;
  /** Link label replacements, keyed by the English label. */
  linkLabels?: Record<string, string>;
};

export const projectsDe: Record<string, ProjectDe> = {
  gofrret: {
    year: '2026, laufend',
    blurb:
      'Eine Plattform für die Inspektion von Solarmodulen per Drohne, die ich allein entwickelt habe. Drohnenvideos gehen hinein; die Plattform verfolgt jeden Verarbeitungsjob und liefert Ergebnisse für jedes einzelne Modul.',
    bullets: [
      'Multi-Tenant-App in TypeScript und React mit fortsetzbaren S3-Multipart-Uploads: Eine unterbrochene Übertragung setzt dort wieder an, wo sie aufgehört hat, und das Videomaterial läuft nie über die API.',
      'GPU-Jobs auf AWS Batch und Step Functions, verwaltet mit Terraform, mit Scale-to-Zero und Spot-Fallback.',
      'PostgreSQL mit Row-Level Security, idempotenter Job-Übermittlung und einer Transactional Outbox für die asynchrone Verarbeitung.',
      'In Arbeit: ein Assistent, der Fragen zu den Ergebnissen über Claude-Tool-Calls auf schreibgeschützten, mandantenbezogenen PostGIS-Abfragen beantwortet, geprüft anhand eines Benchmark-Fragenkatalogs.',
    ],
    imageAlt: 'Upload-Schritt in Gofrret: ein Wärmebild und ein RGB-Bild derselben Solar-Dachfläche nebeneinander, aufgenommen von einer Drohne',
  },
  'satellite-etl': {
    title: 'Satelliten-ETL-Pipeline',
    blurb:
      'Eine containerisierte Pipeline, die SEVIRI-Satellitendaten über die EUMETSAT-API abruft und in trainingsfertige Arrays für einen Klassifikator für Wolkenlücken umwandelt.',
    bullets: [
      'Microservices in Docker, die über Redis kommunizieren; PostgreSQL archiviert die Metadaten jeder Datei.',
      'Rohdaten landen in AWS S3; Normalisierung, Formatkonvertierung und Feature Engineering laufen automatisch und schreiben xarray- und zarr-Ausgaben.',
      'Die Datenaufnahme ist vom Modelltraining entkoppelt, sodass sich beide Seiten unabhängig voneinander ändern lassen.',
    ],
    imageAlt:
      'Architekturdiagramm: API-Poller, Redis-Queue, Downloader- und Processor-Services, Speicher für Roh- und verarbeitete Daten sowie eine PostgreSQL-Metadatenbank',
    linkLabels: { 'Blog series': 'Blogserie (auf Englisch)' },
  },
  'fraunhofer-thesis': {
    title: 'Korrektur kurzer Windmessungen',
    year: 'Masterarbeit, Fraunhofer IEE, 2025 bis 2026',
    blurb:
      'Kurze Windmesskampagnen sind durch die Jahreszeit verzerrt, die sie zufällig abdecken. Meine Masterarbeit korrigiert sie mit einem ähnlichkeitsgesteuerten Ensemble aus Stations-, Reanalyse- und Wettermodelldaten.',
    bullets: [
      'Ensemble-Vorhersage-Workflow über mehrere ML-Modelle, mit Transfer Learning und Ähnlichkeitsanalyse, um die saisonale Verzerrung zu verringern.',
      'Trainingsläufe automatisiert auf HPC-Slurm-Clustern in Python.',
      'Mit 1,0 bewertet; eine gemeinsame Arbeit mit dem KIT-Institut für Photogrammetrie und Fernerkundung.',
    ],
    figureLabel: 'weniger Messdaten nötig',
  },
  'pv-thermal-inspect': {
    title: 'Thermografie-Pipeline für die PV-Inspektion',
    status: 'Prototyp mit synthetischen Daten',
    blurb:
      'Batch-Pipeline, die Defekte in PV-Anlagen anhand von Drohnen-Wärmebildern findet und sie pro Modul auf einer Karte meldet. Airflow steuert Qualitätsprüfungen, ONNX-Inferenz, Aggregation pro String und Drift-Checks.',
  },
  'solar-portal': {
    title: 'Monitoring-Portal für Solaranlagen',
    status: 'Kundenprojekt',
    blurb:
      'Entwickelt für einen Kunden aus der Solarbranche: ein Multi-Tenant-Portal, in dem Kunden Erzeugung, Saldierung und Erträge sehen und Mitarbeitende die Datenpipeline hinter diesen Seiten betreiben.',
  },
  'url-shortener': {
    title: 'URL-Shortener',
    blurb:
      'FastAPI-Service mit Base62-Links, Redis-Weiterleitungen nach dem Cache-Aside-Prinzip, Klickanalyse, Ablaufdaten für Links, Missbrauchserkennung und einem lastverteilten Deployment mit mehreren Replikas.',
  },
  'cloud-holes': {
    title: 'Erkennung von Wolkenlücken über Städten',
    blurb:
      'CNN auf geostationären SEVIRI-Bildern, das Wolkenlücken über Städten erkennt. Poster auf der Helmholtz AI 2025 mit Dr. Julia Fuchs (KIT).',
  },
  'biodiversity-dashboard': {
    title: 'Biodiversitäts-Dashboard',
    status: 'AI-for-Nature-Hackathon',
    blurb:
      'Dashboard für ein Wildreservat, das Satellitendaten, Kamerafallen und Ranger-Berichte in vier Indikatoren übersetzt, mit einer eindeutigen Zählung pro Drohnenclip und einer Karte des Schlingfallen-Risikos.',
  },
  indimate: {
    blurb:
      'B.Sc.-Projekt: ein SaaS, das abschätzt, was der Klimawandel die Luftfahrtbranche kostet, am Beispiel von vier türkischen Flughäfen. Jeder Push deployt den Container über GitLab CI/CD auf AWS Lambda.',
  },
  'fog-monitoring': {
    title: 'Monitoring des Nebel-Lebenszyklus',
    blurb:
      'Optischer Fluss zwischen aufeinanderfolgenden SEVIRI-Szenen, um Nebel und tiefe Stratuswolken zu verfolgen (Lab Rotation am KIT).',
  },
  'water-masking': {
    title: 'NDVI, NDWI und Wassermaskierung',
    blurb:
      'Vegetations- und Wasserindizes aus Sentinel-2 und Landsat 8, mit einem untersuchten NIR-Schwellenwert für Wasser statt null, da atmosphärische Effekte den NIR-Wert über Wasser über null halten.',
  },
  'pose-fitness': {
    title: 'Fitness-App mit Posenerkennung',
    blurb: 'Teamprojekt beim ZEISS-Hackathon: ein YOLO-Modell, das Körperhaltungen in Videos erkennt und verfolgt.',
  },
};
