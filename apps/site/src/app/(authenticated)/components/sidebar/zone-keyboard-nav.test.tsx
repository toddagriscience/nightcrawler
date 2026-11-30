// Copyright © Todd Agriscience, Inc. All rights reserved.

import { fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ZoneKeyboardNav from './zone-keyboard-nav';

const push = vi.hoisted(() => vi.fn());

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push }),
}));

const hints = {
  platform: 'Win32',
  userAgent: '',
};

const originalPlatform = Object.getOwnPropertyDescriptor(
  Navigator.prototype,
  'platform'
);
const originalUserAgent = Object.getOwnPropertyDescriptor(
  Navigator.prototype,
  'userAgent'
);
const originalUserAgentData = Object.getOwnPropertyDescriptor(
  Navigator.prototype,
  'userAgentData'
);

/**
 * Points platform detection at a specific OS for one test.
 *
 * @param platform - Navigator platform string, such as `MacIntel` or `Win32`
 */
function setPlatform(platform: string) {
  hints.platform = platform;
  Object.defineProperty(Navigator.prototype, 'platform', {
    configurable: true,
    get: () => hints.platform,
  });
  Object.defineProperty(Navigator.prototype, 'userAgent', {
    configurable: true,
    get: () => hints.userAgent,
  });
  Object.defineProperty(Navigator.prototype, 'userAgentData', {
    configurable: true,
    get: () => undefined,
  });
}

function restorePlatform() {
  if (originalPlatform) {
    Object.defineProperty(Navigator.prototype, 'platform', originalPlatform);
  }
  if (originalUserAgent) {
    Object.defineProperty(Navigator.prototype, 'userAgent', originalUserAgent);
  }
  if (originalUserAgentData) {
    Object.defineProperty(
      Navigator.prototype,
      'userAgentData',
      originalUserAgentData
    );
  } else {
    Reflect.deleteProperty(Navigator.prototype, 'userAgentData');
  }
}

afterEach(() => {
  push.mockClear();
  restorePlatform();
});

describe('ZoneKeyboardNav', () => {
  it('navigates with Command+number on macOS and ignores Alt', () => {
    setPlatform('MacIntel');
    render(<ZoneKeyboardNav zoneIds={[90, 27]} />);

    fireEvent.keyDown(document, { code: 'Digit1', metaKey: true });
    expect(push).toHaveBeenLastCalledWith('/?zone=90');

    fireEvent.keyDown(document, { code: 'Digit1', altKey: true });
    expect(push).toHaveBeenCalledTimes(1);
  });

  it('navigates with Alt+number on Windows and ignores Command', () => {
    setPlatform('Win32');
    render(<ZoneKeyboardNav zoneIds={[90, 27]} />);

    fireEvent.keyDown(document, { code: 'Digit2', altKey: true });
    expect(push).toHaveBeenLastCalledWith('/?zone=27');

    fireEvent.keyDown(document, { code: 'Digit2', metaKey: true });
    expect(push).toHaveBeenCalledTimes(1);
  });
});
