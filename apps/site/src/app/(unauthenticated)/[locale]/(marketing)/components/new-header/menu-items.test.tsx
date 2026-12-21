// Copyright © Todd Agriscience, Inc. All rights reserved.

import { renderHook, renderWithNextIntl, screen } from '@/test/test-utils';
import '@testing-library/jest-dom';
import { fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useMenuItems } from './menu-items';
import MobileMenuItem from './mobile-menu-item';

describe('useMenuItems - Research dropdown', () => {
  it('exposes the Research entry as a dropdown with two sub-items', () => {
    const { result } = renderHook(() => useMenuItems({}));

    const research = result.current.menuItems.find(
      (item) => item.title === 'Research'
    );

    expect(research).toBeDefined();
    expect(research?.url).toBe('/research');
    expect(research?.items).toEqual([
      { title: 'Research Index', url: '/research/index' },
      { title: 'Research Overview', url: '/research' },
    ]);
  });

  it('exposes the Products entry as a dropdown linking to varieties', () => {
    const { result } = renderHook(() => useMenuItems({}));

    const products = result.current.menuItems.find(
      (item) => item.title === 'Products'
    );

    expect(products).toBeDefined();
    expect(products?.url).toBe('/varieties');
    expect(products?.items).toEqual([
      { title: 'Iris', url: '/index/introducing-iris' },
      { title: 'Genetics', url: '/varieties' },
    ]);
  });

  it('exposes the Company Stories link to /stories', () => {
    const { result } = renderHook(() => useMenuItems({}));

    const company = result.current.menuItems.find(
      (item) => item.title === 'Company'
    );

    expect(company?.items).toEqual(
      expect.arrayContaining([{ title: 'Stories', url: '/stories' }])
    );
  });

  it('respects caller-provided menu overrides', () => {
    const menu = [{ title: 'Custom', url: '/custom' }];
    const { result } = renderHook(() => useMenuItems({ menu }));

    expect(result.current.menuItems).toEqual(menu);
  });
});

describe('Research dropdown rendering', () => {
  const researchItem = {
    title: 'Research',
    url: '/research',
    items: [
      { title: 'Research Index', url: '/research/index' },
      { title: 'Research Overview', url: '/research' },
    ],
  };

  it('renders a dropdown trigger and reveals both sub-links on expand', () => {
    renderWithNextIntl(
      <MobileMenuItem item={researchItem} onNavigate={() => {}} />
    );

    const trigger = screen.getByRole('button', { name: /Research/ });
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    const index = screen.getByRole('link', { name: 'Research Index' });
    expect(index).toHaveAttribute('href', '/research/index');

    const overview = screen.getByRole('link', { name: 'Research Overview' });
    expect(overview).toHaveAttribute('href', '/research');
  });
});
