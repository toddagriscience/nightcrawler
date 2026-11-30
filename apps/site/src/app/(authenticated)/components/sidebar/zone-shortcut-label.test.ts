// Copyright © Todd Agriscience, Inc. All rights reserved.

import { describe, expect, it } from 'vitest';
import { getZoneShortcutModifier } from './zone-shortcut-label';

describe('getZoneShortcutModifier', () => {
  it('uses Alt when the platform is unknown', () => {
    expect(getZoneShortcutModifier(null)).toEqual({
      label: 'Alt',
      accessibleName: 'Alt',
      modifierKey: 'altKey',
    });
  });

  it.each(['Win32', 'Linux x86_64', 'Android', 'Chrome OS'])(
    'uses Alt on %s',
    (platform) => {
      expect(getZoneShortcutModifier({ platform })).toEqual({
        label: 'Alt',
        accessibleName: 'Alt',
        modifierKey: 'altKey',
      });
    }
  );

  it.each(['MacIntel', 'macOS', 'iPhone', 'iPad', 'iOS'])(
    'uses Command on %s',
    (platform) => {
      expect(getZoneShortcutModifier({ platform })).toEqual({
        label: '⌘',
        accessibleName: 'Command',
        modifierKey: 'metaKey',
      });
    }
  );

  it('prefers the userAgentData platform hint', () => {
    expect(
      getZoneShortcutModifier({
        platform: 'Win32',
        userAgentData: { platform: 'macOS' },
      })
    ).toEqual({
      label: '⌘',
      accessibleName: 'Command',
      modifierKey: 'metaKey',
    });
  });

  it('falls back to the user agent when the platform string is empty', () => {
    expect(
      getZoneShortcutModifier({
        platform: '',
        userAgent:
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15',
      })
    ).toEqual({
      label: '⌘',
      accessibleName: 'Command',
      modifierKey: 'metaKey',
    });
  });
});
