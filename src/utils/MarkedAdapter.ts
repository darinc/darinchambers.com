import { marked } from 'marked';
import { FrontmatterParser } from './markdown/FrontmatterParser';

/**
 * Adapter that wraps the `marked` library behind the app's markdown API.
 *
 * This is the single markdown backend, reached via {@link MarkdownService}.
 * Output is always sanitized downstream (DOMPurify) before it reaches `innerHTML`.
 *
 * Key features:
 * - Synchronous rendering using marked.parse()
 * - Frontmatter support via FrontmatterParser
 * - Wrapped output in <div class="markdown-output"> for consistent styling
 * - CommonMark-compliant parsing via the marked library
 */
export class MarkedAdapter {
  /**
   * Render markdown to HTML using the marked library
   *
   * @param markdown - The markdown content to render
   * @param renderFrontmatter - Whether to parse and render YAML frontmatter
   * @returns HTML string wrapped in markdown-output div
   */
  static render(markdown: string, renderFrontmatter = false): string {
    let content = markdown;
    let frontmatterHtml = '';

    // Handle frontmatter using the shared parser
    if (renderFrontmatter) {
      const parsed = FrontmatterParser.parse(markdown);
      content = parsed.content;

      if (parsed.frontmatter) {
        frontmatterHtml = FrontmatterParser.renderFrontmatter(parsed.frontmatter);
      }
    }

    // Use marked's synchronous parse method
    const contentHtml = marked.parse(content) as string;

    // Wrap in a div so downstream styling and sanitization have a stable root.
    return `<div class="markdown-output">${frontmatterHtml}${contentHtml}</div>`;
  }
}
