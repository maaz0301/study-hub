'use client';
import { useSyncExternalStore } from 'react';
import MIGRATIONS from '@/content/generated/progress-migrations.json';
import * as storage from './storage';
import type { Last, Progress, QuizEntry, QuizResult } from './storage';

export type { Last, Progress, QuizEntry, QuizResult } from './storage';

/* Learner progress: lessons done, quiz results, daily plan, streak and "continue" target.
   Everything is saved in this browser at once through ./storage. Done lessons are also synced to MongoDB
   through /api/progress: under the account when logged in, otherwise under an anonymous device code.

   Progress keys: "topic:n" for tutorial lesson n, "topic:part/section" for any other section.
   Quiz keys use the same "topic:part/section" form, or "topic:quiz/<hash>" for authored quiz questions. */
const VERSION = 2; // 2: Redis/MQTT/Kafka merged into Messaging, LeetCode JS into LeetCode (Step 2)

type Sync = 'off' | 'syncing' | 'ok' | 'local';
export type AccountUser = { email: string; name: string } | null;
export type Snap = { done: Set<string>; p: Progress; synced: Sync; user: AccountUser; ready: boolean; configured: boolean; loaded: boolean };

let p: Progress = storage.empty();
let device = '';
let loaded = false;
let synced: Sync = 'off';
let user: AccountUser = null;
let ready = false;
let configured = true;
const subs = new Set<() => void>();
const EMPTY: Snap = { done: new Set(), p: storage.empty(), synced: 'off', user: null, ready: false, configured: true, loaded: false };
let snapshot: Snap = EMPTY;

const emit = () => { snapshot = { done: new Set(Object.keys(p.done)), p, synced, user, ready, configured, loaded }; subs.forEach((f) => f()); };
/** Replace the state immutably, save it and notify subscribers. */
const commit = (next: Progress) => { p = next; storage.save(p); emit(); };
const post = (body: object) => fetch('/api/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ device, ...body }) });

/** Local calendar day, YYYY-MM-DD (streaks follow the learner's own midnight). */
export function today(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return today(d); };

function uuid() {
  try { return crypto.randomUUID(); } catch { return 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => ((Math.random() * 16) | 0).toString(16)); }
}

export function getDevice() { init(); return device; }

export async function restoreDevice(code: string) {
  if (!/^[0-9a-f-]{36}$/.test(code)) return false;
  device = code;
  storage.setDeviceId(code);
  await pull();
  return true;
}

/* When topics are merged, old keys are renamed.
   A rename from one topic to another (redis:3 -> messaging:4) is safe to apply any time.
   A renumbering inside one topic (messaging:1 -> messaging:35) is applied once per browser, before the first sync,
   because after the merge "messaging:1" means a different lesson. */
const MOVES = MIGRATIONS as Record<string, string>;
const slugOf = (k: string) => k.slice(0, k.indexOf(':'));
function migrate(keys: Iterable<string>, renumber: boolean) {
  const out = new Set<string>();
  const removed: string[] = [];
  for (const k of keys) {
    const to = MOVES[k];
    if (to && (renumber || slugOf(to) !== slugOf(k))) { out.add(to); removed.push(k); } else out.add(k);
  }
  return { out, removed: removed.filter((k) => !out.has(k)) };
}
let pendingRemove: string[] = [];

/** Merge remote + local done lessons: anything done in either place counts. */
async function pull() {
  synced = 'syncing'; emit();
  try {
    const r = await fetch(`/api/progress?device=${device}`, { cache: 'no-store' });
    if (!r.ok) throw new Error(String(r.status));
    const fetched: string[] = (await r.json()).done || [];
    const m = migrate(fetched, false);
    // keys this browser already renumbered must not come back from the server under their old meaning
    const remote = [...m.out].filter((k) => !pendingRemove.includes(k) || k in p.done);
    const localOnly = Object.keys(p.done).filter((k) => !remote.includes(k));
    const done = { ...p.done };
    for (const k of remote) done[k] ??= '';
    commit({ ...p, done });
    const renamed = remote.filter((k) => !fetched.includes(k));
    const remove = [...pendingRemove, ...m.removed].filter((k) => fetched.includes(k) && !(k in p.done));
    const add = [...new Set([...localOnly, ...renamed])];
    if (add.length || remove.length) await post({ add, remove });
    pendingRemove = [];
    synced = 'ok';
  } catch { synced = 'local'; }
  emit();
}

async function loadUser() {
  try {
    const j = await (await fetch('/api/auth/me', { cache: 'no-store' })).json();
    user = j.user; configured = j.configured !== false;
  } catch { user = null; }
  ready = true;
}

function init() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  device = storage.getDeviceId();
  if (!device) { device = uuid(); storage.setDeviceId(device); }
  p = storage.load();
  const version = storage.getMigrationVersion();
  const m = migrate(Object.keys(p.done), version < VERSION);
  if (m.removed.length || version < VERSION) {
    const done: Record<string, string> = {};
    for (const k of m.out) done[k] = p.done[k] ?? '';
    pendingRemove = m.removed;
    storage.setMigrationVersion(VERSION);
    p = { ...p, done };
  }
  storage.save(p); // also writes the new format the first time after an upgrade
  emit();
  loadUser().then(() => { emit(); return pull(); });
}

/* ---------- daily plan and streak ---------- */

export type DailyItem = 'lesson' | 'quiz' | 'lab';

function withDaily(base: Progress, item: DailyItem): Progress {
  const day = today();
  const daily = base.daily.day === day ? { ...base.daily, [item]: true } : { day, lesson: false, quiz: false, lab: false, [item]: true };
  let streak = base.streak;
  if (daily.lesson && daily.quiz && daily.lab && streak.lastDay !== day) {
    streak = { count: streak.lastDay === yesterday() ? streak.count + 1 : 1, lastDay: day };
  }
  return { ...base, daily, streak };
}

