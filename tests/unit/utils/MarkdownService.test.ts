import { describe, it, expect } from 'vitest';
import { MarkdownService } from '../../../src/utils/MarkdownService';

describe('MarkdownService', () => {
  describe('Rendering', () => {
    it('should render markdown via the marked backend', () => {
      const markdown = '# Test Header';
      const result = MarkdownService.render(markdown);

      expect(result).toContain('markdown-output');
      expect(result).toContain('<h1>Test Header</h1>');
    });

    it('should render common block elements', () => {
      const markdown = '# Header\n\nParagraph text.\n\n- List item';
      const result = MarkdownService.render(markdown);

      expect(result).toContain('<h1>');
      expect(result).toContain('Header');
      expect(result).toContain('<p>');
      expect(result).toContain('<li>');
    });
  });

  describe('API Compatibility', () => {
    it('should accept markdown and renderFrontmatter parameters', () => {
      const markdown = `---
title: "Test"
---

# Content`;

      // Should not throw errors with either parameter arity
      expect(() => MarkdownService.render(markdown, true)).not.toThrow();
      expect(() => MarkdownService.render(markdown, false)).not.toThrow();
      expect(() => MarkdownService.render(markdown)).not.toThrow();
    });

    it('should return string output', () => {
      const result = MarkdownService.render('# Test');

      expect(typeof result).toBe('string');
    });

    it('should handle empty input', () => {
      const result = MarkdownService.render('');

      expect(typeof result).toBe('string');
      expect(result).toContain('markdown-output');
    });
  });

  describe('Frontmatter Handling', () => {
    const frontmatterMarkdown = `---
title: "Test Post"
date: "2024-01-15"
---

# Content Here`;

    it('should render frontmatter only when requested', () => {
      const withFrontmatter = MarkdownService.render(frontmatterMarkdown, true);
      const withoutFrontmatter = MarkdownService.render(frontmatterMarkdown, false);

      expect(withFrontmatter).toContain('fm-title');
      expect(withoutFrontmatter).not.toContain('fm-title');
    });
  });
});
