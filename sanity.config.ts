/**
 * Sanity Studio configuration — powers the admin panel mounted at /studio
 * and the `sanity` CLI. Uses relative imports (not the @/ alias) so the
 * Sanity CLI can read this file without Next's path resolution.
 */
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  name: "default",
  title: "CCN Christ's Calvary",
  basePath: "/studio",
  projectId,
  dataset,
  schema,
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],
});
