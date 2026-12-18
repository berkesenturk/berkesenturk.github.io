import type { Lang } from '../i18n/ui';
import type { Project, Role, Degree, SkillGroup } from './types';
import { projects } from './projects';
import { experience } from './experience';
import { education } from './education';
import { skills } from './skills';
import { profile } from './profile';
import { projectsDe } from './de/projects';
import { experienceDe } from './de/experience';
import { educationDe } from './de/education';
import { skillsDe } from './de/skills';
import { profileDe } from './de/profile';

/** Every English record needs a German entry and every German entry an English record, or the build fails. */
function pair<T>(map: Record<string, T>, keys: string[], what: string): (key: string) => T {
  for (const k of keys) if (!(k in map)) throw new Error(`Missing German ${what}: "${k}" (src/data/de/)`);
  for (const k of Object.keys(map)) if (!keys.includes(k)) throw new Error(`German ${what} "${k}" has no English record`);
  return (key) => map[key];
}

export function getProjects(lang: Lang): Project[] {
  if (lang === 'en') return projects;
  const de = pair(projectsDe, projects.map((p) => p.slug), 'project');
  return projects.map((p) => {
    const d = de(p.slug);
    return {
      ...p,
      title: d.title ?? p.title,
      blurb: d.blurb,
      bullets: d.bullets ?? p.bullets,
      status: d.status ?? p.status,
      year: d.year ?? p.year,
      imageAlt: d.imageAlt ?? p.imageAlt,
      figure: p.figure && { ...p.figure, label: d.figureLabel ?? p.figure.label },
      links: p.links.map((l) => ({ ...l, label: d.linkLabels?.[l.label] ?? l.label })),
    };
  });
}

export function getExperience(lang: Lang): Role[] {
  if (lang === 'en') return experience;
  const de = pair(experienceDe, experience.map((r) => r.org), 'role');
  return experience.map((r) => {
    const d = de(r.org);
    return { ...r, org: d.org ?? r.org, title: d.title, place: d.place, bullets: d.bullets };
  });
}

export function getEducation(lang: Lang): Degree[] {
  if (lang === 'en') return education;
  const de = pair(educationDe, education.map((d) => d.school), 'degree');
  return education.map((e) => {
    const d = de(e.school);
    return { ...e, degree: d.degree ?? e.degree, school: d.school, place: d.place, grade: d.grade, notes: d.notes };
  });
}

export function getSkills(lang: Lang): SkillGroup[] {
  if (lang === 'en') return skills;
  const de = pair(skillsDe, skills.map((g) => g.label), 'skill group');
  return skills.map((g) => {
    const d = de(g.label);
    return { label: d.label, items: g.items.map((i) => d.items?.[i] ?? i) };
  });
}

type Widen<T> = { [K in keyof T]: T[K] extends readonly string[] ? readonly string[] : string };
export type Profile = Widen<typeof profile> & { metaLanguages: string };

const profileEn: Profile = { ...profile, metaLanguages: 'English, German (B1), Turkish' };

export function getProfile(lang: Lang): Profile {
  return lang === 'en' ? profileEn : { ...profileEn, ...profileDe };
}
