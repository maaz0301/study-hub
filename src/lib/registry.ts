/**
 * The topic registry: types and read-only access to content/registry.json.
 * That JSON file is the single list of topics. The content build (scripts/build-content.mjs) checks it
 * and copies these fields onto every generated topic, so the home page, the Topics menu and the footer
 * all read the same data through getIndex().
 */
import data from '../../content/registry.json';

export type Level = 'beginner' | 'intermediate' | 'advanced';
export type Group =
  | 'ai' | 'web' | 'fullstack' | 'dotnet' | 'interviews'
  | 'databases' | 'messaging' | 'automation' | 'devops'
  | 'notes'; // files dropped into content/ that the registry does not list yet
export type Status = 'live' | 'new' | 'draft';

export type TopicSource = {
  file: string;           // a file in content/sources or content/authored
  idPrefix?: string;      // prefix for part ids when several files are merged into one topic
  titlePrefix?: string;   // prefix for part titles, e.g. "Redis · "
  only?: string;          // regex: keep only parts whose id matches
  skip?: string;          // regex: drop parts whose id matches
};

export interface RegistryTopic {
  id: string;             // "nextjs"
  title: string;          // "Next.js"
  subtitle: string;
  emoji: string;
  accent: string;
  group: Group;
  level: Level;
  estimatedHours: number;
  tags: string[];
  prerequisites: string[]; // topic ids
  order: number;
  status: Status;
  updatedAt: string;       // ISO date
  about?: string;
  sources: TopicSource[];
  aliases?: string[];      // old slugs that now redirect here (301)
}

export type GroupInfo = { id: Group; title: string; blurb: string };

const registry = data as { groups: GroupInfo[]; topics: RegistryTopic[] };

export const GROUPS: GroupInfo[] = [...registry.groups, { id: 'notes', title: 'Your notes', blurb: 'Files you added that are not in the registry yet' }];
export const REGISTRY: RegistryTopic[] = registry.topics;

export const groupInfo = (id: string): GroupInfo | undefined => GROUPS.find((g) => g.id === id);
export const LEVEL_LABEL: Record<Level, string> = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
