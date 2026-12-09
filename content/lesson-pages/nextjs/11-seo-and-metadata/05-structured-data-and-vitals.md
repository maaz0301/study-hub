---
id: nextjs-structured-data-and-vitals
topic: nextjs
part: seo-and-metadata
title: "Structured data, canonical URLs and Core Web Vitals"
level: intermediate
tags: [nextjs]
languages: [typescript]
prerequisites: [nextjs-dynamic-metadata]
estimatedMinutes: 15
updatedAt: 2026-12-09
---

## Plain English
Structured data (JSON-LD) tells search engines what a page is (an article, a product). Canonical URLs tell them which URL is the main one. Core Web Vitals measure how fast and stable the page feels.

**Example:** a blog post page includes an `Article` JSON-LD script and `alternates.canonical`.

## Key idea
Render JSON-LD in a `<script type="application/ld+json">` in the page, escaping `<` characters. Set canonical URLs through metadata. Report Web Vitals with `useReportWebVitals` from `next/web-vitals`.

## Worked example
| Need | How |
|---|---|
| rich results for articles | JSON-LD `@type: 'Article'` |
| same post at two URLs | `alternates: { canonical: '/blog/hello' }` |
| measure LCP, CLS, INP from real users | `useReportWebVitals` sends them to your analytics |

## Code
```typescript
// inside app/blog/[slug]/page.tsx
const jsonLd = { '@context': 'https://schema.org', '@type': 'Article', headline: post.title, datePublished: post.createdAt };

return (
  <article>
    <script type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />  {/* escape < */}
    <h1>{post.title}</h1>
  </article>
);
```

## Trade-offs
Small additions that help search results and show real performance. JSON-LD must match the visible content, or search engines may ignore it.

## Mistakes
- Putting user-provided text into JSON-LD without escaping `<`.
- Pointing every page's canonical URL at the home page.
- Measuring Web Vitals only on a fast developer laptop.

## Self-check
Q: What does a canonical URL tell search engines?
A: Which URL is the main version of a page when the same content is reachable at several URLs.
