import { MarkedAdapter } from './MarkedAdapter';

/**
 * Unified markdown rendering service.
 *
 * A single entry point for markdown rendering across the app. Rendering is
 * delegated to the `marked` library via {@link MarkedAdapter}, with frontmatter
 * handled by the shared `FrontmatterParser`. Output is wrapped in a
 * `markdown-output` div and is always sanitized downstream (DOMPurify) before it
 * reaches `innerHTML`.
 *
 * Usage:
 * ```typescript
 * import { MarkdownService } from './utils/MarkdownService';
 *
 * const html = MarkdownService.render(markdown, true);
 * ```
 */
export class MarkdownService {
  /**
   * Render markdown to HTML.
   *
   * @param markdown - The markdown content to render
   * @param renderFrontmatter - Whether to parse and render YAML frontmatter (default: false)
   * @returns HTML string wrapped in a markdown-output div
   */
  static render(markdown: string, renderFrontmatter = false): string {
    return MarkedAdapter.render(markdown, renderFrontmatter);
  }
}
