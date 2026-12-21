// Copyright © Todd Agriscience, Inc. All rights reserved.

import {BookIcon} from '@sanity/icons'
import {format, parseISO} from 'date-fns'
import {defineField, defineType, type Rule} from 'sanity'

import {authorField, subtitleField, titleField} from './article-shared-fields'

/** Portable Text members for farmer Story narratives. */
const storyPortableContentOf = [
  {
    type: 'block',
  },
  {
    type: 'object',
    name: 'pullQuote',
    title: 'Pull quote',
    fields: [
      defineField({
        name: 'quote',
        title: 'Quote',
        type: 'text',
        rows: 3,
        description: 'Approved quotation as it should appear in the story.',
        validation: (rule) =>
          rule.required().custom((value) => {
            if (typeof value !== 'string') return true
            return value.trim() !== '' ? true : 'Quote cannot be blank.'
          }),
      }),
      defineField({
        name: 'attribution',
        title: 'Attribution',
        type: 'string',
        description: 'Speaker credit, such as farmer name, role, and farm.',
        validation: (rule) =>
          rule.required().custom((value) => {
            if (typeof value !== 'string') return true
            return value.trim() !== '' ? true : 'Attribution cannot be blank.'
          }),
      }),
    ],
    preview: {
      select: {
        quote: 'quote',
        attribution: 'attribution',
      },
      prepare({quote, attribution}: {quote?: string; attribution?: string}) {
        return {
          title: quote?.trim() ? quote : 'Pull quote',
          subtitle: attribution?.trim() ? attribution : 'Add an attribution',
        }
      },
    },
  },
  {
    type: 'image',
    options: {
      hotspot: true,
    },
    fields: [
      {
        name: 'alt',
        type: 'string',
        title: 'Alt Text',
        description: 'Required description of the photograph for accessibility.',
        validation: (rule: Rule) =>
          rule.required().custom((value) => {
            if (typeof value !== 'string') return true
            return value.trim() !== '' ? true : 'Alt text cannot be blank.'
          }),
      },
      {
        name: 'layout',
        type: 'string',
        title: 'Layout',
        description:
          'Standard images stay in the reading column. Wide images use the article width.',
        options: {
          list: [
            {title: 'Standard', value: 'standard'},
            {title: 'Wide', value: 'wide'},
          ],
          layout: 'radio',
        },
        initialValue: 'standard',
        validation: (rule: Rule) => rule.required(),
      },
    ],
    validation: (rule: Rule) =>
      rule.required().custom((value) => {
        if (value === undefined || value === null) return true
        const asset = (value as {asset?: {_ref?: string}}).asset
        return asset?._ref ? true : 'Photograph asset is required.'
      }),
  },
]

/**
 * Farmer interviews published at `/stories/[slug]`.
 *
 * Independent of News. Editors insert and reorder paragraphs, pull quotes, and photographs
 * in one Portable Text body. There is no News category, collection, or cross-posting control.
 */
export default defineType({
  name: 'story',
  title: 'Stories',
  icon: BookIcon,
  type: 'document',
  fields: [
    titleField,
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description:
        'Required for public URLs (/stories/[slug]). Generate from the title, review before publishing, and keep stable.',
      options: {
        source: 'title',
        maxLength: 96,
        isUnique: (value, context) => context.defaultIsUnique(value, context),
      },
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            typeof value?.current === 'string' && /^[\p{L}\p{N}\p{M}_-]+$/u.test(value.current)
              ? true
              : 'Use letters, numbers, hyphens or underscores only.',
          ),
    }),
    defineField({
      name: 'date',
      title: 'Publication date',
      type: 'datetime',
      description: 'Shown on the Stories listing and the story page.',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'thumbnail',
      title: 'Thumbnail',
      type: 'image',
      description:
        'Custom square artwork for the Stories listing. Set the hotspot so the crop keeps names and lettering visible.',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
          description: 'Required description of the thumbnail for accessibility.',
          validation: (rule: Rule) =>
            rule.required().custom((value) => {
              if (typeof value !== 'string') return true
              return value.trim() !== '' ? true : 'Alt text cannot be blank.'
            }),
        },
      ],
      validation: (rule) =>
        rule.required().custom((value) => {
          if (value === undefined || value === null) return true
          const asset = (value as {asset?: {_ref?: string}}).asset
          return asset?._ref ? true : 'Thumbnail asset is required.'
        }),
    }),
    subtitleField,
    authorField,
    defineField({
      name: 'content',
      title: 'Content',
      type: 'array',
      description:
        'Story narrative. Add paragraphs, pull quotes, and photographs, then drag to reorder. At least one nonempty paragraph is required.',
      of: storyPortableContentOf,
      validation: (rule) =>
        rule.required().custom((value) => {
          if (!Array.isArray(value) || value.length === 0) {
            return 'Content is required.'
          }

          const hasNarrativeParagraph = value.some((item) => {
            if (item === null || typeof item !== 'object') return false
            const block = item as {
              _type?: string
              style?: string
              listItem?: string
              children?: Array<{_type?: string; text?: string}>
            }
            if (block.style !== 'normal' || block.listItem != null) return false
            if (block._type !== 'block' || !Array.isArray(block.children)) return false
            return block.children.some(
              (child) =>
                child?._type === 'span' &&
                typeof child.text === 'string' &&
                child.text.trim() !== '',
            )
          })

          return hasNarrativeParagraph
            ? true
            : 'Add at least one nonempty paragraph. Pull quotes and photographs are optional.'
        }),
    }),
  ],
  orderings: [
    {
      title: 'Publication date, newest',
      name: 'dateDesc',
      by: [{field: 'date', direction: 'desc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      publishedAt: 'date',
      media: 'thumbnail',
    },
    prepare({title, publishedAt, media}) {
      let subtitle: string | undefined
      if (typeof publishedAt === 'string' && publishedAt !== '') {
        try {
          subtitle = format(parseISO(publishedAt), 'LLL d, yyyy')
        } catch {
          subtitle = undefined
        }
      }

      return {
        title: title ?? 'Untitled',
        subtitle,
        media,
      }
    },
  },
})
