// Copyright © Todd Agriscience, Inc. All rights reserved.

import type {
  SanityStory,
  SanityStoryContentItem,
  SanityStoryImage,
  SanityStoryParagraph,
  SanityStoryPullQuote,
} from '@/lib/sanity/story-types';

/**
 * Isolated Story article fixtures for Storybook and unit tests.
 * Not imported by production routes. Photographs use committed public assets
 * through Storybook's Sanity image mock.
 */

const BODY_IMAGE_ASSET = {
  _ref: 'image-story-body-1600x1067-jpg',
  _type: 'reference',
} as const;

const STANDARD_IMAGE_ASSET = {
  _ref: 'image-story-body-1200x800-jpg',
  _type: 'reference',
} as const;

const THUMBNAIL_ASSET = {
  _ref: 'image-story-1-1200x1200-jpg',
  _type: 'reference',
} as const;

/**
 * Builds a Portable Text paragraph fixture.
 *
 * @param key - Portable Text `_key`
 * @param text - Paragraph text
 * @returns Narrative block
 */
function paragraph(key: string, text: string): SanityStoryParagraph {
  return {
    _type: 'block',
    _key: key,
    style: 'normal',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: `${key}-span`,
        marks: [],
        text,
      },
    ],
  };
}

/**
 * Builds a Portable Text heading fixture.
 *
 * @param key - Portable Text `_key`
 * @param text - Heading text
 * @returns Heading block
 */
function heading(key: string, text: string): SanityStoryParagraph {
  return {
    _type: 'block',
    _key: key,
    style: 'h2',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: `${key}-span`,
        marks: [],
        text,
      },
    ],
  };
}

/**
 * Builds a bullet list item fixture.
 *
 * @param key - Portable Text `_key`
 * @param text - List item text
 * @returns List item block
 */
function bulletItem(key: string, text: string): SanityStoryParagraph {
  return {
    _type: 'block',
    _key: key,
    style: 'normal',
    listItem: 'bullet',
    level: 1,
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: `${key}-span`,
        marks: [],
        text,
      },
    ],
  };
}

/**
 * Builds a paragraph that contains one outbound link.
 *
 * @param key - Portable Text `_key`
 * @param before - Text before the link
 * @param linkText - Linked phrase
 * @param href - Link destination
 * @param after - Text after the link
 * @returns Paragraph block with a link mark
 */
function linkedParagraph(
  key: string,
  before: string,
  linkText: string,
  href: string,
  after: string
): SanityStoryParagraph {
  return {
    _type: 'block',
    _key: key,
    style: 'normal',
    markDefs: [
      {
        _type: 'link',
        _key: `${key}-link`,
        href,
      },
    ],
    children: [
      {
        _type: 'span',
        _key: `${key}-before`,
        marks: [],
        text: before,
      },
      {
        _type: 'span',
        _key: `${key}-link-span`,
        marks: [`${key}-link`],
        text: linkText,
      },
      {
        _type: 'span',
        _key: `${key}-after`,
        marks: [],
        text: after,
      },
    ],
  };
}

/**
 * Builds a pull-quote fixture.
 *
 * @param key - Portable Text `_key`
 * @param quote - Quotation text
 * @param attribution - Speaker credit
 * @returns Pull-quote member
 */
function pullQuote(
  key: string,
  quote: string,
  attribution: string
): SanityStoryPullQuote {
  return {
    _type: 'pullQuote',
    _key: key,
    quote,
    attribution,
  };
}

/**
 * Builds an in-flow photograph fixture.
 *
 * @param key - Portable Text `_key`
 * @param layout - Standard reading-column or wide article-width image
 * @param alt - Accessible description
 * @returns Image member
 */
function photograph(
  key: string,
  layout: SanityStoryImage['layout'],
  alt: string
): SanityStoryImage {
  return {
    _type: 'image',
    _key: key,
    alt,
    layout,
    asset: layout === 'wide' ? BODY_IMAGE_ASSET : STANDARD_IMAGE_ASSET,
    crop: { top: 0.05, bottom: 0.05, left: 0, right: 0 },
    hotspot: { x: 0.5, y: 0.45, width: 0.7, height: 0.7 },
  };
}

const SHARED_THUMBNAIL = {
  alt: 'Farmer standing in a crop field',
  asset: THUMBNAIL_ASSET,
};

/** Standard in-flow photograph used by Storybook and unit tests. */
export const STANDARD_STORY_IMAGE_FIXTURE = photograph(
  'fixture-standard',
  'standard',
  'Irrigation lines running between vegetable rows at dawn'
);

/** Wide in-flow photograph used by Storybook and unit tests. */
export const WIDE_STORY_IMAGE_FIXTURE = photograph(
  'fixture-wide',
  'wide',
  'Wide view of the farm at first light after the frost'
);

/** Pull quote used by Storybook and unit tests. */
export const STORY_PULL_QUOTE_FIXTURE: SanityStoryPullQuote = pullQuote(
  'fixture-quote',
  'We needed a partner that was willing to invest resources in helping us try something new. We looked at all options, but we only trusted our farm with Todd.',
  'Lauren Valentine, Owner, Forest Edge Farm'
);

/** Minimal narrative: title, date, and several paragraphs. */
export const MINIMAL_STORY_FIXTURE: SanityStory = {
  _id: 'story-minimal',
  title: 'Keeping the same acres in the family',
  slug: { current: 'keeping-the-same-acres' },
  date: '2026-04-21T12:00:00.000Z',
  thumbnail: SHARED_THUMBNAIL,
  content: [
    paragraph(
      'min-1',
      'Elena Ruiz walks the same irrigation rows her father planted, checking moisture by hand before the afternoon wind picks up.'
    ),
    paragraph(
      'min-2',
      'The farm is smaller than the operations around it, so every decision has to earn its place: seed, water, labor, and the weeks when nothing looks ready.'
    ),
    paragraph(
      'min-3',
      'She still keeps paper notes in the truck. The numbers matter, but so does the habit of looking at the crop before anyone else does.'
    ),
  ],
};

