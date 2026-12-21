// Copyright © Todd Agriscience, Inc. All rights reserved.

/**
 * Layout wrapper for Stories listing and detail routes.
 * Listing and story metadata live on their respective pages so a story URL
 * does not inherit the listing title.
 *
 * @param props - Layout children slot
 * @returns The wrapped Stories route
 */
export default function StoriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
