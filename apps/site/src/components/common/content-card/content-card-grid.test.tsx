// Copyright © Todd Agriscience, Inc. All rights reserved.

import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { ContentCardGrid } from './content-card-grid';

it('keeps the supplied order in one responsive list without adding a section heading', () => {
  render(
    <ContentCardGrid>
      <li>First</li>
      <li>Second</li>
    </ContentCardGrid>
  );
  expect(screen.getByRole('list')).toHaveClass(
    'max-w-[1349px]',
    'grid-cols-1',
    'md:grid-cols-2',
    'lg:grid-cols-3',
    'gap-x-[25px]'
  );
  expect(
    screen.getAllByRole('listitem').map((item) => item.textContent)
  ).toEqual(['First', 'Second']);
  expect(screen.queryByRole('heading')).toBeNull();
});
