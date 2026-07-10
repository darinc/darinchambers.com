# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a terminal-inspired portfolio website built with vanilla TypeScript, Vite, and Vitest. It simulates a Unix-like terminal environment in the browser with a real virtual file system, command execution pipeline, and persistent state management.

**Tech Stack:**

- TypeScript 5.7.3 (strict mode, zero `any` usage)
- Vite 7.2.1 (build tool)
- Vitest 4.0.4 (testing)
- No framework - vanilla JavaScript/TypeScript
- Dependencies: marked (markdown), figlet (ASCII art), DOMPurify (XSS protection)

**Bundle Size:** ~125KB gzipped (~417KB raw)
**Test Coverage:** 80%+ target (90%+ current, 60+ test files)
**Deployment:** GitHub Pages

## Development Commands

### Essential Commands

```bash
# Development
pnpm dev              # Start dev server on http://localhost:5175
pnpm dev:host         # Start dev server with network access

# Building
pnpm build            # Production build (runs tsc + vite build)
pnpm preview          # Preview production build locally

# Testing
pnpm test             # Run tests in watch mode
pnpm test:run         # Run tests once (use in CI/pre-commit)
pnpm test:coverage    # Generate coverage report
pnpm test:ui          # Open Vitest UI

# Linting and Formatting
pnpm lint             # Run ESLint
pnpm lint:fix         # Fix ESLint errors
pnpm format           # Format with Prettier
pnpm format:check     # Check formatting

# Type Checking
pnpm type-check       # Run TypeScript compiler (no emit)
pnpm type-coverage    # Check type coverage (requires 95%+)

# Validation (runs all checks)
pnpm validate         # type-check + lint + format:check + test:run
```

### Running Single Tests

```bash
# Run a specific test file
pnpm test:run tests/unit/commands/core/help.test.ts

# Run tests matching a pattern
pnpm test -- --grep "CommandParser"
```

## Architecture Overview

### Core Design Patterns

1. **Command Pattern**: Each terminal command implements the `Command` interface with `name`, `description`, and `execute()` method
2. **Dependency Injection**: Components receive dependencies via constructor injection
3. **Adapter Pattern**: `MarkedAdapter` wraps the `marked` library behind the stable `MarkdownService` API
4. **Virtual File System**: Hierarchical tree structure with Map-based storage for O(1) lookups

### Key Components

**Terminal Stack:**

```
Terminal (orchestrator)
├── TerminalInput (keyboard input, history, tab completion)
├── TerminalOutput (render output, sanitize HTML)
├── ScreensaverManager (idle detection, screensaver activation)
└── CommandExecutor (parse, expand aliases/vars, execute)
    └── CommandDispatcher (route to specific command)
        └── Command implementations (42 commands)
```

**State Management:**

- `siteConfig` (`src/site.config.ts` ← `src/site.config.json`): single source of truth for personalized identity (username, display name, tagline, domain, email, socials, default theme). Drives `PATHS`, the prompt/env, prerender SEO, and the deploy domain — renaming the username is a one-file edit guarded by `tests/unit/site-config-integrity.test.ts`. See `TEMPLATE.md`.
- `SettingsManager`: localStorage + virtual filesystem (`~/.settings`)
- `EnvVarManager`: Environment variables ($HOME, $PWD, etc.)
- `AliasManager`: Command aliases (`/home/guest/.alias`)
- `ThemeManager`: CSS variables for themes
- `Router`: Browser History API for URL state
- `ScreensaverManager`: Activity monitoring and screensaver control
- `ActivityMonitor`: DOM event tracking for user activity

**Virtual File System:**

```
/
└── home/
    └── darin/
        ├── about.md, contact.md, skills.md, help.md
        ├── .terminalrc (settings JSON)
        ├── .env (environment variables)
        ├── .bash_aliases (command aliases)
        ├── portfolio/*.md (lazy loaded)
        └── blog/*.md (lazy loaded)
```

### Command Execution Pipeline

