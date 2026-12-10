'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getPref, setPref } from '@/lib/storage';
import { topicDone, useProgress } from '@/lib/progress';
import type { LearningPath } from '@/lib/paths';
import { ProgressRing } from './ProgressUI';

export type PathTopic = { slug: string; title: string; emoji: string; accent: string; total: number };

/** "Pick your path": choose a path, see its ordered topics with progress, and one button to start or continue it. */
export function PathPicker({ paths, topics }: { paths: LearningPath[]; topics: Record<string, PathTopic> }) {
  const [id, setId] = useState(paths[0].id);
  const { done } = useProgress();
  useEffect(() => {
    const saved = getPref('path');
    if (saved && paths.some((p) => p.id === saved)) setId(saved);
  }, [paths]);
  const choose = (next: string) => { setId(next); setPref('path', next); };

  const path = paths.find((p) => p.id === id) ?? paths[0];
  const steps = path.steps.filter((s) => topics[s.slug]);
  const count = (slug: string) => Math.min(topicDone(done, slug), topics[slug].total);
  const started = steps.some((s) => count(s.slug) > 0);
  const next = steps.find((s) => count(s.slug) < topics[s.slug].total) ?? steps[0];

  return (
    <div className="path-pick">
      <div className="path-chips" role="radiogroup" aria-label="Pick your path">
        {paths.map((p) => (
          <button key={p.id} role="radio" aria-checked={p.id === path.id} className="path-chip" onClick={() => choose(p.id)}>
            <span aria-hidden>{p.icon}</span> {p.label}
          </button>
        ))}
      </div>

      <p className="path-blurb">{path.blurb} <span className="faint">{steps.length} topics, in order.</span></p>

      <ol className="path-steps">
        {steps.map((s, i) => {
          const t = topics[s.slug];
          return (
            <li key={s.slug}>
              <Link href={`/topics/${s.slug}`} className="path-step" style={{ ['--accent' as string]: t.accent }} title={s.why}>
                <span className="path-n">{i + 1}</span>
                <span className="path-t"><span aria-hidden>{t.emoji}</span> {t.title}</span>
                <ProgressRing value={count(s.slug)} max={t.total} size={30} />
              </Link>
            </li>
          );
        })}
      </ol>
      {path.note && <p className="faint" style={{ fontSize: 13, margin: '8px 0 0' }}>{path.note}</p>}

      <Link href={`/topics/${next.slug}`} className="btn btn-primary path-go">
        {started ? `Continue the ${path.label} path: ${topics[next.slug].title}` : `Start the ${path.label} path`} →
      </Link>
    </div>
  );
}