const COMPLETE_CONTENT: SanityStoryContentItem[] = [
  pullQuote(
    'complete-quote',
    'We needed a partner that was willing to invest resources in helping us try something new. We looked at all options, but we only trusted our farm with Todd.',
    'Lauren Valentine, Owner, Forest Edge Farm'
  ),
  paragraph(
    'complete-1',
    'Lauren still starts the morning in the cabbage block, walking the same headlands her parents kept in production when the valley around them moved to larger equipment.'
  ),
  paragraph(
    'complete-2',
    'The farm is small enough that a missed irrigation window shows up in the harvest bins. She wanted a partner who would stand in the field, listen to what the crop was doing, and help her try a different timing without asking her to gamble the whole season.'
  ),
  paragraph(
    'complete-3',
    'They began with one trial strip beside the older planting. Lauren kept her own notes: leaf color, soil moisture, and the hours the crew spent resetting lines after wind. The rest of the farm stayed on the schedule she already trusted.'
  ),
  paragraph(
    'complete-4',
    'By midsummer the trial rows were holding water more evenly after a hot week. Lauren did not treat that as a slogan. She treated it as a reason to keep the notebook open and decide, block by block, what belonged on Forest Edge next year.'
  ),
  photograph(
    'complete-wide',
    'wide',
    'Farmer standing among rows of cabbage at the edge of the field'
  ),
];

/** Complete editorial story matching the mockup arrangement. */
export const COMPLETE_STORY_FIXTURE: SanityStory = {
  _id: 'story-complete',
  title: 'The season Lauren kept the trial strip honest',
  subtitle:
    'A Forest Edge Farm interview about water, notes, and deciding one block at a time.',
  slug: { current: 'lauren-valentine-forest-edge' },
  date: '2026-03-24T12:00:00.000Z',
  author: 'Todd Editorial',
  thumbnail: SHARED_THUMBNAIL,
  content: COMPLETE_CONTENT,
};

/** Flexible narrative with repeated quotes and both image layouts. */
export const FLEXIBLE_STORY_FIXTURE: SanityStory = {
  _id: 'story-flexible',
  title: 'What the late frost taught the night crew',
  subtitle: 'A season of water, timing, and decisions made before dawn.',
  slug: { current: 'late-frost-night-crew' },
  date: '2026-01-30T12:00:00.000Z',
  author: 'Maya Chen',
  thumbnail: SHARED_THUMBNAIL,
  content: [
    paragraph(
      'flex-1',
      'The first frost arrived two weeks early. By the time the crew reached the lower field, the youngest leaves had already gone dark at the edges.'
    ),
    pullQuote(
      'flex-quote-1',
      'You do not wait for a perfect morning. You walk the rows, you write down what you see, and you decide before the sun makes the damage look worse.',
      'Andres Molina, Field lead, Molina Brothers'
    ),
    heading('flex-heading', 'What they wrote down before sunrise'),
    paragraph(
      'flex-2',
      'They changed the irrigation window that same night. The older blocks could wait. The new planting could not.'
    ),
    bulletItem('flex-li-1', 'Walk the youngest leaves first.'),
    bulletItem('flex-li-2', 'Move water to the new planting before dawn.'),
    linkedParagraph(
      'flex-link',
      'The crew compared notes with the county frost advisory on ',
      'the morning bulletin',
      'https://example.com/frost-bulletin',
      ' before they reset the lines.'
    ),
    photograph(
      'flex-standard',
      'standard',
      'Irrigation lines running between vegetable rows at dawn'
    ),
    paragraph(
      'flex-3',
      'A standard photograph sits between paragraphs so the reading column stays intact. The next section returns to the interview without a featured slot.'
    ),
    pullQuote(
      'flex-quote-2',
      'If the water is late, the whole week is late. We would rather lose an hour of sleep than lose the stand.',
      'Priya Shah, Irrigation manager'
    ),
    photograph(
      'flex-wide',
      'wide',
      'Wide view of the farm at first light after the frost'
    ),
    paragraph(
      'flex-4',
      'After the wide photograph, the story continues. Editors can place more paragraphs, another quotation, or a closing image wherever the interview needs them.'
    ),
  ],
};

/** Long title and mixed body content for responsive review. */
export const LONG_TITLE_STORY_FIXTURE: SanityStory = {
  _id: 'story-long-title',
  title:
    'How one family farm kept harvest records, soil notes, and irrigation decisions in the same season without losing the story of the people doing the work',
  subtitle:
    'A longer deck line that should wrap cleanly under the title on narrow screens without colliding with the share control.',
  slug: { current: 'family-farm-harvest-records' },
  date: '2026-03-18T12:00:00.000Z',
  thumbnail: SHARED_THUMBNAIL,
  content: [
    paragraph(
      'long-1',
      'The harvest book lives on the kitchen table. Names, weights, and weather notes share the same page because the family never separated the crop from the week that produced it.'
    ),
    pullQuote(
      'long-quote',
      'If we only kept the yield, we would forget why that field was hard.',
      'Ruth Calder, Calder Family Farm'
    ),
    photograph(
      'long-standard',
      'standard',
      'Harvest bins beside a barn after the morning pick'
    ),
    paragraph(
      'long-2',
      'On a phone the title wraps, the quotation stays centered, and the photograph remains inside the article width. Nothing in the layout should force a sideways scroll.'
    ),
  ],
};
