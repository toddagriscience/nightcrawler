// Copyright © Todd Agriscience, Inc. All rights reserved.

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, expect, it, vi } from 'vitest';

import { StoryImage } from './story-image';

const PORTABLE_TEXT_PROPS = {
  index: 0,
  isInline: false,
  renderNode: () => null,
};

const { urlForMock } = vi.hoisted(() => ({
  urlForMock: vi.fn(() => ({
    width: vi.fn().mockReturnThis(),
    height: vi.fn().mockReturnThis(),
    fit: vi.fn().mockReturnThis(),
    auto: vi.fn().mockReturnThis(),
    url: vi.fn(() => 'https://cdn.sanity.io/images/story-body.jpg'),
  })),
}));

vi.mock('@/lib/sanity/utils', () => ({
  urlFor: urlForMock,
}));

describe('StoryImage', () => {
  it('keeps a standard photograph in the reading column', () => {
    render(
      <StoryImage
        {...PORTABLE_TEXT_PROPS}
        value={{
          _type: 'image',
          alt: 'Irrigation lines at dawn',
          layout: 'standard',
          asset: {
            _ref: 'image-story-body-1200x800-jpg',
            _type: 'reference',
          },
        }}
      />
    );

    const image = screen.getByRole('img', { name: 'Irrigation lines at dawn' });
    expect(image.closest('figure')).toHaveClass('max-w-[685px]');
    expect(image).toHaveClass('w-full');
    expect(image).toHaveStyle({
      height: 'auto',
      maxWidth: '100%',
      width: '100%',
    });
  });

  it.each(['1600x1067', '833x939', '2000x2000'])(
    'crops %s to the centered wide frame',
    (dimensions) => {
      const hotspot = { x: 0.3, y: 0.5, width: 0.2, height: 0.3 };
      render(
        <StoryImage
          {...PORTABLE_TEXT_PROPS}
          value={{
            _type: 'image',
            alt: 'Wide farm view',
            layout: 'wide',
            hotspot,
            asset: {
              _ref: `image-story-body-${dimensions}-jpg`,
              _type: 'reference',
            },
          }}
        />
      );

      const image = screen.getByRole('img', { name: 'Wide farm view' });
      expect(image.closest('figure')).toHaveClass(
        'mx-auto',
        'w-full',
        'max-w-[1124px]',
        'aspect-[1124/630]'
      );
      expect(image).toHaveClass('object-cover');
      expect(urlForMock).toHaveBeenLastCalledWith(
        expect.objectContaining({ hotspot })
      );
      const builder = urlForMock.mock.results.at(-1)?.value;
      expect(builder.width).toHaveBeenCalledWith(2248);
      expect(builder.height).toHaveBeenCalledWith(1260);
      expect(builder.fit).toHaveBeenCalledWith('crop');
    }
  );

  it('skips a photograph when the asset ref is malformed', () => {
    urlForMock.mockImplementationOnce(() => {
      throw new Error("Malformed asset _ref 'image-story-body-1200x800-jpg'");
    });

    const { container } = render(
      <StoryImage
        {...PORTABLE_TEXT_PROPS}
        value={{
          _type: 'image',
          alt: 'Broken photograph',
          layout: 'standard',
          asset: {
            _ref: 'image-story-body-1200x800-jpg',
            _type: 'reference',
          },
        }}
      />
    );

    expect(container).toBeEmptyDOMElement();
  });

  it.each(['standard', 'wide'] as const)(
    'skips unusable %s images',
    (layout) => {
      for (const asset of [
        null,
        undefined,
        {},
        { _ref: null },
        { _ref: 'image-bad-0x10-jpg' },
      ]) {
        const { container } = render(
          <StoryImage
            {...PORTABLE_TEXT_PROPS}
            value={{ _type: 'image', layout, asset }}
          />
        );
        expect(container).toBeEmptyDOMElement();
      }
    }
  );
});
