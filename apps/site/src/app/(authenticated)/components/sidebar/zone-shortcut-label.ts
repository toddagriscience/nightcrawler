// Copyright © Todd Agriscience, Inc. All rights reserved.

/** Platform-specific label for the zone number shortcut. */
export interface ZoneShortcutModifier {
  /** Short label rendered inside the badge. */
  label: string;
  /** Spoken name for the modifier key. */
  accessibleName: string;
  /** KeyboardEvent modifier this shortcut requires. */
  modifierKey: 'altKey' | 'metaKey';
}

const ALT_MODIFIER: ZoneShortcutModifier = {
  label: 'Alt',
  accessibleName: 'Alt',
  modifierKey: 'altKey',
};

const COMMAND_MODIFIER: ZoneShortcutModifier = {
  label: '⌘',
  accessibleName: 'Command',
  modifierKey: 'metaKey',
};

interface NavigatorPlatformHints {
  platform?: string;
  userAgent?: string;
  userAgentData?: { platform?: string };
}

/**
 * Resolves the modifier key shown for zone number shortcuts.
 *
 * Apple platforms use Command. Other platforms use Alt.
 *
 * @param navigatorLike - Platform hints, or null during server render
 * @returns The modifier label, its accessible name, and the key it listens for
 */
export function getZoneShortcutModifier(
  navigatorLike: NavigatorPlatformHints | null
): ZoneShortcutModifier {
  if (!navigatorLike) return ALT_MODIFIER;

  const platform =
    navigatorLike.userAgentData?.platform || navigatorLike.platform || '';
  const userAgent = navigatorLike.userAgent ?? '';
  const isApple =
    /mac|iphone|ipad|ipod|ios/i.test(platform) ||
    /Mac|iPhone|iPad|iPod/.test(userAgent);

  return isApple ? COMMAND_MODIFIER : ALT_MODIFIER;
}
