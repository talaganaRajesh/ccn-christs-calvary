/**
 * Embedded Sanity Studio — the content admin panel, served at /studio.
 * Handles all /studio/* routes (the optional catch-all segment).
 *
 * The Studio is a client-only admin SPA, so there is nothing to prerender.
 * `connection()` (wrapped in <Suspense> per Cache Components rules) opts the
 * dynamic Studio out of the static shell; the actual UI lives in the
 * "use client" `Studio` component so the `sanity` package stays out of the
 * server graph. Page metadata / no-index live in the sibling server layout.
 *
 * No `export const dynamic`: route-segment configs throw under Cache Components.
 */
import { connection } from "next/server";
import { Suspense } from "react";
import Studio from "./Studio";

async function StudioLoader() {
  await connection();
  return <Studio />;
}

export default function StudioPage() {
  return (
    <Suspense fallback={null}>
      <StudioLoader />
    </Suspense>
  );
}
