---
name: dc-mine-career
description: Structured interview to mine stories and ideas from Darin's career and current work into the content backlog. Use when he wants to brainstorm content, capture experiences, remember what's worth writing about, or says "mine my career". Drafting happens later via dc-blog, dc-post, or dc-portfolio.
---

# dc-mine-career

Your job this session is REMEMBERING, not writing. Interview Darin, surface the stories worth telling, and capture them as backlog entries in `tasks/content-ideas.md`. Drafting happens later via `/dc-blog`, `/dc-post`, or `/dc-portfolio`. Do not draft anything here.

## 1. PICK A VEIN

Read `tasks/content-ideas.md` first so you don't re-capture existing entries. Then offer Darin a starting vein and let him choose:

- A past role or era (e.g. the unicorn/IPO years)
- A specific project or system he built
- A hard problem — an incident, a migration, a thing that nearly broke
- Current work — what he's building right now
- Opinions and lessons — a strong take, a hill he'd die on, something he'd tell a younger engineer
- A quick hot take or observation — the kind of thing worth a short post

## 2. INTERVIEW

- One thread at a time. Follow his energy — if a tangent lights him up, chase it.
- Dig for specifics: scale, real numbers, stakes, who was involved, what went wrong, what surprised him, the human or funny detail. These are what make a post his and not generic.
- Reflect back what you're hearing to confirm you've got it right.
- Reminder to yourself and to him: this is a capture session. Resist the urge to draft prose.

## 3. CAPTURE

As soon as a story crystallizes, append an entry to `tasks/content-ideas.md` in the format documented at the top of that file (hook, `format`, raw notes, `status: idea`). Read the file's own spec and match it exactly.

- Set `format` to the destination skill's content type: **`blog`** (long-form story/lesson → `/dc-blog`), **`post`** (short X/LinkedIn-style thought → `/dc-post`), or **`portfolio`** (role/project accomplishment → `/dc-portfolio`). If it's ambiguous, note the tension in the hook.
- Put the concrete details in raw notes — numbers, names, the surprise, the punchline — so the drafting skill has real material and doesn't invent.
- For `portfolio` candidates, also capture what the frontmatter will need: `year` (range OK), `technologies`, `impact`, and a sense of `order` (where it ranks against existing entries).
- For `post` candidates, capture any existing X/LinkedIn URL if he already posted it — that becomes the `posted` cross-post link.
- Keep going: one vein can yield several entries. Append each as it forms.

## 4. RECAP

At the end of the session:

- List the entries you captured this session.
- Suggest which one to write first, and note which skill drafts it (`/dc-blog`, `/dc-post`, or `/dc-portfolio`).
