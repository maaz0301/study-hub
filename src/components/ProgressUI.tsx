'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  currentStreak, dailyToday, exportProgress, getDevice, importProgress, markDaily, partDone, restoreDevice,
  reviewList, setDone, setLast, topicDone, useProgress, type Last,
} from '@/lib/progress';

const key = (slug: string, n: number) => `${slug}:${n}`;
const now = () => new Date().toISOString();

/* ---------- rings ---------- */

export function ProgressRing({ value, max, size = 40, label }: { value: number; max: number; size?: number; label?: string }) {
  const v = Math.min(value, max);
  const pct = max ? Math.round((v / max) * 100) : 0;
  const r = (size - 5) / 2;
  const c = 2 * Math.PI * r;
  return (
    <span className="pg-ring" style={{ width: size, height: size }} role="img" aria-label={label ?? `${v} of ${max} done, ${pct}%`} title={`${v} of ${max} done`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} className="pg-ring-bg" />
        <circle cx={size / 2} cy={size / 2} r={r} className="pg-ring-fg" strokeDasharray={c} strokeDashoffset={c - (c * pct) / 100} />
      </svg>
      <span className="pg-ring-n" style={{ fontSize: size < 36 ? 9 : 10.5 }}>{pct}%</span>
    </span>
  );
}

export function TopicRing({ slug, total, size }: { slug: string; total: number; size?: number }) {
  const { done } = useProgress();
  return <ProgressRing value={topicDone(done, slug)} max={total} size={size} />;
}

export function PartRing({ slug, part, total, lessons, size = 34 }: { slug: string; part: string; total: number; lessons?: [number, number]; size?: number }) {
  const { done } = useProgress();
  return <ProgressRing value={partDone(done, slug, part, lessons)} max={total} size={size} />;
}

/* ---------- tutorial pages ---------- */

export function SideMark({ slug, n }: { slug: string; n: number }) {
  const { done } = useProgress();
  return done.has(key(slug, n)) ? <span className="pg-tick" aria-label="completed">✓</span> : null;
}

type Ref = { title: string; href: string };

/** Remembers the tutorial lesson being read, for "Continue where you left off". */
export function TrackLesson({ slug, topicTitle, n, title }: { slug: string; topicTitle: string; n: number; title: string }) {
  const { done, loaded } = useProgress();
  const isDone = done.has(key(slug, n));
  useEffect(() => {
    if (loaded && !isDone) setLast({ topic: slug, topicTitle, key: key(slug, n), title, href: `/topics/${slug}/tutorial/${n}`, at: now() });
  }, [loaded, isDone, slug, topicTitle, n, title]);
  return null;
}

export function DoneButton({ slug, topicTitle, n, total, next }: { slug: string; topicTitle: string; n: number; total: number; next?: Ref }) {
  const { done } = useProgress();
  const on = done.has(key(slug, n));
  const then: Last = next
    ? { topic: slug, topicTitle, key: key(slug, n + 1), title: next.title, href: next.href, at: now() }
    : { topic: slug, topicTitle, key: `${slug}:quiz`, title: `Quiz: ${topicTitle}`, href: `/topics/${slug}/quiz`, at: now() };
  return (
    <div className="pg-done">
      <button className={`btn ${on ? '' : 'btn-primary'}`} onClick={() => setDone(key(slug, n), !on, on ? undefined : then)} aria-pressed={on}>
        {on ? '✓ Completed (click to undo)' : '☐ Mark lesson as complete'}
      </button>
      {on && next && <Link href={next.href} className="btn btn-primary">Next lesson →</Link>}
      {on && !next && n === total && <span className="faint">🎉 You finished the tutorial!</span>}
    </div>
  );
}