```
User Input → TerminalInput
  → Terminal.executeCommand()
  → CommandExecutor.execute()
     ├→ AliasManager.resolve() (expand aliases)
     ├→ EnvVarManager.expandVariables() (replace $VAR)
     └→ CommandParser.parse() (parse args, flags)
  → CommandDispatcher.dispatch()
  → Command.execute()
  → TerminalOutput.append() (sanitize + render)
```

### Command Piping

Commands support Unix-like piping via `|`:

```bash
cat file.md | render    # Read file, pipe to render command
ls -la | render         # List files, pipe to render
```

Implementation: `PipelineParser.ts` splits by `|`, passes stdout as stdin to next command.

## Code Organization

### Directory Structure

```
src/
├── animations/        # Screensaver animations (Matrix rain, etc.)
├── commands/          # Command implementations (42 commands)
│   ├── core/         # Core terminal commands (echo, date, env, export, etc.)
│   ├── fs/           # File system commands (ls, cd, pwd, cat, tree)
│   ├── local/        # Content commands (about, blog, portfolio, contact, settings)
│   └── novelty/      # Fun commands (matrix, figlet, ddate, polartetris)
├── components/        # UI components (Terminal, TerminalInput, TerminalOutput, GameController, etc.)
├── content/           # Markdown content
│   ├── blog/         # Blog posts (YYYY-MM-DD-NN-slug.md format)
│   └── portfolio/    # Portfolio projects (slug.md format)
├── games/             # Interactive games (Polar Tetris: engine, sound, high score)
├── utils/             # Utilities
│   ├── fs/           # Virtual file system (FileSystemService, FileSystemInitializer)
│   ├── markdown/     # Frontmatter parsing + HTML escaping (shared by MarkedAdapter)
│   └── screensaver/  # Screensaver system (ScreensaverManager, ActivityMonitor)
├── styles/            # CSS
├── types/             # TypeScript interfaces
└── main.ts            # Application entry point
```

### File Naming Conventions

- **TypeScript files**: PascalCase for classes (`CommandParser.ts`, `FileSystemService.ts`)
- **Test files**: Same name as source + `.test.ts` (`CommandParser.test.ts`)
- **Components**: PascalCase (`Terminal.ts`, `TerminalInput.ts`)
- **Constants**: `constants.ts`

### Import Patterns

```typescript
// External imports first
import { marked } from 'marked';
import DOMPurify from 'dompurify';

// Internal type imports
import type { Command } from './Command';
import type { IFileSystem } from './utils/fs/IFileSystem';

// Internal implementation imports
import { FileSystemService } from './utils/fs/FileSystemService';
import { MarkdownService } from './utils/MarkdownService';
```

## Adding New Features

### Adding a New Command

1. **Create command file** in appropriate category (core/fs/local/novelty):

   ```typescript
   // src/commands/category/mycommand.ts
   import type { Command } from '../Command';

   export const myCommand: Command = {
     name: 'mycommand',
     description: 'Brief description',
     execute: (args: string[], stdin?: string) => {
       // Implementation
       return { output: 'result' };
     },
   };
   ```

2. **Register in `src/main.ts`**:

   ```typescript
   import { myCommand } from './commands/category/mycommand';
   terminal.registerCommands([
     // ... existing commands
     myCommand,
   ]);
   ```

3. **Add to virtual file system** in `src/utils/fs/FileSystemInitializer.ts` so `which` and `ls /usr/bin/` work:
   - Core/fs/novelty commands → add to `/usr/bin/` section:
     ```typescript
     bin.children!.set('mycommand', this.createFileNode('mycommand', '[Core command: mycommand]'));
     ```
   - Local/content commands → add to `/usr/local/bin/` section:
     ```typescript
     localBin.children!.set('mycommand', this.createFileNode('mycommand', '[Custom command: mycommand]'));
     ```

4. **Implement `--help` flag** so `man <command>` and `help <command>` work. Handle via `CommandArgs.hasFlag('help')` and return Usage, Description, Options, and Examples sections.

5. **Add tests** in `tests/unit/commands/category/mycommand.test.ts`

6. **Update help** in `src/content/help.md` (if user-facing)

### Adding Blog Posts

Blog posts use a specific naming convention:

**Format:** `YYYY-MM-DD-slug.md` (with an optional `-NN` sequence: `YYYY-MM-DD-NN-slug.md`)

