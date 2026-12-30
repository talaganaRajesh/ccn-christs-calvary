import type { StructureResolver } from "sanity/structure";

/**
 * Studio structure: show "Site Settings" as a single editable document
 * (singleton) and "Reviews" as a normal list.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(
          S.document().schemaType("siteSettings").documentId("siteSettings")
        ),
      S.divider(),
      S.documentTypeListItem("review").title("Reviews"),
    ]);
