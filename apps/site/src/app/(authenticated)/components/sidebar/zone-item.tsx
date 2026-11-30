// Copyright © Todd Agriscience, Inc. All rights reserved.

'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { getZoneShortcutModifier } from './zone-shortcut-label';

function subscribeToModifier() {
  return () => {};
}

function getModifierSnapshot() {
  return getZoneShortcutModifier(navigator);
}

function getServerModifierSnapshot() {
  return getZoneShortcutModifier(null);
}

interface ZoneItemProps {
  id: number;
  name: string;
  /** Zero-based position; rendered as a 1-based keyboard badge. */
  index: number;
  /** When true, shows a yellow dot marking the zone as pending review. */
  isPending?: boolean;
  /** Whether this zone is the current dashboard selection. */
  isActive?: boolean;
}

/**
 * Read-only management-zone row in the sidebar — links to the zone. No
 * create/delete controls.
 *
 * @param {ZoneItemProps} props - Zone id, display name, list position, and pending state
 * @returns {React.ReactNode} - The zone link row
 */
export default function ZoneItem({
  id,
  name,
  index,
  isPending = false,
  isActive = false,
}: ZoneItemProps) {
  const modifier = useSyncExternalStore(
    subscribeToModifier,
    getModifierSnapshot,
    getServerModifierSnapshot
  );

  return (
    <Link
      href={`/?zone=${id}`}
      aria-current={isActive ? 'page' : undefined}
      className={`
        flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors w-full text-left
        ${
          isActive
            ? 'bg-accent/85 text-foreground font-semibold'
            : 'text-foreground/70 hover:bg-accent/60 hover:text-foreground'
        }
      `}
    >
      {isPending ? (
        <span
          className="size-2 shrink-0 rounded-full bg-yellow-500"
          role="img"
          aria-label="Pending review"
        />
      ) : null}
      <span className="min-w-0 flex-1 truncate">{name}</span>
      <kbd
        aria-label={`${modifier.accessibleName} ${index + 1}`}
        className="text-foreground/60 shrink-0 rounded bg-[#E5E3DF]/80 px-1 py-0.25 text-[12px]"
      >
        {modifier.label} {index + 1}
      </kbd>
    </Link>
  );
}
