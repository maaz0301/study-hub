# Writing a lesson

Every lesson reads the same way. You write one Markdown file; the site renders it with the lesson template.

## Where

`content/lesson-pages/<topic>/<anything>.md`, for example `content/lesson-pages/leetcode/206-reverse-linked-list.md`.

The build puts the lesson in topic `topic`, part `part`:

- If that part already has a section with the same problem number (`206.`) or the same title, the lesson **replaces** it. The section keeps its id, so links, search results and saved progress keep working.
- Otherwise the lesson is **added** at the end of the part. A part id that does not exist yet creates a new part (set `partTitle` to name it).

Old-format sections that have no lesson file keep rendering exactly as before, so content can be migrated one file at a time.

## Front matter

```yaml
---
id: leetcode-206-reverse-linked-list     # unique; other lessons use it in prerequisites
topic: leetcode                          # a topic id from content/registry.json
part: easy-problems                      # the part id (the last piece of the part URL)
title: "206. Reverse Linked List"
level: beginner                          # beginner | intermediate | advanced
pattern: reversal                        # shown as the pattern badge (coding problems)
tags: [linked-list, pointers]
languages: [csharp, javascript]
prerequisites: [leetcode/visual-guide-four-pointer-patterns]   # lesson ids, topic ids or topic/part
estimatedMinutes: 10
updatedAt: 2026-12-09
---
```

Only `id`, `topic`, `part` and `title` are required.

## Blocks

Use these `##` headings. They always render in this order, whatever order you write them in. All are required except Diagram.

| Heading | What goes in it | Length |
|---|---|---|
| `## Plain English` | What it is or what the problem asks, no jargon. Add an `**Example:**` line. | 1-3 sentences |
| `## Key idea` | The one insight that makes it work | 1-2 sentences |
| `## Diagram` | Optional. A ```` ```text ```` picture. Animated diagrams from `scripts/diagrams.mjs` that match the title are added automatically. | |
| `## Dry run` (or `## Worked example`) | A small input traced step by step in a table | 3-6 rows |
| `## Code` | One fenced block per language; two or more become tabs. Comment the lines. | short, runnable |
| `## Complexity` | Time and space, or pros and cons | 1-3 lines |
| `## Mistakes` | What people usually get wrong | 2-4 bullets |
| `## Self-check` | `Q: ...` on one line, `A: ...` on the next. The answer is hidden until clicked. | 1 question |

The build stops with a message naming the file if a required block is missing, a heading is unknown, or an id is used twice. It warns about lines that still say TODO.

## Converting old content

```
node scripts/convert-lessons.mjs --topic leetcode --part "Medium problems, part 1"
```

This writes a draft lesson file for every `##` problem under that `#` heading in `content/authored/<topic>.md`, using the old text, the simple view (`content/simple/`) and the JavaScript solutions. Existing files are skipped unless you pass `--force`. Read each draft, tidy the Plain English and Key idea, turn the dry run into a table, and replace the TODO in Mistakes.
