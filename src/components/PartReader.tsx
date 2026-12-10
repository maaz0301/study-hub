'use client';
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import type { Section } from '@/lib/types';
import type { RunKind } from '@/lib/runners';
import { TryIt } from './TryIt';
import { Lesson, patternLabel } from './Lesson';
import { getPref, setPref } from '@/lib/storage';
import { setDone, setLast, useProgress, type Last } from '@/lib/progress';

type Ref = { title: string; href: string };
type Props = { slug: string; partId: string; sections: Section[]; layout: 'qa' | 'lessons'; topicTitle: string; nextPart?: Ref };

/** Progress key: tutorial lessons share "topic:n" with /tutorial/n, other sections are "topic:part/section". */
export const sectionKey = (slug: string, partId: string, s: Section) => (s.lesson && s.n ? `${slug}:${s.n}` : `${slug}:${partId}/${s.id}`);

const LANG_NAME: Record<string, string> = { csharp: 'C#', javascript: 'JavaScript', typescript: 'TypeScript', python: 'Python', sql: 'SQL' };

export function PartReader({ slug, partId, sections, layout, topicTitle, nextPart }: Props) {
  const { done } = useProgress();
  const defaultOpen = useCallback(
    (s: Section) => !s.lesson && ((!s.isQuestion && layout !== 'lessons' && sections.length <= 8) || (!!s.hasVisual && !s.isQuestion && layout !== 'lessons')),
    [layout, sections.length],
  );
  const [open, setOpen] = useState<Record<string, boolean>>(() => Object.fromEntries(sections.map((s) => [s.id, defaultOpen(s)])));
  const [filter, setFilter] = useState('');
  const [flash, setFlash] = useState<string | null>(null);

  // open + scroll to #hash (search results, deep links)
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id || !sections.some((s) => s.id === id)) return;
      setOpen((o) => ({ ...o, [id]: true }));
      setFlash(id);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
      setTimeout(() => setFlash(null), 1700);
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, [sections]);

  const visible = useMemo(() => {
    const f = filter.trim().toLowerCase();
    if (!f) return sections;
    return sections.filter((s) => s.title.toLowerCase().includes(f) || s.summary.toLowerCase().includes(f) || s.html.toLowerCase().includes(f));
  }, [sections, filter]);

  const allOpen = visible.every((s) => open[s.id]);
  const qCount = sections.filter((s) => s.isQuestion).length;

  const hrefOf = (s: Section) => `/topics/${slug}/${partId}#${s.id}`;
  const lastFor = (s: Section): NonNullable<Last> => ({ topic: slug, topicTitle, key: sectionKey(slug, partId, s), title: s.title, href: hrefOf(s), at: new Date().toISOString() });
  const toggle = (s: Section) => {
    // opening a section you have not finished makes it the "Continue" target
    if (!open[s.id] && !done.has(sectionKey(slug, partId, s))) setLast(lastFor(s));
    setOpen((o) => ({ ...o, [s.id]: !o[s.id] }));
  };
  const markDone = (s: Section, value: boolean) => {
    const k = sectionKey(slug, partId, s);
    if (!value) { setDone(k, false); return; }
    // after finishing, "Continue" moves to the next unfinished section, then the next part, then the quiz
    const at = sections.indexOf(s);
    const nextSec = [...sections.slice(at + 1), ...sections.slice(0, at)].find((x) => !done.has(sectionKey(slug, partId, x)));
    const ts = new Date().toISOString();
    const then: Last = nextSec ? lastFor(nextSec)
      : nextPart ? { topic: slug, topicTitle, key: `${slug}:${nextPart.href}`, title: nextPart.title, href: nextPart.href, at: ts }
      : { topic: slug, topicTitle, key: `${slug}:quiz`, title: `Quiz: ${topicTitle}`, href: `/topics/${slug}/quiz`, at: ts };
    setDone(k, true, then);
  };
  const doneCount = sections.filter((s) => done.has(sectionKey(slug, partId, s))).length;

  let lastGroup: string | null | undefined;
  return (
    <div>
      <div className="panel" style={{ padding: 10, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 14, position: 'sticky', top: 72, zIndex: 5 }}>
        <input className="input" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder={`Filter ${sections.length} sections…`} style={{ flex: '1 1 200px', padding: '7px 12px' }} />
        <span className="faint" style={{ fontSize: 12.5 }} aria-live="polite">{doneCount} of {sections.length} done</span>
        <button className="btn btn-sm" onClick={() => setOpen(Object.fromEntries(sections.map((s) => [s.id, !allOpen])))}>
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      {qCount > 0 && layout !== 'lessons' && (
        <p className="faint" style={{ fontSize: 13, margin: '0 0 12px' }}>
          💡 Self-test: read the question, answer it out loud, then click to open the answer.
        </p>
      )}

      <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'minmax(0, 1fr)' }}>
        {visible.map((s, i) => {
          const showGroup = s.group && s.group !== lastGroup && s.group !== s.title;
          lastGroup = s.group;
          return (
            <div key={s.id}>
              {showGroup && <div style={{ fontSize: 12, fontWeight: 750, textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--accent-ink)', margin: i ? '18px 4px 8px' : '0 4px 8px' }}>{s.group}</div>}
              <SectionCard s={s} open={!!open[s.id]} flash={flash === s.id} done={done.has(sectionKey(slug, partId, s))} onToggle={() => toggle(s)} onDone={(v) => markDone(s, v)} />
            </div>
          );
        })}
        {!visible.length && <div className="panel muted" style={{ padding: 24, textAlign: 'center' }}>Nothing matches.</div>}
      </div>
    </div>
  );
}

