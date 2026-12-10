import Link from 'next/link';
import type { Metadata } from 'next';
import { getIndex } from '@/lib/content';
import { FEATURED_LABS, LABS } from '@/lib/labs';
import { Typer } from '@/components/HomeFx';
import { RandomQuestion } from '@/components/RandomQuestion';

export const metadata: Metadata = { title: 'Labs and practice', description: 'Hands-on labs that run in your browser, plus a random interview question to practise with.' };

export default function LabsPage() {
  const index = getIndex();
  const bySlug = Object.fromEntries(index.map((t) => [t.slug, t]));
  const total = Object.values(LABS).reduce((n, l) => n + l.length, 0);
  const featured = FEATURED_LABS.filter((x) => bySlug[x.slug]);
  const withLabs = index.filter((t) => LABS[t.slug]);

  return (
    <div className="container-x" style={{ paddingTop: 36, paddingBottom: 20 }}>
      <h1 className="page-title">Labs and practice</h1>
      <p className="muted" style={{ margin: '6px 0 24px', fontSize: 16 }}>{total} hands-on labs across {withLabs.length} topics. They run in your browser: no install, no sign-up.</p>

      <h2 className="sub-title">Featured</h2>
      <div className="try-grid" style={{ marginBottom: 36 }}>
        {featured.map((x, i) => (
          <Link key={x.slug} href={x.href} className="try-card" style={{ ['--accent' as string]: x.color, animationDelay: `${i * 0.07}s` }}>
            <div className="try-top">
              <span className="try-emoji">{x.emoji}</span>
              <span className="try-go">Open lab →</span>
            </div>
            <h3>{x.title}</h3>
            <p>{x.blurb}</p>
            <div className="try-term"><span className="try-prompt">$</span> <Typer text={x.cmd} /></div>
          </Link>
        ))}
      </div>

      <h2 className="sub-title">All labs by topic</h2>
      <div style={{ display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', marginBottom: 36 }}>
        {withLabs.map((t) => (
          <Link key={t.slug} href={`/topics/${t.slug}/lab`} className="panel card-hover" style={{ padding: 18, ['--accent' as string]: t.accent }}>
            <div style={{ fontWeight: 750, marginBottom: 8 }}>{t.emoji} {t.title}</div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.6 }} className="muted">
              {LABS[t.slug].map((l) => <li key={l.title}><b style={{ color: 'var(--text)' }}>{l.title}</b>: {l.blurb}</li>)}
            </ul>
          </Link>
        ))}
      </div>

      <h2 className="sub-title">Quick question</h2>
      <div style={{ maxWidth: 720 }}><RandomQuestion /></div>
    </div>
  );
}
