import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "@/sanity/env";

const builder = createImageUrlBuilder({ projectId, dataset });

/**
 * Build a CDN URL for an uploaded Sanity image, or return null when there is
 * no image. Rendered via a plain <img>, so no next/image remote config needed.
 */
export function urlForImage(
  source: SanityImageSource | undefined | null,
  width = 1280
): string | null {
  if (!source) return null;
  // A GROQ-projected image has an `asset` ref; guard against empty objects.
  if (typeof source === "object" && !("asset" in source) && !("_ref" in source)) {
    return null;
  }
  try {
    return builder.image(source).width(width).fit("max").auto("format").url();
  } catch {
    return null;
  }
}

/** 1200×630 crop used for link previews (WhatsApp, Facebook, X). */
export function urlForShareImage(
  source: SanityImageSource | undefined | null
): string | null {
  if (!source || !urlForImage(source)) return null;
  return builder.image(source).width(1200).height(630).fit("crop").format("jpg").url();
}