const SectionCard = memo(function SectionCard({ s, open, flash, done, onToggle, onDone }: { s: Section; open: boolean; flash: boolean; done: boolean; onToggle: () => void; onDone: (v: boolean) => void }) {
  return (
    <article id={s.id} className={`panel sec-card ${flash ? 'flash-target' : ''}`} data-open={open} data-done={done} style={{ overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start' }}>
      <button onClick={onToggle} aria-expanded={open}
        style={{ flex: 1, minWidth: 0, display: 'flex', gap: 10, alignItems: 'flex-start', textAlign: 'left', background: 'none', border: 0, padding: '13px 16px', cursor: 'pointer', color: 'var(--text)' }}>
        <span style={{ flex: 1, fontWeight: 650, fontSize: 15.5, lineHeight: 1.45 }}>
          {s.isQuestion && <span className="q-pill">Q</span>}
          {s.title}
          {s.template?.pattern && <span className="pattern-pill">{patternLabel(s.template.pattern)}</span>}
          {s.hasVisual && <span className="pic-pill">🖼️ picture</span>}
          {s.html.includes('class="code-tabs"') && <span className="pic-pill" style={{ color: 'color-mix(in oklab, #a855f7 80%, var(--text))', background: 'color-mix(in oklab, #a855f7 15%, transparent)' }}>C# + JS</span>}
        </span>
        <span className="chev faint" style={{ fontSize: 14, marginTop: 3 }}>▶</span>
      </button>
      <button className="sec-done" onClick={() => onDone(!done)} aria-pressed={done} aria-label={`Mark "${s.title}" as done`} title={done ? 'Done (click to undo)' : 'Mark as done'}>✓</button>
      </div>
      {open && (s.template ? <Lesson t={s.template} /> : <Body html={s.html} />)}
      {open && (
        <div className="sec-done-bar">
          <button className={`btn btn-sm ${done ? '' : 'btn-primary'}`} onClick={() => onDone(!done)} aria-pressed={done}>{done ? '✓ Done (click to undo)' : '☐ Mark as done'}</button>
        </div>
      )}
    </article>
  );
});

export function Body({ html, className = 'prose-x sec-body sec-pad' }: { html: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const roots: Root[] = [];
    enhance(el, roots);
    // React can re-apply the HTML after this effect (hydration, fast refresh): enhance again when that happens
    const mo = new MutationObserver(() => enhance(el, roots));
    mo.observe(el, { childList: true });
    return () => {
      mo.disconnect();
      setTimeout(() => roots.forEach((r) => r.unmount()), 0);
    };
  }, [html]);
  return <div ref={ref} className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Turn every snippet marked data-run into an editable "Try it Yourself" runner. */
function mountTryIts(el: HTMLElement, roots: Root[]) {
  el.querySelectorAll<HTMLElement>('pre.code-block[data-run]').forEach((pre) => {
    if (pre.dataset.tryit) return;
    pre.dataset.tryit = '1';
    const host = document.createElement('div');
    host.className = 'tryit-host';
    pre.after(host);
    const root = createRoot(host);
    root.render(<TryIt kind={pre.dataset.run as RunKind} initial={pre.querySelector('code')?.textContent || ''} />);
    roots.push(root);
  });
}

function enhance(el: HTMLElement, roots: Root[]) {
  mountTryIts(el, roots);
  {
    // copy buttons
    el.querySelectorAll<HTMLElement>('pre.code-block').forEach((pre) => {
      if (pre.querySelector('.copy-btn')) return;
      const b = document.createElement('button');
      b.className = 'copy-btn';
      b.textContent = 'Copy';
      b.onclick = async () => {
        try {
          await navigator.clipboard.writeText(pre.querySelector('code')?.textContent || '');
          b.textContent = 'Copied ✓';
        } catch {
          b.textContent = 'Press Ctrl+C';
        }
        setTimeout(() => (b.textContent = 'Copy'), 1400);
      };
      pre.appendChild(b);
    });
    // C# / JavaScript tabs (remembers your last choice)
    let preferred = 'csharp';
    preferred = getPref('codeLang') || 'csharp';
    el.querySelectorAll<HTMLElement>('.code-tabs').forEach((box) => {
      if (box.classList.contains('ready')) return;
      const pres = [...box.querySelectorAll<HTMLElement>(':scope > pre.code-block')];
      if (pres.length < 2) return;
      const bar = document.createElement('div');
      bar.className = 'tab-bar';
      bar.setAttribute('role', 'tablist');
      const show = (lang: string) => {
        const target = pres.find((p) => p.dataset.lang === lang) || pres[0];
        pres.forEach((p) => p.classList.toggle('active', p === target));
        bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.lang === target.dataset.lang)));
      };
      pres.forEach((p) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.lang = p.dataset.lang || '';
        b.setAttribute('role', 'tab');
        b.textContent = LANG_NAME[p.dataset.lang || ''] || p.dataset.lang || 'code';
        b.onclick = () => {
          show(b.dataset.lang!);
          setPref('codeLang', b.dataset.lang!);
        };
        bar.appendChild(b);
      });
      box.prepend(bar);
      box.classList.add('ready');
      show(preferred);
    });
  }
}