export function markDaily(item: DailyItem) { init(); commit(withDaily(p, item)); }

/** Today's plan state, reset at local midnight. */
export function dailyToday(s: Progress) {
  const d = s.daily.day === today() ? s.daily : { day: today(), lesson: false, quiz: false, lab: false };
  return { ...d, complete: d.lesson && d.quiz && d.lab };
}

/** The streak still counts if the last full day was today or yesterday. */
export function currentStreak(s: Progress) {
  return s.streak.lastDay === today() || s.streak.lastDay === yesterday() ? s.streak.count : 0;
}

/* ---------- lessons ---------- */

/** Mark a lesson or section done or not done. `then` is where "Continue" should point afterwards. */
export async function setDone(key: string, value: boolean, then?: Last) {
  init();
  const done = { ...p.done };
  if (value) done[key] = today(); else delete done[key];
  let next: Progress = { ...p, done };
  if (value) next = withDaily(next, 'lesson');
  if (then !== undefined) next = { ...next, last: then };
  commit(next);
  try { synced = (await post(value ? { add: [key] } : { remove: [key] })).ok ? 'ok' : 'local'; } catch { synced = 'local'; }
  emit();
}

/** Remember where the learner is, for "Continue where you left off". */
export function setLast(last: NonNullable<Last>) {
  init();
  if (p.last?.key === last.key && p.last.href === last.href) return;
  commit({ ...p, last });
}

/* ---------- quiz ---------- */

export function recordQuiz(key: string, r: QuizResult, entry: Omit<QuizEntry, 'r' | 'at'>) {
  init();
  commit({ ...p, quiz: { ...p.quiz, [key]: { ...entry, r, at: new Date().toISOString() } } });
}

/** Questions to look at again: latest result missed or almost, newest first. */
export function reviewList(s: Progress) {
  return Object.entries(s.quiz)
    .filter(([, e]) => e.r !== 'got')
    .sort((a, b) => b[1].at.localeCompare(a[1].at))
    .map(([key, e]) => ({ key, ...e }));
}

/** Short stable id for an authored quiz question (they have no id of their own). */
export function questionId(text: string) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

/* ---------- counting ---------- */

/** Done count for a whole topic: every key under "topic:". */
export function topicDone(done: Set<string>, slug: string) {
  let n = 0;
  const pre = `${slug}:`;
  for (const k of done) if (k.startsWith(pre)) n++;
  return n;
}

/** Done count for one part: its "topic:part/…" sections plus its tutorial lessons [from, to]. */
export function partDone(done: Set<string>, slug: string, part: string, lessons?: [number, number]) {
  let n = 0;
  const pre = `${slug}:${part}/`;
  for (const k of done) if (k.startsWith(pre)) n++;
  if (lessons) for (let i = lessons[0]; i <= lessons[1]; i++) if (done.has(`${slug}:${i}`)) n++;
  return n;
}

/* ---------- export / import ---------- */

export const exportProgress = () => { init(); return storage.exportJson(p); };

/** Merge an exported file into this browser: nothing already here is lost, newer entries win. */
export async function importProgress(text: string): Promise<{ ok: true; added: number } | { ok: false; error: string }> {
  init();
  const parsed = storage.parseImport(text);
  if (!parsed.ok) return parsed;
  const inc = parsed.progress;
  const done = { ...p.done };
  const added = Object.keys(inc.done).filter((k) => !(k in done));
  for (const [k, d] of Object.entries(inc.done)) if (!(k in done) || (!done[k] && d)) done[k] = d;
  const quiz = { ...p.quiz };
  for (const [k, e] of Object.entries(inc.quiz)) if (!quiz[k] || e.at > quiz[k].at) quiz[k] = e;
  const streak = inc.streak.lastDay > p.streak.lastDay || (inc.streak.lastDay === p.streak.lastDay && inc.streak.count > p.streak.count) ? inc.streak : p.streak;
  const daily = inc.daily.day > p.daily.day ? inc.daily
    : inc.daily.day === p.daily.day ? { ...p.daily, lesson: p.daily.lesson || inc.daily.lesson, quiz: p.daily.quiz || inc.daily.quiz, lab: p.daily.lab || inc.daily.lab } : p.daily;
  const last = inc.last && (!p.last || inc.last.at > p.last.at) ? inc.last : p.last;
  commit({ v: 3, done, quiz, streak, daily, last });
  if (added.length) {
    try { synced = (await post({ add: added })).ok ? 'ok' : 'local'; } catch { synced = 'local'; }
    emit();
  }
  return { ok: true, added: added.length };
}

/* ---------- account ---------- */

/** Sign up or log in. Progress made before logging in is merged into the account. */
export async function authenticate(mode: 'login' | 'signup', email: string, password: string, name?: string): Promise<string | null> {
  init();
  try {
    const r = await fetch(`/api/auth/${mode}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password, name }) });
    const j = await r.json();
    if (!r.ok) return j.error || 'Something went wrong.';
    user = j.user; ready = true; emit();
    await pull();
    return null;
  } catch { return 'Network error, try again.'; }
}

export async function logout() {
  try { await fetch('/api/auth/logout', { method: 'POST' }); } catch {}
  user = null;
  // do not leave the account's progress behind for the next person on this device
  commit(storage.empty());
  device = uuid(); storage.setDeviceId(device);
  synced = 'off'; emit();
}

export function useProgress(): Snap {
  return useSyncExternalStore(
    (cb) => { subs.add(cb); init(); return () => { subs.delete(cb); }; },
    () => snapshot,
    () => EMPTY,
  );
}
