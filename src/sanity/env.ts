// Sanity environment configuration.
// These are read from environment variables so the project ID / dataset are
// never hard-coded. Set them in .env.local (local) and in Vercel (production):
//   NEXT_PUBLIC_SANITY_PROJECT_ID   — your Sanity project id
//   NEXT_PUBLIC_SANITY_DATASET      — usually "production"
//   NEXT_PUBLIC_SANITY_API_VERSION  — a date, pinned (optional)
//
// The "placeholder" project-id fallback only exists so the app still builds
// before the real id is configured. When it is in effect, isSanityConfigured
// is false and the site renders its built-in default content.

export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-12-01";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder";

// True only when a real Sanity project id has been provided.
export const isSanityConfigured = Boolean(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
);
