// Copyright © Todd Agriscience, Inc. All rights reserved.

import { describe, expect, it } from 'vitest';

import {
  COMPLETE_STORY_FIXTURE,
  MINIMAL_STORY_FIXTURE,
} from './fixtures/story-article.fixture';
import { storyMetaDescription } from './utils';

describe('storyMetaDescription', () => {
  it('skips headings, quotations, lists and blank paragraphs', () => {
    const paragraph = {
      _type: 'block' as const,
      style: 'normal',
      children: [{ _type: 'span' as const, text: 'Narrative' }],
    };
    const content = [
      { ...paragraph, style: 'h2' },
      { ...paragraph, style: 'blockquote' },
      { ...paragraph, listItem: 'bullet' },
      { ...paragraph, children: [{ _type: 'span' as const, text: '  ' }] },
    ];
    const story = { ...MINIMAL_STORY_FIXTURE, content };
    expect(storyMetaDescription(story, 'Fallback')).toBe('Fallback');
    expect(
      storyMetaDescription(
        { ...story, content: [...content, paragraph] },
        'Fallback'
      )
    ).toBe('Narrative');
  });

  it('prefers the subtitle, then the first paragraph, then the fallback', () => {
    expect(storyMetaDescription(COMPLETE_STORY_FIXTURE, 'Fallback')).toBe(
      COMPLETE_STORY_FIXTURE.subtitle
    );
    expect(storyMetaDescription(MINIMAL_STORY_FIXTURE, 'Fallback')).toBe(
      'Elena Ruiz walks the same irrigation rows her father planted, checking moisture by hand before the afternoon wind picks up.'
    );
    expect(
      storyMetaDescription(
        { ...MINIMAL_STORY_FIXTURE, content: [] },
        'Fallback'
      )
    ).toBe('Fallback');
  });
});
