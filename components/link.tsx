import NextLink from "next/link";
import type { ComponentProps } from "react";

// Same as next/link, but pages are fetched when tapped, not in the background.
// Background fetching downloads every page whose link scrolls into view, which costs visitors mobile data.
export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
