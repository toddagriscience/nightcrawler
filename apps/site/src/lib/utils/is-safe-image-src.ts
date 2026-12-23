// Copyright © Todd Agriscience, Inc. All rights reserved.

/** Allow root-relative paths and the Sanity HTTPS origin permitted by Next Image. */
export function isSafeImageSrc(src: string): boolean {
  return /^(?:\/(?![\\/])|https:\/\/cdn\.sanity\.io\/)/.test(src);
}
