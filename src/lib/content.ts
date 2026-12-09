import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { cache } from 'react';
import type { Topic, TopicSummary } from './types';
import { GROUPS, type GroupInfo } from './registry';

const DIR = path.join(process.cwd(), 'src', 'content', 'generated');

export const getIndex = cache((): TopicSummary[] => {
  return JSON.parse(fs.readFileSync(path.join(DIR, 'index.json'), 'utf8'));
});

export const getTopic = cache((slug: string): Topic | null => {
  const file = path.join(DIR, 'topics', `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, 'utf8'));
});

/** Topics grouped in registry group order; empty groups are left out. */
export function categories(index: TopicSummary[]): [GroupInfo, TopicSummary[]][] {
  return GROUPS.map((g) => [g, index.filter((t) => t.group === g.id)] as [GroupInfo, TopicSummary[]]).filter(([, list]) => list.length);
}
