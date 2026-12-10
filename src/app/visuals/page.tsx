import Link from 'next/link';
import type { Metadata } from 'next';
import { getIndex, getTopic } from '@/lib/content';

export const metadata: Metadata = { title: 'Animated diagrams', description: 'Every big idea as a moving picture: RAG pipelines, agent loops, the event loop, the ASP.NET pipeline and more.' };

/** Previews shown in full at the top of the page. */
const SHOWCASE = ['genai-rag:rag-pipeline', 'agentic-langchain:agent-loop', 'react-node:event-loop', 'dotnet:aspnet-pipeline'];

export default function VisualsPage() {
  const index = getIndex();
  const bySlug = Object.fromEntries(index.map((t) => [t.slug, t]));
  const total = index.reduce((n, t) => n + (t.visualCount || 0), 0);
  const showcase = SHOWCASE
    .map((k) => { const [slug, name] = k.split(':'); const v = getTopic(slug)?.extras.visuals?.find((x) => x.name === name); return v && bySlug[slug] ? { slug, v, t: bySlug[slug] } : null; })
    .filter((x) => x !== null);
  const withVisuals = index.filter((t) => t.visualCount);

  return (
    <div className="container-x" style={{ paddingTop: 36, paddingBottom: 20 }}>
      <h1 className="page-title">Animated diagrams</h1>
      <p className="muted" style={{ margin: '6px 0 24px', fontSize: 16 }}>{total} diagrams across {withVisuals.length} topics. Watch the dot travel and the boxes light up, then open a topic&apos;s visual guide.</p>

      <h2 className="sub-title">By topic</h2>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 32 }}>
        {withVisuals.map((t) => (
          <Link key={t.slug} href={`/topics/${t.slug}/visuals`} className="chip" style={{ ['--accent' as string]: t.accent }}>
            {t.emoji} {t.title} <span className="faint">· {t.visualCount}</span>
          </Link>
        ))}
      </div>

      <h2 className="sub-title">Highlights</h2>
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))' }}>
        {showcase.map(({ slug, v, t }) => (
          <Link key={slug} href={`/topics/${slug}/visuals#v-${v.name}`} className="card-hover" style={{ display: 'block', borderRadius: 20, ['--accent' as string]: t.accent }}>
            <div className="prose-x" style={{ pointerEvents: 'none' }} dangerouslySetInnerHTML={{ __html: v.svg.replace('<figcaption>', `<figcaption>${t.emoji} `) }} />
          </Link>
        ))}
      </div>
    </div>
  );
}
