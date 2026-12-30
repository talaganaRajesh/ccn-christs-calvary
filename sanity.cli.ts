/**
 * Sanity CLI config — used by `npx sanity ...` commands
 * (dataset import, deploy, etc). Project id / dataset come from the same
 * env module the app uses. Ensure .env.local is present (or the vars are
 * exported) when running CLI commands so the real project id is picked up.
 */
import { defineCliConfig } from "sanity/cli";
import { projectId, dataset } from "./src/sanity/env";

export default defineCliConfig({
  api: { projectId, dataset },
});
