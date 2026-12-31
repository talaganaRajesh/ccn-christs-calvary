# Sanity CMS — Setup Guide (CCN Christ's Calvary)

The site now reads its content from **Sanity**, a hosted CMS. You (and the
church team) edit everything from an admin panel at **`/studio`** on the site.
No code changes are needed to update content.

Until the steps below are done, the site keeps working and shows the **built-in
default content** (the current text, reviews, live/radio URLs) — it never goes
blank. Do these steps once to switch it over to Sanity.

> You do these parts because they need your Sanity login and your Vercel
> account — I can't do them for you. Each step says exactly what to click.

---

## What's already built (no action needed)

- Admin panel (Sanity Studio) embedded at **`/studio`**.
- All homepage content is editable: hero text, contact + social links, live
  stream, CCN Radio, countdown, service times, reviews, about, areas served.
- The site reads content on the server (good for SEO) and refreshes within
  ~1 minute of an edit, or **instantly** once the webhook (step 6) is set up.
- Built-in defaults + error handling so the site never renders empty.

---

## Step 1 — Create a Sanity project (free)

1. Go to **https://www.sanity.io/manage** and sign up / log in (Google or GitHub is fine).
2. Click **Create new project**. Name it e.g. `CCN Christ's Calvary`.
3. When it asks for a **dataset**, create one named **`production`** and choose
   **Public** (important — the website reads published content without a token).
4. Open the project → **copy the Project ID** (looks like `a1b2c3d4`).

---

## Step 2 — Local environment variables

In the project folder, copy the template and fill it in:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=<your project id from step 1>
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-01
SANITY_REVALIDATE_SECRET=<any long random string>
```

Generate a secret (Windows, in the project folder):

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy its output into `SANITY_REVALIDATE_SECRET` (or just type a long random
string). Keep `.env.local` private — it is git-ignored.

---

## Step 3 — Import the starter content (optional but recommended)

This pre-fills Sanity with the site's current content so the team edits real
text instead of starting from a blank Studio.

**Do step 2 first** — the CLI reads your project id from `.env.local`, so that
file must exist before these commands. Then, from the project folder:

```bash
npx sanity login
npx sanity dataset import sanity/seed.ndjson production
```

Run it once. If you ever need to re-import, add `--replace` to overwrite the
existing documents:
`npx sanity dataset import sanity/seed.ndjson production --replace`

**If you skip this step:** the Studio starts empty. The site keeps showing the
built-in default text and reviews until you create and publish a **Site
Settings** document — but note that once that document exists, the **live
stream and CCN Radio** sections read only from it. If you leave their URL/poster
fields blank, those sections turn off (treated as "no stream / off-air"), rather
than falling back to the built-in URLs. Importing the seed avoids this by
pre-filling them.

---

## Step 4 — Allow the Studio to talk to Sanity (CORS)

In **https://www.sanity.io/manage** → your project → **API** → **CORS origins**,
add these, each with **Allow credentials** ticked:

- `http://localhost:3000`  (for local development)
- `https://YOUR-PRODUCTION-DOMAIN`  (e.g. `https://christcalvary.com` and/or your `*.vercel.app` URL)

---

## Step 5 — Set the environment variables in Vercel

Vercel → your project → **Settings → Environment Variables**. Add the same four
variables for **Production** and **Preview**:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | your project id |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2024-12-01` |
| `SANITY_REVALIDATE_SECRET` | the same secret from step 2 |

**Set these before (or redeploy after) pushing**, otherwise the deployed build
uses the placeholder id and shows default content + a non-functional Studio.

---

## Step 6 — Instant updates on publish (webhook)

So edits go live immediately (not just within ~1 min):

Sanity **manage** → your project → **API → Webhooks → Create webhook**:

- **Name:** Revalidate Next.js
- **URL:** `https://YOUR-PRODUCTION-DOMAIN/api/revalidate`
- **Dataset:** `production`
- **Trigger on:** Create, Update, Delete
- **HTTP method:** `POST`
- **API version:** `v2024-12-01` (or latest)
- **Projection:** `{ "_type": _type }`
- **Secret:** the same `SANITY_REVALIDATE_SECRET` from step 2
- **Enable:** on

---

## Step 7 — Invite the church team (so they can edit)

Only people you invite to the Sanity project can log in to `/studio`. In
**https://www.sanity.io/manage** → your project → **Members → Invite members**,
enter each person's email and give them the **Editor** role (Editor can create,
edit and publish content but can't change project settings or billing). They'll
get an email to accept and set a password.

---

## Step 8 — Deploy & edit

1. Commit and push (code is already committed on `main`).
2. After Vercel deploys, open **`https://YOUR-PRODUCTION-DOMAIN/studio`** and log
   in with your Sanity account. You'll see **Site Settings** (one document) and
   **Reviews**.
3. Edit, press **Publish**. The site updates within seconds (webhook) or ~1 min.

> **Images:** For the live/radio posters you can either upload an image in the
> Studio *or* paste a hosted image URL — the uploaded image wins if both are set.
> The logo and hero background are still the files in `/public` (ask if you want
> those made editable in Studio too).

---

## Optional — a separate hosted Studio

If you'd also like an admin URL independent of the site, run:

```bash
npx sanity deploy
```

and pick a name → it gives you `https://<name>.sanity.studio`. The embedded
`/studio` keeps working either way.
