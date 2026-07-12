/**
 * Posts Command
 *
 * Lists and displays short-form posts with support for filtering by tags.
 * Posts are short-form content (LinkedIn/X style) shown with full content
 * inline in list view. Supports --tags flag for filtering by category.
 *
 * The list/filter/open flow is shared with `blog` via createContentCommand.
 */
import { MESSAGES, PATHS } from '../../constants';
import { ContentFormatter } from '../../utils/ContentFormatter';
import { PostParser } from '../../utils/PostParser';
import { createContentCommand } from './createContentCommand';
import type { IFileSystem } from '../../utils/fs/IFileSystem';
import type { Command } from '../Command';

export function createPostsCommand(fs: IFileSystem): Command {
  return createContentCommand(fs, {
    name: 'posts',
    description: 'List and read short-form posts',
    help: `Usage: posts [options] [post-id|number]

Description:
  List and read short-form posts

Options:
  --tags               List all available tags
  --tags <tag>         Filter posts by tag

Examples:
  posts                         # List all posts
  posts 1                       # Read post #1
  posts --tags                  # List all tags
  posts --tags AI               # Filter by single-word tag
  posts --tags Web-Development  # Filter by hyphenated tag
  posts post-id                 # Read specific post by ID`,
    dir: PATHS.CONTENT_POSTS,
    emptyMessage: MESSAGES.EMPTY_POSTS,
    heading: 'Posts',
    tagsHeading: 'Post Tags',
    countNoun: 'post',
    pluralNoun: 'posts',
    notFoundLabel: 'Post',
    filterMissLabel: 'posts',
    parse: (filename, content) => PostParser.parsePost(filename, content),
    formatList: (items, filterTag) => ContentFormatter.formatPostList(items, filterTag),
    formatDetail: (item) => ContentFormatter.formatPostDetail(item),
  });
}
