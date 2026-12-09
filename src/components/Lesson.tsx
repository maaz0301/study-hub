'use client';
import Link from 'next/link';
import type { LessonTemplate } from '@/lib/types';
import { Body } from './PartReader';

const LEVEL: Record<string, string> = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const LANG: Record<string, string> = {
  csharp: 'C#', javascript: 'JavaScript', typescript: 'TypeScript', python: 'Python', sql: 'SQL',
  bash: 'Shell', json: 'JSON', css: 'CSS', dockerfile: 'Dockerfile', plaintext: 'Prisma schema', yaml: 'YAML',
};

/** "fast-slow" -> "Fast / slow", "dummy-head" -> "Dummy head" */
export function patternLabel(p: string) {
  const s = p === 'fast-slow' ? 'fast / slow' : p.replace(/-and-/g, ' and ').replace(/-/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * The lesson template: every lesson reads the same way.
 * Blocks arrive from the build already in the fixed order:
 * Plain English, Key idea, Diagram (optional), Worked example, Code, Complexity, Common mistakes, Self-check.
 */
export function Lesson({ t }: { t: LessonTemplate }) {
  return (
    <div className="lesson-t">
      <div className="lt-meta">
        {t.pattern && <span className="pattern-pill" title="Pattern">Pattern: {patternLabel(t.pattern)}</span>}
        {t.level && <span className="lt-chip">{LEVEL[t.level] || t.level}</span>}
        {t.minutes && <span className="lt-chip">{t.minutes} min</span>}
        {t.languages.length > 0 && <span className="lt-chip">{t.languages.map((l) => LANG[l] || l).join(' · ')}</span>}
      </div>
      {t.prerequisites.length > 0 && (
        <p className="lt-prereq">
          <span className="faint">Before this: </span>
          {t.prerequisites.map((p, i) => (
            <span key={p.title}>
              {i > 0 && ', '}
              {p.href ? <Link href={p.href}>{p.title}</Link> : p.title}
            </span>
          ))}
        </p>
      )}
      <ol className="lt-blocks">
        {t.blocks.map((b) => (
          <li key={b.kind} className={`lt-block lt-${b.kind}`}>
            <h3 className="lt-label">{b.label}</h3>
            <Body html={b.html} className="prose-x lt-body" />
          </li>
        ))}
      </ol>
    </div>
  );
}
