'use client';
import Link from 'next/link';
import { partDone, topicDone, useProgress } from '@/lib/progress';

type P = { id: string; title: string; count: number; lessons?: [number, number] };

/** The one main action on a topic page: start, continue at the first unfinished part, or finish with the quiz. */
export function TopicStart({ slug, parts, total, hasQuiz }: { slug: string; parts: P[]; total: number; hasQuiz: boolean }) {
  const { done } = useProgress();
  const doneTotal = topicDone(done, slug);
  const next = parts.find((p) => partDone(done, slug, p.id, p.lessons) < p.count);
  const started = doneTotal > 0;

  if (!next) {
    return (
      <Link className="btn btn-primary" href={hasQuiz ? `/topics/${slug}/quiz` : `/topics/${slug}/${parts[0]?.id}`}>
        {hasQuiz ? 'All parts done. Take the quiz →' : 'All parts done. Read again →'}
      </Link>
    );
  }
  return (
    <>
      {started && <div className="muted" style={{ fontSize: 13, marginBottom: 8 }}>{doneTotal} of {total} sections done</div>}
      <Link className="btn btn-primary" href={`/topics/${slug}/${next.id}`} style={{ whiteSpace: 'normal', textAlign: 'left' }}>
        {started ? `Continue: ${next.title} →` : 'Start reading →'}
      </Link>
    </>
  );
}
