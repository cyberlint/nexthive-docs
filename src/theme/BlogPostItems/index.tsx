import React, {type ReactNode} from 'react';
import {BlogPostProvider} from '@docusaurus/plugin-content-blog/client';
import BlogPostItem from '@theme/BlogPostItem';
import type {Props} from '@theme/BlogPostItems';

export default function BlogPostItems({
  items,
  component: BlogPostItemComponent = BlogPostItem,
}: Props): ReactNode {
  // Pinned posts (frontmatter `pinned: true`) always sort first.
  // Array.sort is stable, so relative order within each group
  // (pinned vs. everything else) is otherwise untouched.
  const sortedItems = [...items].sort((a, b) => {
    const aPinned = (a.content.frontMatter as {pinned?: boolean}).pinned ? 1 : 0;
    const bPinned = (b.content.frontMatter as {pinned?: boolean}).pinned ? 1 : 0;
    return bPinned - aPinned;
  });

  return (
    <>
      {sortedItems.map(({content: BlogPostContent}) => (
        <BlogPostProvider
          key={BlogPostContent.metadata.permalink}
          content={BlogPostContent}>
          <BlogPostItemComponent>
            <BlogPostContent />
          </BlogPostItemComponent>
        </BlogPostProvider>
      ))}
    </>
  );
}