export function ProgressBar({ slug, total }: { slug: string; total: number; compact?: boolean }) {
  const { done } = useProgress();
  let count = 0, first = 0;
  for (let i = 1; i <= total; i++) { if (done.has(key(slug, i))) count++; else if (!first) first = i; }
  const pct = total ? Math.round((count / total) * 100) : 0;
  return (
    <div className="pg-bar">
      <div className="pg-track"><div className="pg-fill" style={{ width: `${pct}%` }} /></div>
      <span className="pg-text">{count} of {total} lessons done · {pct}%</span>
      {count > 0 && first > 0 && <Link className="pg-cont" href={`/topics/${slug}/tutorial/${first}`}>Continue: lesson {first} →</Link>}
    </div>
  );
}

/* ---------- home page ---------- */

export function ContinueCard({ fallback }: { fallback: NonNullable<Last> }) {
  const { p, done, loaded } = useProgress();
  const last = p.last;
  let target = last ?? fallback;
  // no saved place yet (e.g. progress from before Step 4): skip tutorial lessons that are already done
  const m = !last && /^(\/topics\/([a-z0-9-]+)\/tutorial\/)(\d+)$/.exec(fallback.href);
  if (m) {
    let n = Number(m[3]);
    while (done.has(`${m[2]}:${n}`)) n++;
    if (n > 1) target = { ...fallback, key: `${m[2]}:${n}`, title: `Lesson ${n}`, href: `${m[1]}${n}` };
  }
  return (
    <Link href={target.href} className="panel card-hover pg-continue" data-ready={loaded}>
      <span className="pg-continue-ico" aria-hidden>{last || target !== fallback ? '▶' : '🚀'}</span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span className="pg-kicker">{last || target !== fallback ? 'Continue where you left off' : 'Start here'}</span>
        <b className="pg-continue-title">{target.title}</b>
        <span className="faint" style={{ fontSize: 13 }}>{target.topicTitle}</span>
      </span>
      <span className="btn btn-primary btn-sm" aria-hidden>{last || target !== fallback ? 'Continue →' : 'Start →'}</span>
    </Link>
  );
}

export type PlanTopic = { slug: string; title: string; quiz: boolean; lab: boolean };

