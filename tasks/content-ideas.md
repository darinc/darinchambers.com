# Content Ideas — Backlog

This is Darin's content backlog. Entries are written here by the `/dc-mine-career` skill
(career-mining interviews) and consumed by the drafting skills — `/dc-blog`, `/dc-post`,
or `/dc-portfolio` — which turn a chosen entry into an actual blog post, short post, or
portfolio piece. Add ideas freely; each stays `idea` until it's drafted, then flips to
`done`.

## Entry format

Each idea is one `###` section:

```
### <short title>

- **hook:** one sentence on why this is worth writing / the angle.
- **format:** blog | post | portfolio
- **raw notes:** the concrete material — numbers, names, stakes, what went wrong,
  the surprising or funny detail. For portfolio: also year (range OK), technologies,
  impact, and rough order vs existing entries.
- **status:** idea | done | example
```

---

### Building a terminal portfolio site with an AI pair

- **hook:** An infra/leadership guy — not a front-end dev — shipped a dual-interface
  terminal website by delegating the grunt work to Claude Code, with 1,300+ unit tests
  as the safety net for creative speed.
- **format:** blog
- **raw notes:** Vision was a clickable site that is ALSO a working emulated terminal
  with a real virtual filesystem and command pipeline. Vanilla TypeScript + Vite +
  Vitest, no framework. The interesting tension: past projects in an unfamiliar domain
  died incomplete; the AI pair let the vision actually ship. The tests became the thing
  that made fearless refactoring possible. Angle = love letter to the developer
  community whose collective code makes these tools possible.
- **status:** example
