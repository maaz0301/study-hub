// Converts old-format problems in content/authored/<topic>.md into lesson-template Markdown files
// (content/lesson-pages/<topic>/<n>-<name>.md), one per "## " section of a "# " part.
// The drafts are a starting point: read each one, then fill in "Common mistakes" (marked TODO).
//
//   node scripts/convert-lessons.mjs --topic leetcode --part "Easy problems"          (writes new files only)
//   node scripts/convert-lessons.mjs --topic leetcode --part "Easy problems" --force  (overwrites)
//
// The build uses a lesson page in place of the old section with the same number or title,
// so content can be migrated one file at a time.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const arg = (name) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : undefined; };
const topic = arg('topic');
const partTitle = arg('part');
const force = process.argv.includes('--force');
if (!topic || !partTitle) {
  console.error('Usage: node scripts/convert-lessons.mjs --topic <slug> --part "<# heading>" [--force]');
  process.exit(1);
}

const slugify = (s) => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70);
const srcFile = path.join(ROOT, 'content', 'authored', `${topic}.md`);
if (!fs.existsSync(srcFile)) { console.error(`Only Markdown topics can be converted: ${srcFile} not found`); process.exit(1); }
const src = fs.readFileSync(srcFile, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
const load = async (file, key) => (fs.existsSync(file) ? (await import(pathToFileURL(file).href))[key] : {});
const simple = await load(path.join(ROOT, 'content', 'simple', `${topic}.mjs`), 'simple');
const jsSolutions = await load(path.join(ROOT, 'content', 'authored', `${topic}.js-solutions.mjs`), 'default');

// | 206 | Reverse Linked List | Easy | reversal |  -> level and pattern by problem number
const table = {};
for (const m of src.matchAll(/^\|\s*(\d+)\s*\|[^|]+\|\s*(Easy|Medium|Hard)\s*\|\s*([^|]+?)\s*\|$/gm)) table[m[1]] = { level: m[2], pattern: m[3] };
const LEVEL = { Easy: 'beginner', Medium: 'intermediate', Hard: 'advanced' };
const MINUTES = { Easy: 10, Medium: 15, Hard: 25 };

// the "# partTitle" chunk, split into "## " sections
const parts = src.split(/^# +/m);
const part = parts.find((p) => p.split('\n')[0].trim().toLowerCase() === partTitle.toLowerCase());
if (!part) { console.error(`No "# ${partTitle}" heading in ${path.basename(srcFile)}`); process.exit(1); }
const partId = slugify(partTitle);
const sections = part.split(/^## +/m).slice(1);

const grab = (text, label) => {
  const re = new RegExp(`\\*\\*${label}:?\\*\\*:?\\s*([\\s\\S]*?)(?=\\s*\\*\\*[A-Z][\\w -]*:?\\*\\*|\\n\\n|$)`);
  const m = re.exec(text);
  return m ? m[1].trim() : '';
};
const fences = (text) => [...text.matchAll(/```(\w*)\n([\s\S]*?)```/g)].map((m) => ({ lang: m[1], code: m[2].replace(/\s+$/, ''), index: m.index, end: m.index + m[0].length }));
const tidy = (s) => s.replace(/`\s{2,}/g, '` ').replace(/ {2,}/g, ' ').trim();

const outDir = path.join(ROOT, 'content', 'lesson-pages', topic);
fs.mkdirSync(outDir, { recursive: true });
const today = new Date().toISOString().slice(0, 10);
let wrote = 0;
for (const sec of sections) {
  const title = sec.split('\n')[0].trim();
  const body = sec.slice(title.length);
  const num = (/^(\d+)\./.exec(title) || [])[1];
  const name = title.replace(/^\d+\.\s*/, '');
  const id = `${topic}-${slugify(title)}`;
  const file = path.join(outDir, `${slugify(title)}.md`);
  if (fs.existsSync(file) && !force) { console.log(`- ${path.relative(ROOT, file)} exists, skipped (use --force)`); continue; }

  const info = table[num] || {};
  const x = simple[num] || simple[title] || null;
  const blocks = fences(body);
  const pictureAt = body.indexOf('**Picture:**');
  const picture = pictureAt >= 0 ? blocks.find((b) => b.index > pictureAt) : null;
  const code = blocks.filter((b) => b !== picture && ['csharp', 'javascript', 'python', 'typescript', 'sql'].includes(b.lang));
  const js = jsSolutions[num] || jsSolutions[title];

  const asks = tidy(grab(body, 'What it asks'));
  const example = tidy(grab(body, 'Example'));
  const idea = tidy(grab(body, 'Idea'));
  const why = tidy(grab(body, 'Why it works'));
  const steps = (/\*\*Step-by-step explanation:\*\*\s*\n([\s\S]*?)(?=\n\*\*|\n```|$)/.exec(body) || [])[1];
  const dry = (/(\*\*Dry run[\s\S]*?)(?=\n\n(?!\|)(?:```|\*\*Complexity)|$)/.exec(body) || [])[1];
  const complexity = tidy(grab(body, 'Complexity'));
  const edge = tidy(grab(body, 'Edge cases'));
  const follow = tidy(grab(body, 'Follow-up'));

  const out = [
    '---',
    `id: ${id}`,
    `topic: ${topic}`,
    `part: ${partId}`,
    `title: "${title.replace(/"/g, '\\"')}"`,
    `level: ${LEVEL[info.level] || 'beginner'}`,
    info.pattern ? `pattern: ${slugify(info.pattern)}` : null,
    `tags: [${topic === 'leetcode' ? 'linked-list' : topic}]`,
    `languages: [${[...new Set([...code.map((c) => c.lang), ...(js ? ['javascript'] : [])])].join(', ')}]`,
    'prerequisites: []',
    `estimatedMinutes: ${MINUTES[info.level] || 10}`,
    `updatedAt: ${today}`,
    '---',
    '',
    '## Plain English',
    [x?.words, asks].filter(Boolean).join(' ') || name,
    example ? `\n**Example:** ${example}` : '',
    '',
    '## Key idea',
    [idea, why].filter(Boolean).join(' ') || 'TODO: the one insight that makes it work.',
    '',
    picture ? `## Diagram\n\`\`\`text\n${picture.code}\n\`\`\`\n` : null,
    '## Dry run',
    steps ? steps.trim().replace(/\n\n(?=\d+\.)/g, '\n') : (x?.steps || []).map((t, i) => `${i + 1}. ${t}`).join('\n'),
    dry ? `\n${dry.trim()}` : '',
    '',
    '## Code',
    ...code.map((c) => `\`\`\`${c.lang}\n${c.code}\n\`\`\`\n`),
    js ? `\`\`\`javascript\n${js.trim()}\n\`\`\`\n` : null,
    '## Complexity',
    [complexity || (x ? `O(${x.time.replace(/^O\(|\)$/g, '')}) time, ${x.space} space.` : ''), follow ? `Follow-up: ${follow}` : ''].filter(Boolean).join(' '),
    '',
    '## Mistakes',
    edge ? `- Not testing the edge cases: ${edge.replace(/\.$/, '')}.` : null,
    '- TODO: add one to three mistakes people usually make.',
    '',
    '## Self-check',
    x?.qa?.[0] ? `Q: ${x.qa[0][0]}\nA: ${x.qa[0][1]}` : 'Q: TODO\nA: TODO',
    '',
  ].filter((l) => l !== null).join('\n').replace(/\n{3,}/g, '\n\n');
  fs.writeFileSync(file, out);
  wrote++;
  console.log(`✓ ${path.relative(ROOT, file)}`);
}
console.log(`${wrote} lesson file(s) written. Fill in the TODO lines, then run the build.`);
