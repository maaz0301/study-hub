import Link from 'next/link';
import { categories, getIndex } from '@/lib/content';
import { FEATURED_LABS, LABS } from '@/lib/labs';
import { PATHS } from '@/lib/paths';
import { PathPicker, type PathTopic } from '@/components/PathPicker';
import { ContinueCard, DailyPlan, ProgressFile, ReviewList, TopicRing } from '@/components/ProgressUI';

const fmtDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function Home() {
  const index = getIndex();
  const bySlug = Object.fromEntries(index.map((t) => [t.slug, t]));

  // every figure below is counted from the built content, not typed in
  const sections = index.reduce((n, t) => n + t.stats.sections, 0);
  const questions = index.reduce((n, t) => n + t.stats.questions, 0);
  const diagrams = index.reduce((n, t) => n + (t.visualCount || 0), 0);
  const labs = Object.entries(LABS).filter(([slug]) => bySlug[slug]).reduce((n, [, l]) => n + l.length, 0);
  const updated = index.map((t) => t.updatedAt).filter(Boolean).sort().at(-1);

  const pathTopics: Record<string, PathTopic> = Object.fromEntries(
    index.map((t) => [t.slug, { slug: t.slug, title: t.title, emoji: t.emoji, accent: t.accent, total: t.stats.sections }]),
  );
  // the first step of the first path, for people who have not started anything yet
  const first = bySlug[PATHS[0].steps[0].slug];
  const tutorial = (first.lessonCount || 0) >= 3;
  const start = { topic: first.slug, topicTitle: first.title, key: `${first.slug}:1`, title: tutorial ? 'Lesson 1' : first.partList[0].title, href: tutorial ? `/topics/${first.slug}/tutorial/1` : `/topics/${first.slug}/${first.partList[0].id}`, at: '' };
  const planTopics = index.map((t) => ({ slug: t.slug, title: t.title, quiz: t.stats.cards >= 4 || t.hasQuiz, lab: !!LABS[t.slug] }));
  const teaser = FEATURED_LABS.filter((x) => bySlug[x.slug]).slice(0, 2);

  return (
    <div className="container-x">
      {/* hero: one primary action, the path picker */}
      <section className="home-hero">
        <h1 className="home-title">Pick a path. <span className="gradient-text">Learn it by doing.</span></h1>
        <p className="muted home-sub">Plain-English lessons, quizzes, animated diagrams and labs that run in your browser, for web, .NET, databases and AI engineering interviews.</p>
        <PathPicker paths={PATHS} topics={pathTopics} />
        <p className="home-stats">
          {index.length} topics · {sections.toLocaleString('en')} sections · {questions.toLocaleString('en')} interview questions · {diagrams} diagrams · {labs} labs
          {updated && <> · updated {fmtDate(updated)}</>}
        </p>
      </section>

      {/* returning learners: continue, daily practice, review, export/import */}
      <section aria-labelledby="yp" className="home-block">
        <h2 id="yp" className="sr-only">Your progress</h2>
        <div className="pg-home">
          <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
            <ContinueCard fallback={start} />
            <ReviewList />
            <ProgressFile />
          </div>
          <DailyPlan topics={planTopics} start={first.slug} />
        </div>
      </section>

      {/* small teaser; the full lists live on /labs and /visuals */}
      <section aria-labelledby="try" className="home-block">
        <SectionHead id="try" kicker="Try it now" title="Don’t just read it. Run it." />
        <div className="teaser">
          {teaser.map((x) => (
            <Link key={x.slug} href={x.href} className="panel card-hover teaser-card" style={{ ['--accent' as string]: x.color }}>
              <span className="teaser-emoji" aria-hidden>{x.emoji}</span>
              <span><b>{x.title}</b><span className="muted">{x.blurb}</span></span>
            </Link>
          ))}
          <Link href="/visuals" className="panel card-hover teaser-card">
            <span className="teaser-emoji" aria-hidden>🖼️</span>
            <span><b>{diagrams} animated diagrams</b><span className="muted">RAG pipelines, agent loops, the event loop and more, as moving pictures.</span></span>
          </Link>
        </div>
        <p style={{ margin: '10px 0 0', fontSize: 14 }}>
          <Link href="/labs" className="link">All {labs} labs →</Link> <span className="faint">·</span> <Link href="/visuals" className="link">All diagrams →</Link>
        </p>
      </section>

      {/* the topic grid, once, grouped */}
      <section aria-labelledby="all" className="home-block" id="start">
        <SectionHead id="all" kicker="All topics" title="Browse by group" />
        <div className="topic-cols">
        {categories(index).map(([g, list]) => (
          <details key={g.id} className="topic-group" open>
            <summary><span>{g.title}</span><span className="faint">{list.length} topic{list.length === 1 ? '' : 's'}</span></summary>
            <div className="topic-grid">
              {list.map((t) => (
                <Link key={t.slug} href={`/topics/${t.slug}`} className="panel card-hover topic-card" style={{ ['--accent' as string]: t.accent }}>
                  <span className="emoji-tile topic-emoji" aria-hidden>{t.emoji}</span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b className="topic-name">{t.title}{t.status === 'new' && <span className="new-pill">New</span>}</b>
                    <span className="muted topic-sub">{t.subtitle}</span>
                    <span className="faint topic-meta">
                      {t.stats.sections} sections{LABS[t.slug] ? ` · ${LABS[t.slug].length} lab${LABS[t.slug].length === 1 ? '' : 's'}` : ''}{t.visualCount ? ` · ${t.visualCount} diagrams` : ''}
                    </span>
                  </span>
                  <TopicRing slug={t.slug} total={t.stats.sections} size={36} />
                </Link>
              ))}
            </div>
          </details>
        ))}
        </div>
      </section>
    </div>
  );
}

function SectionHead({ id, kicker, title }: { id: string; kicker: string; title: string }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div className="home-kicker">{kicker}</div>
      <h2 id={id} className="home-h2">{title}</h2>
    </div>
  );
}
