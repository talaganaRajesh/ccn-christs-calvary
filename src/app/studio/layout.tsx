import type { Metadata, Viewport } from "next";

// Server layout for the Studio route. Defined here (not in the client page)
// so metadata/viewport exports are valid, and so this file does not pull the
// `sanity` package into the server-component graph.

export const metadata: Metadata = {
  title: "CCN Christ's Calvary — Content Studio",
  // The admin panel must never be indexed by search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
