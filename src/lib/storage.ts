/* storage.ts: the only module that reads or writes browser storage (the theme script in app/layout.tsx is the one
   exception, because it must run before React). Swap the bodies here to move progress to a database later.
   Every access is wrapped in try/catch: storage can be missing, full or blocked (private mode, embedded frames). */

export type QuizResult = 'got' | 'almost' | 'missed';
/** One answered question. `q` and `href` are kept so the review list can show it without loading the topic. */
export type QuizEntry = { r: QuizResult; q: string; href: string; topic: string; at: string };
/** Where "Continue where you left off" points. */
export type Last = { topic: string; topicTitle: string; key: string; title: string; href: string; at: string } | null;
export type Daily = { day: string; lesson: boolean; quiz: boolean; lab: boolean };

export type Progress = {
  v: 3;
  /** progress key -> day it was marked done (YYYY-MM-DD, empty when unknown, e.g. synced from another device) */
  done: Record<string, string>;
  /** question key -> latest result */
  quiz: Record<string, QuizEntry>;
  /** consecutive days with the whole daily plan done */
  streak: { count: number; lastDay: string };
  daily: Daily;
  last: Last;
};

const KEY = 'study-hub-progress';
const LEGACY_DONE = 'study-hub-done'; // Steps 0-3 kept only a list of done keys
const DEVICE = 'study-hub-device';
const MIGRATED = 'study-hub-progress-version';
const PREFS = { theme: 'study-hub-theme', codeLang: 'study-hub-code-lang', path: 'study-hub-path' } as const;

const safe = <T,>(f: () => T, fallback: T): T => { try { return f(); } catch { return fallback; } };
const get = (k: string) => safe(() => localStorage.getItem(k), null);
const set = (k: string, v: string) => safe(() => { localStorage.setItem(k, v); return true; }, false);

export const empty = (): Progress => ({ v: 3, done: {}, quiz: {}, streak: { count: 0, lastDay: '' }, daily: { day: '', lesson: false, quiz: false, lab: false }, last: null });

const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const str = (x: unknown, max = 300) => (typeof x === 'string' ? x.slice(0, max) : '');
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const PKEY = /^[a-z0-9-]{1,40}:[a-z0-9/-]{1,160}$/;

/** Accept only well-formed data, dropping anything else. Used for storage reads and for imported files. */
export function sanitize(raw: unknown): Progress | null {
  if (!isObj(raw)) return null;
  const p = empty();
  if (isObj(raw.done)) for (const [k, v] of Object.entries(raw.done)) if (PKEY.test(k)) p.done[k] = typeof v === 'string' && DAY.test(v) ? v : '';
  if (Array.isArray(raw.done)) for (const k of raw.done) if (typeof k === 'string' && PKEY.test(k)) p.done[k] = ''; // brief format allows true / a list
  if (isObj(raw.quiz)) for (const [k, v] of Object.entries(raw.quiz)) {
    if (!isObj(v) || !PKEY.test(k) || !['got', 'almost', 'missed'].includes(v.r as string)) continue;
    const href = str(v.href, 400);
    p.quiz[k] = { r: v.r as QuizResult, q: str(v.q), href: href.startsWith('/') ? href : '/', topic: str(v.topic, 40), at: str(v.at, 40) };
  }
  if (isObj(raw.streak) && typeof raw.streak.count === 'number' && raw.streak.count >= 0) {
    p.streak = { count: Math.floor(raw.streak.count), lastDay: DAY.test(str(raw.streak.lastDay)) ? str(raw.streak.lastDay) : '' };
  }
  if (isObj(raw.daily) && DAY.test(str(raw.daily.day))) p.daily = { day: str(raw.daily.day), lesson: raw.daily.lesson === true, quiz: raw.daily.quiz === true, lab: raw.daily.lab === true };
  if (isObj(raw.last) && str(raw.last.href).startsWith('/')) {
    const l = raw.last;
    p.last = { topic: str(l.topic, 40), topicTitle: str(l.topicTitle, 120), key: str(l.key, 200), title: str(l.title), href: str(l.href, 400), at: str(l.at, 40) };
  }
  return p;
}

export function load(): Progress {
  const raw = get(KEY);
  if (raw) return sanitize(safe(() => JSON.parse(raw), null)) ?? empty();
  // first run after Step 4: bring over the old list of done lessons
  const legacy = safe(() => JSON.parse(get(LEGACY_DONE) || '[]') as unknown, []);
  return sanitize({ done: Array.isArray(legacy) ? legacy : [] }) ?? empty();
}

export const save = (p: Progress) => set(KEY, JSON.stringify(p));

export const exportJson = (p: Progress = load()) => JSON.stringify({ app: 'study-hub', exportedAt: new Date().toISOString(), progress: p }, null, 2);

/** Parse an exported file. Returns the progress, or an error message for the person importing it. */
export function parseImport(text: string): { ok: true; progress: Progress } | { ok: false; error: string } {
  const json = safe(() => JSON.parse(text) as unknown, undefined);
  if (json === undefined) return { ok: false, error: 'That file is not valid JSON.' };
  const body = isObj(json) && isObj(json.progress) ? json.progress : json;
  const p = sanitize(body);
  if (!p) return { ok: false, error: 'That file does not look like a Study Hub progress export.' };
  return { ok: true, progress: p };
}

/** Anonymous device code used for syncing without an account. */
export const getDeviceId = () => get(DEVICE) || '';
export const setDeviceId = (id: string) => set(DEVICE, id);
export const getMigrationVersion = () => Number(get(MIGRATED) || 1) || 1;
export const setMigrationVersion = (v: number) => set(MIGRATED, String(v));

export const getPref = (name: keyof typeof PREFS) => get(PREFS[name]);
export const setPref = (name: keyof typeof PREFS, value: string) => set(PREFS[name], value);