export function DailyPlan({ topics, start }: { topics: PlanTopic[]; start: string }) {
  const { p } = useProgress();
  const d = dailyToday(p);
  const streak = currentStreak(p);
  const lesson = p.last ?? null;
  // quiz and lab follow the topic you are working on when it has them; otherwise a lab that changes each day
  const cur = topics.find((t) => t.slug === (lesson?.topic ?? start));
  const quizT = cur?.quiz ? cur : topics.find((t) => t.slug === start && t.quiz) ?? topics.find((t) => t.quiz)!;
  const labs = topics.filter((t) => t.lab);
  const dayNo = Math.floor(new Date(d.day).getTime() / 86_400_000);
  const labT = cur?.lab ? cur : labs[((dayNo % labs.length) + labs.length) % labs.length];
  const items = [
    { id: 'lesson', done: d.lesson, title: 'One lesson', sub: lesson ? lesson.title : 'Mark any lesson or section as done', href: lesson?.href ?? '#start' },
    { id: 'quiz', done: d.quiz, title: 'A 5-question quiz', sub: quizT.title, href: `/topics/${quizT.slug}/quiz?n=5` },
    { id: 'lab', done: d.lab, title: 'One hands-on lab', sub: labT.title, href: `/topics/${labT.slug}/lab` },
  ];
  return (
    <div className="panel pg-daily">
      <div className="pg-daily-head">
        <div>
          <span className="pg-kicker">Today’s plan</span>
          <b style={{ display: 'block', fontSize: 16 }}>{d.complete ? 'Done today ✓' : `${items.filter((x) => x.done).length} of 3 done`}</b>
        </div>
        <span className="pg-streak" data-on={streak > 0} title="Days in a row with the whole plan done">🔥 {streak} day{streak === 1 ? '' : 's'}</span>
      </div>
      <ol className="pg-daily-list">
        {items.map((x) => (
          <li key={x.id} data-done={x.done}>
            <span className="pg-check" aria-hidden>{x.done ? '✓' : ''}</span>
            <Link href={x.href} style={{ flex: 1, minWidth: 0 }}>
              <b>{x.title}</b><span className="sr-only">{x.done ? ' (done)' : ' (not done yet)'}</span>
              <span className="faint pg-daily-sub">{x.sub}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ReviewList() {
  const { p } = useProgress();
  const list = reviewList(p);
  return (
    <div className="panel pg-review">
      <span className="pg-kicker">Review these</span>
      {list.length ? (
        <ul>
          {list.slice(0, 6).map((x) => (
            <li key={x.key}>
              <span className="pg-tag" data-r={x.r}>{x.r === 'missed' ? 'missed' : 'almost'}</span>
              <Link href={x.href}>{x.q}</Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="faint" style={{ margin: '6px 0 0', fontSize: 13.5 }}>Questions you miss in a quiz or drill show up here, so you can read them again.</p>
      )}
      {list.length > 6 && <p className="faint" style={{ margin: '6px 0 0', fontSize: 12.5 }}>+ {list.length - 6} more. Get one right in a quiz to clear it.</p>}
    </div>
  );
}

/** Download progress as a JSON file, or merge one back in. */
export function ProgressFile() {
  const input = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  const download = () => {
    const blob = new Blob([exportProgress()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `study-hub-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setMsg('Saved. Keep the file somewhere safe.');
  };
  const upload = async (f: File | undefined) => {
    if (!f) return;
    if (f.size > 5_000_000) { setMsg('That file is too large.'); return; }
    const r = await importProgress(await f.text());
    setMsg(r.ok ? `Imported ✓ ${r.added} new lesson${r.added === 1 ? '' : 's'} added; quiz results, streak and plan merged.` : r.error);
    if (input.current) input.current.value = '';
  };
  return (
    <div className="pg-file">
      <button className="btn btn-sm" onClick={download}>⬇ Export progress</button>
      <button className="btn btn-sm" onClick={() => input.current?.click()}>⬆ Import progress</button>
      <input ref={input} type="file" accept="application/json,.json" hidden onChange={(e) => upload(e.target.files?.[0])} aria-label="Import progress file" />
      {msg && <span className="faint" role="status" style={{ fontSize: 13 }}>{msg}</span>}
    </div>
  );
}

/* ---------- labs ---------- */

export function LabDone() {
  const { p } = useProgress();
  const on = dailyToday(p).lab;
  return (
    <div className="pg-labdone">
      <span className="faint" style={{ fontSize: 13.5 }}>{on ? 'Today’s lab is done ✓' : 'Finished trying a lab? Tick it off today’s plan.'}</span>
      {!on && <button className="btn btn-sm" onClick={() => markDaily('lab')}>✓ Mark today’s lab done</button>}
    </div>
  );
}

/* ---------- sync ---------- */

export function SyncBox() {
  const { synced, user, ready, configured } = useProgress();
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const label = synced === 'ok' ? (user ? `☁️ Saved to ${user.email}` : '☁️ Saved online (this device)') : synced === 'syncing' ? '☁️ Syncing…' : synced === 'local' ? '💾 Saved in this browser only' : '';
  return (
    <div className="pg-sync">
      <div className="faint" style={{ fontSize: 12 }}>{label}</div>
      {ready && configured && !user && <Link className="pg-link" href={`/login?next=${encodeURIComponent(path)}`}>Log in to keep your progress →</Link>}
      {!user && <div><button className="pg-link" onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Use a sync code instead'}</button></div>}
      {open && !user && (
        <div style={{ display: 'grid', gap: 6, marginTop: 6 }}>
          <div style={{ fontSize: 12 }}>Your sync code (keep it private):</div>
          <code style={{ fontSize: 11, wordBreak: 'break-all', userSelect: 'all' }}>{getDevice()}</code>
          <input className="input" placeholder="Paste a code from another device" value={code} onChange={(e) => setCode(e.target.value.trim())} style={{ padding: '6px 8px', fontSize: 12 }} />
          <button className="btn btn-sm" onClick={async () => setMsg((await restoreDevice(code)) ? 'Loaded ✓' : 'That code is not valid')}>Load it</button>
          {msg && <div style={{ fontSize: 12 }}>{msg}</div>}
        </div>
      )}
    </div>
  );
}
