<div align="center">

# Darin Chambers — Terminal Portfolio

A real, working terminal in your browser: virtual filesystem, Unix-style pipes, tab completion, themes, and games — built with zero frameworks.

[**Live Demo**](https://darinchambers.com) · [**Use as a Template**](#use-this-as-a-template) · [**Architecture**](ARCHITECTURE.md)

[![CI](https://github.com/darinc/darinchambers.com/actions/workflows/ci.yml/badge.svg)](https://github.com/darinc/darinchambers.com/actions/workflows/ci.yml)
[![Deploy](https://github.com/darinc/darinchambers.com/actions/workflows/deploy.yml/badge.svg)](https://github.com/darinc/darinchambers.com/actions/workflows/deploy.yml)
[![Version](https://img.shields.io/github/package-json/v/darinc/darinchambers.com)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

<a href="https://darinchambers.com"><img src="docs/assets/terminal-screenshot.png" alt="Terminal portfolio showing the interactive command-line interface in the browser" width="800"></a>

</div>

This is a terminal-inspired portfolio website built with vanilla TypeScript, Vite, and Vitest. It simulates a Unix-like environment in the browser — a hierarchical virtual filesystem, a command execution pipeline with real piping, tab completion, persistent settings, switchable themes, a screensaver, and a couple of games. No React, no Vue, no framework of any kind.

## Table of Contents

- [Features](#features)
- [Built With](#built-with)
- [Quick Start](#quick-start)
- [Available Commands](#available-commands)
- [Try These](#try-these)
- [Customization](#customization)
- [Project Structure](#project-structure)
- [Code Quality](#code-quality)
- [Use This as a Template](#use-this-as-a-template)
- [Documentation](#documentation)
- [License](#license)

## Features

- **Real terminal** — 42 commands with a Unix-like execution pipeline
- **Virtual filesystem** — hierarchical tree with `ls`, `cd`, `cat`, `tree`, `mkdir`, `rm`, and more
- **Command piping** — chain commands with `|`, exactly like a shell (`cat CHANGELOG.md | render`)
- **Tab completion** — for commands, paths, and arguments, plus arrow-key history
- **Markdown rendering** — content is authored in Markdown and rendered in-terminal
- **Six themes** — Green, Amber, White, Cyan, Paper, and DC, switchable at runtime
- **Games & screensaver** — Polar Tetris, Conway's Game of Life, and an idle Matrix-rain screensaver
- **Accessibility** — reduced-motion support, keyboard navigation, and visible focus, built to WCAG 2.1 AA guidelines (not formally audited)
- **Strict TypeScript** — strict mode, zero `any` usage, multi-layer XSS protection

## Built With

- **[TypeScript](https://www.typescriptlang.org/) 5.x** — strict mode, zero `any`
- **[Vite](https://vite.dev/)** — build tool and dev server
- **[Vitest](https://vitest.dev/)** — unit testing
- **[marked](https://marked.js.org/)** — Markdown parsing
- **[figlet](https://github.com/patorjk/figlet.js)** — ASCII-art text
- **[DOMPurify](https://github.com/cure53/DOMPurify)** — HTML sanitization
- **No framework** — vanilla JavaScript/TypeScript throughout

## Quick Start

### Prerequisites

- Node.js 20+ (CI tests on 22)
- pnpm 11.x (pinned via the `packageManager` field; run `corepack enable` to auto-provision)

### Installation

```bash
# Clone the repository
git clone https://github.com/darinc/darinchambers.com.git
cd darinchambers.com

# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

Visit `http://localhost:5175`.

### Development Commands

```bash
pnpm dev                 # Start dev server
pnpm build               # Production build (tsc + vite + prerender)
pnpm test                # Run tests in watch mode
pnpm test:coverage       # Coverage report
pnpm lint                # Run ESLint
pnpm validate            # type-check + lint + format:check + tests
```

## Available Commands

Run `help` for the full list, or `man <command>` for details on any single command. Tab completion and arrow-key history make discovery quick.

| Category        | Commands                                                                                                                            |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Core**        | `help`, `clear`, `alias`, `date`, `echo`, `env`, `exit`, `export`, `history`, `man`, `render`, `sudo`, `unalias`, `which`, `whoami` |
| **File System** | `cat`, `cd`, `ls`, `mkdir`, `pwd`, `rm`, `rmdir`, `tree`                                                                            |
| **Content**     | `about`, `blog`, `changelog`, `contact`, `games`, `portfolio`, `posts`, `settings`                                                  |
| **Novelty**     | `boot`, `bsod`, `ddate`, `figlet`, `life`, `lolcat`, `make`, `matrix`, `polartetris`, `reboot`, `shutdown`                          |

## Try These

Paste these into the terminal to get a feel for it:

```bash
figlet hello | lolcat     # ASCII-art banner, piped through a rainbow colorizer
cat CHANGELOG.md | render # Read a Markdown file and render it in-terminal
matrix                    # Matrix rain (also the idle screensaver)
polartetris               # Play Tetris, in the terminal
life                      # Conway's Game of Life
settings theme amber      # Switch to the amber CRT theme
```

## Customization

Click the gear icon or use the `settings` command:

```bash
settings                 # Open the settings panel
settings theme amber     # Change theme
settings font-size 16    # Adjust font size (8–24px)
```

Settings persist to `localStorage` and are mirrored into the virtual filesystem.

## Project Structure

```
darinchambers.com/
├── src/
│   ├── animations/      # Screensaver animations (Matrix rain, etc.)
│   ├── commands/        # 42 command implementations (core, fs, local, novelty)
│   ├── components/      # UI components (Terminal, input, output, games)
│   ├── content/         # Markdown content (blog, portfolio, posts)
│   ├── games/           # Interactive games (Polar Tetris)
│   ├── utils/           # Filesystem, markdown, parsers, managers
│   └── types/           # TypeScript interfaces
├── tests/               # Unit test suite (80%+ coverage gate)
└── public/              # Static assets
```

## Code Quality

- **Strict TypeScript** — strict mode, zero `any` usage
- **1,900+ tests across 90+ test files** — 80% coverage gate (currently 90%+)
- **Multi-layer XSS protection** — DOMPurify sanitization plus a build-time Content Security Policy `<meta>` tag
- **Clean dependencies** — `pnpm audit --prod` reports no known vulnerabilities
- **~125KB gzipped bundle** (JS + CSS) — no framework overhead

## Use This as a Template

Want your own terminal portfolio? Fork the repo, then:

```bash
pnpm install
pnpm reset-content     # clear the example blog posts, posts, and projects
```

Then edit one file — `src/site.config.json` — to swap in your name, terminal username, domain, socials, and tagline. See [TEMPLATE.md](TEMPLATE.md) for the full guide, including the short list of values (icons, DNS/npm metadata) that live outside the config.

## Documentation

- [TEMPLATE.md](TEMPLATE.md) — Fork it and make it your own
- [ARCHITECTURE.md](ARCHITECTURE.md) — System design and patterns
- [API.md](API.md) — Public interfaces for extending commands, the filesystem, and settings
- [CONTRIBUTING.md](CONTRIBUTING.md) — Development guidelines
- [DEPLOYMENT.md](DEPLOYMENT.md) — GitHub Pages deployment
- [SECURITY.md](SECURITY.md) — Security policy and reporting
- [CHANGELOG.md](CHANGELOG.md) — Version history
- [TODO.md](TODO.md) — Development backlog

## License

MIT License — see [LICENSE](LICENSE).

## Author

**Darin Chambers**

- [darinchambers.com](https://darinchambers.com)
- [@darinc](https://github.com/darinc)
- [linkedin.com/in/darinchambers](https://www.linkedin.com/in/darinchambers/)
