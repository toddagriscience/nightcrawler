// Copyright © Todd Agriscience, Inc. All rights reserved.

import { describe, expect, it } from 'vitest';

import {
  getLocalizedStoriesListingPath,
  getLocalizedStoryPath,
  getStoryDetailPath,
} from './utils';

describe('Stories paths', () => {
  it('keeps English listing and detail URLs unprefixed and prefixes Spanish', () => {
    expect(getLocalizedStoriesListingPath('en')).toBe('/stories');
    expect(getLocalizedStoriesListingPath('es')).toBe('/es/stories');
    expect(getStoryDetailPath('lauren-valentine-forest-edge')).toBe(
      '/stories/lauren-valentine-forest-edge'
    );
    expect(getLocalizedStoryPath('lauren-valentine-forest-edge', 'en')).toBe(
      '/stories/lauren-valentine-forest-edge'
    );
    expect(getLocalizedStoryPath('lauren-valentine-forest-edge', 'es')).toBe(
      '/es/stories/lauren-valentine-forest-edge'
    );
  });
});