- `YYYY-MM-DD`: Publication date (ISO 8601)
- `NN` (optional): Two-digit sequence number (01, 02, etc.) for ordering multiple posts on the same day. The slug regex in `src/utils/frontmatter.ts` treats it as optional, and most existing posts omit it.
- `slug`: URL-friendly identifier (lowercase, hyphens)

**Example:** `2025-11-15-we-trick-rocks-into-thinking.md` (or, with a sequence, `2025-09-20-01-building-a-minimal-production-graph-library.md`)

**Frontmatter:**

```yaml
---
title: 'Post Title'
date: '2025-11-07'
tags: ['ai', 'web-development', 'developer-experience']
summary: 'Brief description (1-2 sentences)'
---
```

**Tag conventions:**

- Tags are lowercase; multi-word tags use hyphens (`web-development`, `developer-experience`, `ai-engineering`)
- Single-word tags are plain lowercase (`ai`, `testing`, `terminal`)

Posts are sorted by filename in reverse order (newest first).

### Adding Portfolio Projects

**Format:** `slug.md` (no date prefix)

**Frontmatter:**

```yaml
---
id: project-slug
title: 'Project Title'
summary: 'One or two sentences framing the challenge and the outcome.'
technologies: ['Tech1', 'Tech2']
impact: 'Brief impact statement'
year: '2018-2022'
order: 1
tags: ['tag1', 'tag2']
---
```

**Required vs optional** (source of truth: `isPortfolioFrontmatter` in `src/utils/PortfolioParser.ts`): `id`, `title`, `summary`, `technologies` (string array), `year` (string, may be a range like `'2018-2022'`), and `order` (number, controls ascending sort and display numbering) are all **required**; `impact` and `tags` are optional. A file whose frontmatter fails validation throws at runtime and is skipped by `scripts/prerender.js`.

## Code Style and Best Practices

### TypeScript

- **Strict mode enabled**: No `any` types allowed
- **Prefer interfaces** for object shapes that may be extended
- **Prefer type aliases** for unions, intersections, or mapped types
- **Use type guards** for runtime validation
- **Explicit return types** on public functions

### Naming Conventions

- **Classes**: PascalCase (`CommandDispatcher`, `FileSystemService`)
- **Interfaces**: PascalCase, `I` prefix for abstract interfaces (`IFileSystem`)
- **Functions**: camelCase (`executeCommand`, `parseArgs`)
- **Variables**: camelCase (`currentPath`, `isDirectory`)
- **Constants**: UPPER_SNAKE_CASE (`DEFAULT_SETTINGS`, `PATHS`)

### Error Handling

- Use custom error classes when appropriate
- Always handle errors explicitly
- Provide meaningful error messages
- Return `{ output: errorMessage, error: true }` for command errors

### Security

**Multi-layer XSS Protection:**

1. HTML escaping (`htmlEscape.ts`)
2. DOMPurify sanitization (`sanitizeHtml.ts`) before `innerHTML`
3. Content Security Policy (CSP) injected as a `<meta http-equiv>` at build time by `scripts/prerender.js` (GitHub Pages ignores `public/_headers`)
4. No inline event handlers (use event delegation)

**Input Validation:**

- Environment variables: Regex validation
- Font size: Range 8-24px
- Paths: Normalized to prevent directory traversal

### Testing

- **Coverage requirement**: 80% for new code (current: 90%+)
- **Test structure**: Arrange-Act-Assert pattern
- **Use descriptive test names**: "should return error when path is invalid"
- **Test edge cases**: Empty inputs, null, undefined, errors
- **Mock dependencies**: Use test helpers in `tests/helpers/`

**Test helpers:**

- `tests/helpers/dom-setup.ts`: DOM setup/cleanup
- `tests/helpers/mock-filesystem.ts`: Mock file system

## Common Development Tasks

### Running the Development Server

The dev server runs on port 5175. If you need to access it from another device on the network, use `pnpm dev:host`.

### Building for Production

The build process:

1. TypeScript compilation (`tsc --project tsconfig.build.json`) - type checking only
2. Vite build - bundles and minifies
3. Output to `dist/` directory

