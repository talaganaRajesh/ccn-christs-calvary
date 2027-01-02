import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import { urlForImage, urlForShareImage } from "@/sanity/lib/image";
import {
  DEFAULT_SITE,
  DEFAULT_REVIEWS,
  type SiteData,
  type ReviewItem,
  type ServiceTime,
} from "@/sanity/lib/defaults";

/** Cache tags — the revalidate webhook invalidates these by Sanity _type. */
export const SETTINGS_TAG = "siteSettings";
export const REVIEWS_TAG = "review";

const SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  countdownTarget, liveStreamUrl, liveThumbnail, liveThumbnailUrl,
  radioStreamUrl, radioThumbnail, radioThumbnailUrl,
  heroEyebrow, heroSubtitle, heroTitle, heroDescription,
  phone, email, website, youtube, facebook, instagram,
  serviceTimes[]{ title, time, frequency, kind },
  officeHours,
  aboutParagraphs, offerings, areasServed, accessibility,
  reviewsRating, reviewsCount, reviewsGoogleUrl,
  seoTitle, seoDescription, seoKeywords,
  shareTitle, shareDescription, shareImage,
  googleVerification
}`;

const REVIEWS_QUERY = `*[_type == "review"] | order(order asc, _createdAt asc){
  name, rating, date, text
}`;

/* ---------------- small merge helpers ---------------- */
const str = (v: unknown, def: string): string =>
  typeof v === "string" && v.trim() !== "" ? v : def;
const num = (v: unknown, def: number): number =>
  typeof v === "number" && !Number.isNaN(v) ? v : def;
const arr = <T>(v: unknown, def: T[]): T[] =>
  Array.isArray(v) && v.length > 0 ? (v as T[]) : def;
// For a value that may legitimately be empty (e.g. countdown cleared on purpose):
const strOrDefault = (v: unknown, def: string): string =>
  typeof v === "string" ? v : def;

/** Resolve an image field (uploaded image preferred, then URL string, then default). */
function resolveImage(image: unknown, urlString: unknown, def: string): string {
  const uploaded = urlForImage(image as never);
  if (uploaded) return uploaded;
  if (typeof urlString === "string" && urlString.trim() !== "") return urlString;
  return def;
}

function resolveSeo(raw: Record<string, unknown>): SiteData["seo"] {
  const d = DEFAULT_SITE.seo;
  const title = str(raw.seoTitle, "");
  const description = str(raw.seoDescription, "");
  const shareTitle = str(raw.shareTitle, title);
  const shareDescription = str(raw.shareDescription, description);
  const shareImage = urlForShareImage(raw.shareImage as never);
  // Editors may paste Google's whole <meta> tag; keep only its content value.
  const code = str(raw.googleVerification, "");
  return {
    title: title || d.title,
    description: description || d.description,
    keywords: arr<string>(raw.seoKeywords, d.keywords),
    ogTitle: shareTitle || d.ogTitle,
    ogDescription: shareDescription || d.ogDescription,
    twitterTitle: shareTitle || d.twitterTitle,
    twitterDescription: shareDescription || d.twitterDescription,
    schemaDescription: description || d.schemaDescription,
    image: shareImage ? { url: shareImage, alt: shareTitle || d.image.alt } : d.image,
    googleVerification: (code.match(/content=["']([^"']+)["']/)?.[1] ?? code).trim(),
  };
}

/* ---------------- resolvers (merge Sanity over defaults) ---------------- */

type RawSettings = Record<string, unknown> | null;

function resolveSiteData(raw: RawSettings): SiteData {
  const d = DEFAULT_SITE;
  if (!raw) return d;

  const serviceTimes = arr<Partial<ServiceTime>>(raw.serviceTimes, []);

  return {
    hero: {
      eyebrow: str(raw.heroEyebrow, d.hero.eyebrow),
      subtitle: str(raw.heroSubtitle, d.hero.subtitle),
      title: str(raw.heroTitle, d.hero.title),
      description: str(raw.heroDescription, d.hero.description),
    },
    contact: {
      phone: str(raw.phone, d.contact.phone),
      email: str(raw.email, d.contact.email),
      website: str(raw.website, d.contact.website),
    },
    social: {
      youtube: str(raw.youtube, d.social.youtube),
      facebook: str(raw.facebook, d.social.facebook),
      instagram: str(raw.instagram, d.social.instagram),
    },
    // Live & radio are AUTHORITATIVE once a settings document exists, so the
    // team can hide the player / go off air / remove an old poster by clearing
    // the fields. Defaults only apply when there is no document (early return).
    live: {
      countdownTarget: str(raw.countdownTarget, d.live.countdownTarget),
      streamUrl: typeof raw.liveStreamUrl === "string" ? raw.liveStreamUrl : "",
      thumbnailUrl: resolveImage(raw.liveThumbnail, raw.liveThumbnailUrl, ""),
    },
    radio: {
      streamUrl: typeof raw.radioStreamUrl === "string" ? raw.radioStreamUrl : "",
      thumbnailUrl: resolveImage(raw.radioThumbnail, raw.radioThumbnailUrl, ""),
    },
    serviceTimes:
      serviceTimes.length > 0
        ? serviceTimes.map((s) => ({
            title: str(s.title, ""),
            time: str(s.time, ""),
            frequency: str(s.frequency, ""),
            kind: s.kind === "prayer" ? "prayer" : "service",
          }))
        : d.serviceTimes,
    officeHours: str(raw.officeHours, d.officeHours),
    about: {
      paragraphs: arr<string>(raw.aboutParagraphs, d.about.paragraphs),
      offerings: arr<string>(raw.offerings, d.about.offerings),
      areasServed: arr<string>(raw.areasServed, d.about.areasServed),
      accessibility: arr<string>(raw.accessibility, d.about.accessibility),
    },
    reviewsSummary: {
      rating: str(raw.reviewsRating, d.reviewsSummary.rating),
      count: num(raw.reviewsCount, d.reviewsSummary.count),
      googleUrl: str(raw.reviewsGoogleUrl, d.reviewsSummary.googleUrl),
    },
    seo: resolveSeo(raw),
  };
}

function resolveReviews(raw: unknown): ReviewItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return DEFAULT_REVIEWS;
  return raw
    .map((r): ReviewItem => {
      const o = r as Record<string, unknown>;
      return {
        name: str(o.name, ""),
        rating: num(o.rating, 5),
        date: str(o.date, ""),
        text: str(o.text, ""),
      };
    })
    .filter((r) => r.name && r.text);
}

/* ---------------- cached fetchers ---------------- */
// These may throw (network). The exported getters catch outside the cache so a
// transient failure is never stored as "no content".

async function fetchSettingsRaw(): Promise<RawSettings> {
  "use cache";
  cacheTag(SETTINGS_TAG);
  cacheLife("minutes"); // self-heals ~1 min; webhook invalidates instantly
  if (!client) return null;
  return client.fetch<RawSettings>(SETTINGS_QUERY);
}

async function fetchReviewsRaw(): Promise<unknown> {
  "use cache";
  cacheTag(REVIEWS_TAG);
  cacheLife("hours"); // reviews change rarely; webhook invalidates on publish
  if (!client) return null;
  return client.fetch(REVIEWS_QUERY);
}

/* ---------------- public API (used by the page) ---------------- */

export async function getSiteData(): Promise<SiteData> {
  let raw: RawSettings = null;
  try {
    raw = await fetchSettingsRaw();
  } catch (err) {
    console.error("[sanity] settings fetch failed, using defaults:", err);
    raw = null;
  }
  return resolveSiteData(raw);
}

export async function getReviews(): Promise<ReviewItem[]> {
  let raw: unknown = null;
  try {
    raw = await fetchReviewsRaw();
  } catch (err) {
    console.error("[sanity] reviews fetch failed, using defaults:", err);
    raw = null;
  }
  return resolveReviews(raw);
}
