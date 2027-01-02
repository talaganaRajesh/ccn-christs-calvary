import { defineType, defineField } from "sanity";
// Relative imports: the Sanity CLI reads this file without the @/ alias.
import { DEFAULT_SITE } from "../lib/defaults";
import { TEXT, TEXT_SECTIONS } from "../lib/text";

const picture = (name: string, title: string, description: string) =>
  defineField({ name, title, description, type: "image", group: "pictures", options: { hotspot: true } });

const pictureUrl = (name: string, title: string, placeholder: string) =>
  defineField({ name, title, type: "url", group: "pictures", placeholder, validation: (r) => r.uri({ scheme: ["http", "https"] }) });

const link = (name: string, title: string, placeholder: string) =>
  defineField({ name, title, type: "url", group: "links", placeholder, validation: (r) => r.uri({ scheme: ["http", "https"] }) });

/**
 * Site Settings — a single (singleton) document that holds all editable
 * content for the homepage except the Google reviews (those are separate
 * `review` documents). Fields are organised into tabs (groups) for a tidy
 * editing experience in the Studio.
 */
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  groups: [
    { name: "live", title: "Live & Radio", default: true },
    { name: "hero", title: "Hero" },
    { name: "contact", title: "Contact & Social" },
    { name: "services", title: "Service Times" },
    { name: "about", title: "About" },
    { name: "reviews", title: "Reviews summary" },
    { name: "pictures", title: "Pictures" },
    { name: "links", title: "Links" },
    { name: "locations", title: "Locations" },
    { name: "text", title: "Headings & buttons" },
    { name: "seo", title: "SEO (Google & sharing)" },
  ],

  fields: [
    // ---------------- Live service ----------------
    defineField({
      name: "countdownTarget",
      title: "Live service countdown — date & time",
      description:
        "When the next live service starts. Shown as a countdown on the homepage. Leave empty for no countdown.",
      type: "datetime",
      group: "live",
    }),
    defineField({
      name: "liveStreamUrl",
      title: "Live stream URL (iframe embed or HLS .m3u8)",
      description:
        "The live-service player embed URL, or an HLS link ending in .m3u8. Leave empty to hide the live player.",
      type: "url",
      group: "live",
      validation: (r) => r.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "liveThumbnail",
      title: "Live service thumbnail (upload)",
      description:
        "Poster image shown before the visitor presses play. Upload here, OR paste a hosted image link below.",
      type: "image",
      group: "live",
      options: { hotspot: true },
    }),
    defineField({
      name: "liveThumbnailUrl",
      title: "…or live thumbnail image URL",
      description:
        "Hosted image link (e.g. a .webp). Used only if no image is uploaded above.",
      type: "url",
      group: "live",
      validation: (r) => r.uri({ scheme: ["http", "https"] }),
    }),

    // ---------------- Radio ----------------
    defineField({
      name: "radioStreamUrl",
      title: "CCN Radio stream URL (iframe embed or HLS .m3u8)",
      description:
        "The radio player embed URL. Leave both radio fields empty to show an 'off air' message.",
      type: "url",
      group: "live",
      validation: (r) => r.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "radioThumbnail",
      title: "Radio banner (upload)",
      type: "image",
      group: "live",
      options: { hotspot: true },
    }),
    defineField({
      name: "radioThumbnailUrl",
      title: "…or radio banner image URL",
      description: "Used only if no radio banner is uploaded above.",
      type: "url",
      group: "live",
      validation: (r) => r.uri({ scheme: ["http", "https"] }),
    }),

    // ---------------- Hero ----------------
    defineField({ name: "heroEyebrow", title: "Hero — top line (e.g. Pastor name)", type: "string", group: "hero" }),
    defineField({ name: "heroSubtitle", title: "Hero — subtitle", type: "string", group: "hero" }),
    defineField({ name: "heroTitle", title: "Hero — title", type: "string", group: "hero" }),
    defineField({ name: "heroDescription", title: "Hero — description", type: "text", rows: 4, group: "hero" }),

    // ---------------- Contact & social ----------------
    defineField({ name: "phone", title: "Phone (with country code, e.g. +918495895957)", type: "string", group: "contact" }),
    defineField({ name: "email", title: "Email", type: "string", group: "contact" }),
    defineField({ name: "website", title: "Website URL", type: "url", group: "contact" }),
    defineField({ name: "youtube", title: "YouTube URL", type: "url", group: "contact" }),
    defineField({ name: "facebook", title: "Facebook URL", type: "url", group: "contact" }),
    defineField({ name: "instagram", title: "Instagram URL", type: "url", group: "contact" }),

    // ---------------- Service times ----------------
    defineField({
      name: "serviceTimes",
      title: "Service times",
      type: "array",
      group: "services",
      of: [
        defineField({
          name: "serviceTime",
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "time", title: "Time (e.g. 10:00 AM)", type: "string" }),
            defineField({ name: "frequency", title: "Frequency (e.g. Every Sunday)", type: "string" }),
            defineField({
              name: "kind",
              title: "Icon",
              type: "string",
              options: { list: [
                { title: "Service (calendar)", value: "service" },
                { title: "Prayer (hands)", value: "prayer" },
              ] },
              initialValue: "service",
            }),
          ],
          preview: { select: { title: "title", subtitle: "time" } },
        }),
      ],
    }),
    defineField({ name: "officeHours", title: "Office hours line", type: "string", group: "services" }),

    // ---------------- About ----------------
    defineField({
      name: "aboutParagraphs",
      title: "About — paragraphs",
      type: "array",
      of: [{ type: "text" }],
      group: "about",
    }),
    defineField({
      name: "offerings",
      title: "What we offer (tags)",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      group: "about",
    }),
    defineField({
      name: "areasServed",
      title: "Areas we serve",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      group: "about",
    }),
    defineField({
      name: "accessibility",
      title: "Accessibility notes",
      type: "array",
      of: [{ type: "string" }],
      group: "about",
    }),

    // ---------------- Reviews summary ----------------
    defineField({ name: "reviewsRating", title: "Average rating (e.g. 5.0)", type: "string", group: "reviews" }),
    defineField({ name: "reviewsCount", title: "Number of Google reviews", type: "number", group: "reviews" }),
    defineField({ name: "reviewsGoogleUrl", title: "Google reviews URL", type: "url", group: "reviews" }),

    // ---------------- Pictures ----------------
    picture("logoImage", "Logo (top bar and footer)", "Empty = current logo."),
    picture("heroImage", "Top background picture", "Large picture behind the welcome text. Empty = current picture."),
    picture("verseImage", "Daily Bible verse picture (upload)", "Upload here, OR paste a link below."),
    pictureUrl("verseImageUrl", "…or daily Bible verse picture link", DEFAULT_SITE.images.verse),
    picture("giveImage", "Give Now picture (upload)", "Upload here, OR paste a link below."),
    pictureUrl("giveImageUrl", "…or Give Now picture link", DEFAULT_SITE.images.give),

    // ---------------- Links ----------------
    link("giveUrl", "Giving / payment link", DEFAULT_SITE.links.give),
    link("writeReviewUrl", "\"Write a Review\" link", DEFAULT_SITE.links.writeReview),
    link("playStoreUrl", "Google Play app link", DEFAULT_SITE.links.playStore),

    // ---------------- Locations ----------------
    defineField({
      name: "locations",
      title: "Church locations",
      description: "Leave empty to keep the current Horamavu and KR Puram entries. If you add any, add ALL your locations: this list replaces them.",
      type: "array",
      group: "locations",
      of: [
        defineField({
          name: "location",
          type: "object",
          fields: [
            defineField({ name: "name", title: "Button name (e.g. Horamavu)", type: "string", validation: (r) => r.required() }),
            defineField({ name: "heading", title: "Heading (e.g. Horamavu Campus)", type: "string" }),
            defineField({ name: "address", title: "Address", type: "text", rows: 2, validation: (r) => r.required() }),
            defineField({ name: "mapSearch", title: "Map search (optional)", description: "Only if the map shows the wrong place. Empty = the address is used.", type: "string" }),
            defineField({ name: "mapsLink", title: "Google Maps link", description: "In Google Maps: Share → Copy link.", type: "url", validation: (r) => r.required() }),
            defineField({ name: "showPhone", title: "Show phone number here", type: "boolean", initialValue: false }),
          ],
          preview: { select: { title: "name", subtitle: "address" } },
        }),
      ],
    }),

    // ---------------- Headings & buttons ----------------
    defineField({
      name: "text",
      title: "Headings, buttons and messages",
      description: "The grey text in each box is what the website shows now. Type only in the boxes you want to change.",
      type: "object",
      group: "text",
      fieldsets: Object.entries(TEXT_SECTIONS).map(([name, title]) => ({
        name,
        title,
        options: { collapsible: true, collapsed: true },
      })),
      fields: Object.entries(TEXT).map(([name, [fieldset, title, placeholder]]) =>
        defineField({ name, title, type: "string", fieldset, placeholder })
      ),
    }),

    // ---------------- SEO ----------------
    // Every field is optional: empty ones fall back to the built-in values
    // in DEFAULT_SITE.seo.
    defineField({
      name: "seoTitle",
      title: "Page title",
      description:
        "The blue headline in Google results and the browser tab name. Aim for under 60 characters, e.g. \"CCN Christ's Calvary | Telugu Church in Bangalore\". Leave empty to keep the current title.",
      type: "string",
      group: "seo",
      validation: (r) => r.max(60).warning("Google usually cuts off titles longer than 60 characters."),
    }),
    defineField({
      name: "seoDescription",
      title: "Description",
      description:
        "The short text under the headline in Google results. Say who you are, where you are and when you meet, in about 160 characters. Leave empty to keep the current description.",
      type: "text",
      rows: 3,
      group: "seo",
      validation: (r) => r.max(160).warning("Google usually cuts off descriptions longer than 160 characters."),
    }),
    defineField({
      name: "seoKeywords",
      title: "Keywords / tags",
      description:
        "Type a phrase and press Enter. Note: your list REPLACES the built-in keywords, so include every phrase you want. Leave empty to keep the built-in list. (Google ignores keywords; the title and description matter far more.)",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      group: "seo",
    }),
    defineField({
      name: "shareTitle",
      title: "Sharing title (WhatsApp, Facebook, X)",
      description: "Headline shown when someone shares the website link. Leave empty to use the page title.",
      type: "string",
      group: "seo",
    }),
    defineField({
      name: "shareDescription",
      title: "Sharing description",
      description: "Text shown when someone shares the website link. Leave empty to use the description above.",
      type: "text",
      rows: 3,
      group: "seo",
    }),
    defineField({
      name: "shareImage",
      title: "Sharing image",
      description:
        "Picture shown when someone shares the website link. Best size: 1200 × 630 pixels (wide).",
      type: "image",
      options: { hotspot: true },
      group: "seo",
    }),
    defineField({
      name: "googleVerification",
      title: "Google Search Console verification code",
      description:
        "Only needed to connect Google Search Console. Paste the code from Google's \"HTML tag\" method (the whole tag or just the content value).",
      type: "string",
      group: "seo",
    }),
  ],

  preview: {
    prepare: () => ({ title: "Site Settings" }),
  },
});
