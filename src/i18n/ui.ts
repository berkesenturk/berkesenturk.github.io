export const langs = ['en', 'de'] as const;
export type Lang = (typeof langs)[number];

const en = {
  'page.title': 'Berke Şentürk: software, ML and data engineer',
  'page.description':
    'Backend, ML and data engineer in Kassel, Germany. Python and C# services, data pipelines and ML systems, with a background in remote sensing.',
  skip: 'Skip to content',
  'nav.label': 'Main',
  'nav.work': 'Work',
  'nav.experience': 'Experience',
  'nav.writing': 'Writing',
  'nav.contact': 'Contact',
  'nav.github': 'GitHub profile',
  'nav.linkedin': 'LinkedIn profile',
  'hero.seeWork': 'See the work',
  'hero.downloadCv': 'Download CV (PDF)',
  'hero.portraitAlt': 'Portrait of Berke Şentürk',
  'meta.currently': 'Currently',
  'meta.education': 'Education',
  'meta.languages': 'Languages',
  'meta.contact': 'Contact',
  'stack.title': 'Tools I work with',
  'work.title': 'Work',
  'work.lede': 'Three projects that show how I build: a product I run, a data pipeline and a research workflow.',
  'work.more': 'More projects',
  'experience.title': 'Experience',
  'experience.lede': 'Backend and data work in industry, then applied ML at research institutes.',
  'education.title': 'Education',
  'education.languagesPrefix': 'Languages: ',
  'writing.title': 'Writing',
  'writing.lede': 'Notes from building an Earth-observation ML pipeline, step by step.',
  'writing.all': 'All posts',
  'writing.none': 'No posts yet.',
  'writing.inEnglish': 'in English',
  'contact.title': 'Get in touch',
  'contact.lead': 'Email reaches me directly.',
  'links.private': 'Private repository',
  'footer.built': 'Built with Astro. No cookies, no tracking.',
  'theme.toDark': 'Switch to dark theme',
  'theme.toLight': 'Switch to light theme',
  'time.to': ' to ',
  'post.minRead': 'min read',
  'switch.name': 'Deutsche Version',
} as const;

export type UiKey = keyof typeof en;

const de: Record<UiKey, string> = {
  'page.title': 'Berke Şentürk: Software-, ML- und Data Engineer',
  'page.description':
    'Backend-, ML- und Data Engineer in Kassel. Python- und C#-Services, Datenpipelines und ML-Systeme, mit einem Hintergrund in Fernerkundung.',
  skip: 'Zum Inhalt springen',
  'nav.label': 'Hauptmenü',
  'nav.work': 'Projekte',
  'nav.experience': 'Erfahrung',
  'nav.writing': 'Artikel',
  'nav.contact': 'Kontakt',
  'nav.github': 'GitHub-Profil',
  'nav.linkedin': 'LinkedIn-Profil',
  'hero.seeWork': 'Projekte ansehen',
  'hero.downloadCv': 'Lebenslauf herunterladen (PDF)',
  'hero.portraitAlt': 'Porträt von Berke Şentürk',
  'meta.currently': 'Aktuell',
  'meta.education': 'Ausbildung',
  'meta.languages': 'Sprachen',
  'meta.contact': 'Kontakt',
  'stack.title': 'Werkzeuge, mit denen ich arbeite',
  'work.title': 'Projekte',
  'work.lede':
    'Drei Projekte, die zeigen, wie ich arbeite: ein eigenes Produkt, eine Datenpipeline und ein Forschungs-Workflow.',
  'work.more': 'Weitere Projekte',
  'experience.title': 'Erfahrung',
  'experience.lede': 'Backend- und Datenarbeit in der Industrie, danach angewandtes Machine Learning an Forschungsinstituten.',
  'education.title': 'Ausbildung',
  'education.languagesPrefix': 'Sprachen: ',
  'writing.title': 'Artikel',
  'writing.lede': 'Notizen zum Aufbau einer ML-Pipeline für Erdbeobachtungsdaten, Schritt für Schritt.',
  'writing.all': 'Alle Artikel',
  'writing.none': 'Noch keine Artikel.',
  'writing.inEnglish': 'auf Englisch',
  'contact.title': 'Kontakt',
  'contact.lead': 'Schreiben Sie mir gern direkt eine E-Mail.',
  'links.private': 'Privates Repository',
  'footer.built': 'Gebaut mit Astro. Keine Cookies, kein Tracking.',
  'theme.toDark': 'Zu dunklem Design wechseln',
  'theme.toLight': 'Zu hellem Design wechseln',
  'time.to': ' bis ',
  'post.minRead': 'Min. Lesezeit',
  'switch.name': 'English version',
};

export const ui: Record<Lang, Record<UiKey, string>> = { en, de };

export const t = (lang: Lang, key: UiKey): string => ui[lang][key];

export const homePath = (lang: Lang): '/' | '/de/' => (lang === 'de' ? '/de/' : '/');

const deMonths: Record<string, string> = {
  Jan: 'Jan.', Feb: 'Feb.', Mar: 'März', Apr: 'Apr.', May: 'Mai', Jun: 'Juni',
  Jul: 'Juli', Aug: 'Aug.', Sep: 'Sept.', Oct: 'Okt.', Nov: 'Nov.', Dec: 'Dez.',
};

/** "Sep 2026" → "Sept. 2026", "Present" → "heute" in German; unchanged in English. */
export function localizeDate(lang: Lang, s: string): string {
  if (lang === 'en') return s;
  if (s === 'Present') return 'heute';
  return s.replace(/^([A-Z][a-z]{2}) (\d{4})$/, (m, mon: string, y: string) => (deMonths[mon] ? `${deMonths[mon]} ${y}` : m));
}
