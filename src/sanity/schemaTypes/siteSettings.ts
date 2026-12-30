import { defineType, defineField } from "sanity";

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
  ],

  preview: {
    prepare: () => ({ title: "Site Settings" }),
  },
});
