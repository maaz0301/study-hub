import type { Group, Level, Status } from './registry';

export type Section = {
  id: string;
  title: string;
  group?: string | null;
  html: string;
  isQuestion: boolean;
  summary: string;
  lesson?: boolean;
  /** Tutorial lesson number (1-based, across parts) when `lesson` is set. */
  n?: number;
  hasVisual?: boolean;
  /** Set when the section comes from a lesson page (content/lesson-pages): render it with <Lesson>. */
  template?: LessonTemplate;
};

export type LessonBlockKind = 'plain' | 'key' | 'diagram' | 'example' | 'code' | 'complexity' | 'mistakes' | 'check';
export type LessonTemplate = {
  id: string;
  level: Level | null;
  pattern: string | null;
  minutes: number | null;
  languages: string[];
  tags: string[];
  updatedAt: string | null;
  prerequisites: { href: string | null; title: string }[];
  blocks: { kind: LessonBlockKind; label: string; html: string }[];
};

export type Part = { id: string; title: string; blurb?: string; sections: Section[] };

export type Card = { id: string; q: string; a: string; part: string };

export type QuizItem = { q: string; options: string[]; answer: number; explain?: string };

export type Stats = { parts: number; sections: number; questions: number; cards: number };

export type TopicMeta = {
  slug: string;
  title: string;
  subtitle: string;
  emoji: string;
  accent: string;
  category: string;        // the group's display title
  group: Group;
  level: Level;
  estimatedHours: number;
  tags: string[];
  prerequisites: string[];
  status: Status;
  updatedAt: string;
  order: number;
  source: string;
  original: string | null;
  layout: 'qa' | 'lessons';
  about?: string;
  stats: Stats;
};

export type Topic = TopicMeta & {
  parts: Part[];
  cards: Card[];
  extras: { quiz?: QuizItem[]; steps?: VoiceStep[]; utts?: VoiceUtt[]; ragSteps?: unknown; mock?: { id: string; q: string; points: string[] }[]; visuals?: Visual[] };
};

export type Visual = { name: string; part: string; partTitle: string; section: string; sectionTitle: string; svg: string };

export type TopicSummary = TopicMeta & {
  partList: { id: string; title: string; count: number; blurb: string; lesson?: boolean; questions?: number; lessons?: [number, number] }[];
  hasQuiz: boolean;
  visualCount?: number;
  lessonCount?: number;
};

export type VoiceStep = { ic: string; nm: string; title: string; tool: string; ms: string; inp: string; out: string; risk: string; say: string };
export type VoiceUtt = { say: string; stt: string; tool: string; args: Record<string, unknown>; res: Record<string, unknown>; reply: string };