**Important files for deployment:**

- `public/_redirects`: SPA routing configuration (`/* /index.html 200`)
- `public/_headers`: Cloudflare/Netlify header format — **not honored by GitHub Pages**. The CSP is shipped instead via a `<meta>` tag injected in `scripts/prerender.js`. Header-only protections (HSTS, X-Frame-Options) cannot be delivered on GitHub Pages.

### Adding a New Theme

1. Add theme preset to `src/utils/ThemeManager.ts` in `initializePresets()`
2. Aim for WCAG AA contrast (use a contrast checker — not all presets are formally verified)
3. Add the preset name to `ThemePresetName` in `src/types/settings.ts`
4. The theme will automatically appear in settings UI

### Configuring the Screensaver

The screensaver system activates after a configurable period of inactivity:

- **Default timeout**: 5 minutes (300,000ms)
- **Min/Max range**: 1-60 minutes
- **Configuration**: Via `settings screensaver-timeout <minutes>` command
- **Storage**: Saved in `SettingsManager` (localStorage + `~/.settings`)
- **Components**:
  - `ScreensaverManager`: Coordinates idle detection and activation
  - `ActivityMonitor`: Tracks DOM events (mousemove, keydown, click, etc.)
  - Animations in `src/animations/` (e.g., Matrix rain effect)

### Modifying the Virtual File System

The virtual file system is initialized in `FileSystemInitializer.createDefaultStructure()`.

**Adding blog posts, portfolio projects, or root content is zero-wiring.** These directories are auto-discovered via Vite's `import.meta.glob` (see `loadBlogFiles`/`loadPortfolioFiles`/`loadPostFiles` in `src/utils/fs/FileSystemInitializer.ts`), so dropping a `.md` file into `src/content/blog/` or `src/content/portfolio/` is the entire step — no `FileSystemInitializer.ts` edit and no import statement. `scripts/prerender.js` independently re-discovers the same files by reading those directories at build time, so prerendered routes pick up new content automatically too.

Editing `FileSystemInitializer.ts` is only needed to add **new top-level structural files or directories** (e.g., a brand-new folder in the tree), not for content that lives under the auto-discovered `src/content/` subdirectories.

## Git Workflow

### Commit Message Format

Follow conventional commits:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, no logic change)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks (deps, config)

**Examples:**

```bash
feat(commands): add grep command with regex support
fix(parser): handle escaped quotes in command args
docs(api): add examples for file system API
test(commands): add tests for cd command edge cases
```

### Version Bumping

This project follows semantic versioning. See `.claude/commands/CLAUDE.md` for the version bump workflow.

## Troubleshooting

### Build Failures

**TypeScript errors:**

```bash
pnpm type-check  # Run tsc to see all errors
```

**Missing dependencies:**

```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Test Failures

**Update snapshots:**

```bash
pnpm test:run -- -u
```

**Run specific test:**

```bash
pnpm test:run -- tests/unit/path/to/test.test.ts
```

### Performance Issues

- Bundle is ~119KB gzipped
- Use `pnpm build` to check bundle size
- Use Chrome DevTools Lighthouse for performance profiling
- Check for memory leaks with Chrome DevTools Memory profiler

## Additional Documentation

- **ARCHITECTURE.md**: Detailed system design, design patterns, data flow
- **CONTRIBUTING.md**: Development guidelines, code style, testing requirements
- **DEPLOYMENT.md**: GitHub Pages deployment instructions
- **README.md**: Project overview, quick start, available commands
- **SECURITY.md**: Security policy and reporting

## Important Notes

- **No framework**: This is vanilla TypeScript, no React/Vue/etc.
- **Zero `any` usage**: Strict TypeScript mode, all types must be explicit
- **Security first**: Multi-layer XSS protection, always sanitize before rendering
- **Test coverage**: Maintain 80%+ coverage
- **Bundle size**: ~119KB gzipped (no hard size cap)
- **Accessibility**: Built to WCAG 2.1 AA guidelines (reduced-motion, keyboard nav, focus-visible); not formally audited
- **Browser support**: Chrome 107+, Firefox 104+, Safari 16+ (via Vite's `baseline-widely-available`)
