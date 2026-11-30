// Copyright © Todd Agriscience, Inc. All rights reserved.

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ZoneItem from './zone-item';
import { getZoneShortcutModifier } from './zone-shortcut-label';

describe('ZoneItem', () => {
  it('renders the zone name linking to its zone view', () => {
    render(<ZoneItem id={7} name="North Field" index={0} />);
    const link = screen.getByRole('link', { name: /North Field/i });
    expect(link).toHaveAttribute('href', '/?zone=7');
  });

  it('renders a 1-based keyboard badge from the zero-based index', () => {
    render(<ZoneItem id={7} name="North Field" index={2} />);
    const modifier = getZoneShortcutModifier(navigator);
    expect(screen.getByText(`${modifier.label} 3`)).toHaveAccessibleName(
      `${modifier.accessibleName} 3`
    );
  });

  it('does not render a status indicator dot by default', () => {
    render(<ZoneItem id={7} name="North Field" index={0} />);
    expect(
      screen.queryByRole('img', { name: /pending review/i })
    ).not.toBeInTheDocument();
  });

  it('renders a yellow pending dot when isPending', () => {
    render(<ZoneItem id={7} name="North Field" index={0} isPending />);
    const dot = screen.getByRole('img', { name: /pending review/i });
    expect(dot).toBeInTheDocument();
    expect(dot).toHaveClass('bg-yellow-500');
  });

  it('exposes no delete control (read-only row)', () => {
    render(<ZoneItem id={7} name="North Field" index={0} />);
    expect(
      screen.queryByRole('button', { name: /delete/i })
    ).not.toBeInTheDocument();
  });
  it('announces the selected dashboard zone', () => {
    render(<ZoneItem id={7} name="North Field" index={0} isActive />);
    const link = screen.getByRole('link', { name: /North Field/i });
    expect(link).toHaveClass('bg-accent/85');
    expect(link).toHaveAttribute('aria-current', 'page');
  });

  it('does not announce an inactive zone as the current page', () => {
    render(<ZoneItem id={7} name="North Field" index={0} />);
    const link = screen.getByRole('link', { name: /North Field/i });
    expect(link).toHaveClass('text-foreground/70');
    expect(link).not.toHaveAttribute('aria-current');
  });
});
