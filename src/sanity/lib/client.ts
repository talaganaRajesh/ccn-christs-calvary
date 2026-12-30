import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, isSanityConfigured } from "@/sanity/env";

/**
 * Read-only Sanity client for fetching published content.
 *
 * - `useCdn: false` so a webhook-triggered refetch never reads stale,
 *   pre-publish content from the API CDN.
 * - `null` when no real project id is configured, so callers fall back to
 *   the built-in default content instead of hitting a non-existent project.
 */
export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      perspective: "published",
    })
  : null;
