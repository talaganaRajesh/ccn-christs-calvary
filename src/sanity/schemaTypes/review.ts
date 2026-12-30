import { defineType, defineField } from "sanity";

/**
 * Review — one Google review card shown on the homepage.
 * Order on the site follows the "orderRank"/manual order; here we sort newest
 * first by `order` then by name. Create one document per review.
 */
export const review = defineType({
  name: "review",
  title: "Review",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Reviewer name",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "rating",
      title: "Rating (1–5)",
      type: "number",
      initialValue: 5,
      validation: (r) => r.required().min(1).max(5).integer(),
    }),
    defineField({
      name: "date",
      title: "Date label (e.g. August 2026)",
      type: "string",
    }),
    defineField({
      name: "text",
      title: "Review text",
      type: "text",
      rows: 4,
      validation: (r) => r.required(),
    }),
    defineField({
      name: "order",
      title: "Sort order (lower shows first)",
      type: "number",
      initialValue: 100,
      description: "Reviews are shown in ascending order of this number.",
    }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "displayOrder",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "text", rating: "rating" },
    prepare: ({ title, subtitle, rating }) => ({
      title: `${title ?? "Review"} (${rating ?? "?"}★)`,
      subtitle,
    }),
  },
});
