import type { ImageMetadata } from 'astro';

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  blurb: string;
  bullets?: string[];
  tags: string[];
  links: Link[];
  /** Code lives in a private repository: show the note, never a link. */
  private?: boolean;
  /** Short honest status, e.g. "Prototype on synthetic data". */
  status?: string;
  image?: ImageMetadata;
  imageAlt?: string;
  /** Headline result shown in place of an image when there is none. */
  figure?: { value: string; label: string };
  featured?: boolean;
  year?: string;
};

export type Role = {
  org: string;
  title: string;
  place: string;
  start: string;
  end: string;
  bullets: string[];
  tags: string[];
  /** Older or minor role: rendered as a single line. */
  compact?: boolean;
};

export type Degree = {
  degree: string;
  school: string;
  place: string;
  start: string;
  end: string;
  grade: string;
  notes: string[];
};

export type SkillGroup = { label: string; items: string[] };
