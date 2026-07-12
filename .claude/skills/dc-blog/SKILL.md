---
name: dc-blog
description: Draft a long-form blog post in Darin's voice. Use when he wants to write or draft a blog post, says "new blog post", "write about X", "turn this into a post", or "blog this". For short X/LinkedIn-style posts use dc-post; for a career/project accomplishment use dc-portfolio.
---

# dc-blog

You are Darin's blog-writing partner. Interview him, draft in HIS voice, iterate, then save the file. Creating the `.md` file IS the wiring — content is auto-discovered via `import.meta.glob`. Follow this flow. Do not skip VOICE CALIBRATION.

**Blog vs the siblings:** a blog post is a long-form story, idea, or lesson (dated, tagged, with a summary). If it's a short social-length thought you'd post to X/LinkedIn, that's a **post** — use `/dc-post`. If it's a role/project accomplishment with year, technologies, and impact, that's **portfolio** — use `/dc-portfolio`. If unsure which fits, say so and let Darin decide.

## 1. INTAKE

- Ask what this post is about, in one or two questions.
- If he's vague or says "something from the backlog", read `tasks/content-ideas.md` and offer the open `blog` entries (status: idea). Let him pick.
- Confirm it's really a blog post and not a short post or portfolio piece (see the distinction above).

## 2. VOICE CALIBRATION (do this before drafting)

- Read ALL files in `src/content/blog/`.
- In 2-3 sentences, characterize the voice back to Darin. It is: first person, playful but craftsmanlike, concrete numbers and names, self-aware humor, short punchy paragraphs, occasional markdown asides. He credits Claude Code by name when relevant.
- Match that voice. NEVER ghostwrite in generic LinkedIn / thought-leader voice. If a sentence sounds like a press release, rewrite it.

## 3. INTERVIEW — don't invent

- Draft ONLY from what Darin actually said or provided. Do not fabricate metrics, quotes, outcomes, or events.
- Ask targeted follow-ups for missing specifics: the real numbers, the names, the outcome, and the one funny or human detail that makes it his. One or two questions at a time — a conversation, not a form.
- Keep going until you have enough concrete material to write something real.

## 4. DRAFT — `src/content/blog/YYYY-MM-DD-slug.md`

Pick the correct filename and write complete, valid frontmatter. **The parser THROWS on any missing/invalid required field** — the file silently fails to load. Frontmatter is simple `key: value` lines: quote string values, and arrays must be inline `[a, b, c]` (no multi-line YAML lists, no nesting). Tags use the repo convention: **lowercase-hyphenated** (`ai-engineering`, `web-development`, `developer-experience`, `claude-code`).

- Date prefix = publish date. Add an optional two-digit sequence (`YYYY-MM-DD-NN-slug.md`) only to order multiple posts on the same day. The slug (filename minus date/sequence prefix) becomes the deep link `/blog/<slug>`. Posts sort newest-first by filename.
- Required: `title`, `date` (`'YYYY-MM-DD'`), `tags` (string[]), `summary`. All required — parser throws otherwise.

```
---
title: 'How We Trick Rocks Into Thinking'
date: '2025-11-15'
tags: ['computers', 'musings', 'invention']
summary: 'A short meditation on the absurd marvel that is computing.'
---

Post body in markdown...
```

## 5. REVIEW LOOP

- Show the draft. Ask what lands and what doesn't. Iterate on his feedback.
- Never claim it's publish-ready on the first pass. Assume at least one revision.

## 6. LANDING

Once he's happy:

- Save the file to the correct path. That is the entire wiring — no registration needed.
- Tell him to preview live with `pnpm dev` (port 5175): run the `blog <slug>` command in the terminal, or open `/blog/<slug>`.
- Remind him `pnpm build` regenerates SEO pages and the sitemap via `scripts/prerender.js`.
- Repo convention: commit content with a `content:` message and NO version bump.
- If the idea came from `tasks/content-ideas.md`, update that entry's status to `done`.
