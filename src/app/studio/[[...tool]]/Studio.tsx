"use client";

/**
 * Client boundary for the embedded Sanity Studio. Isolating the `sanity`
 * import behind "use client" keeps it out of the React Server Component graph
 * (see page.tsx / the swr react-server incompatibility).
 */
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export default function Studio() {
  return <NextStudio config={config} />;
}
