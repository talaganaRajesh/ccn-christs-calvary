/**
 * Every heading, button label and message on the homepage that has no field of
 * its own. Each entry becomes an optional box in the Studio's "Headings &
 * buttons" tab; an empty box shows the text below.
 */
export const TEXT_SECTIONS = {
  topbar: "Top bar",
  hero: "Hero buttons",
  qr: "QR code card",
  headings: "Section headings",
  live: "Live & radio text",
  verseGive: "Bible verse & giving",
  about: "About, reviews & location",
  footer: "Contact box & footer",
} as const;

type Entry = readonly [section: keyof typeof TEXT_SECTIONS, title: string, fallback: string];

export const TEXT = {
  navName: ["topbar", "Name next to the logo", "Christ's Calvary"],
  logoAlt: ["topbar", "Logo description (for screen readers and Google)", "CCN Christ's Calvary Telugu Church logo"],
  giveButton: ["topbar", "Give button (top)", "Give"],
  whatsappButton: ["topbar", "WhatsApp button (top)", "WhatsApp"],
  liveAlt: ["live", "Video name (shown if there is no picture)", "Live service"],
  radioAlt: ["live", "Radio name (shown if there is no picture)", "CCN Radio"],
  radioButton: ["hero", "Radio button", "CCN Radio"],
  watchButton: ["hero", "Watch button", "Watch Live"],
  youtubeButton: ["hero", "YouTube button", "YouTube"],
  qrTitle: ["qr", "Heading", "Scan to open"],
  qrText: ["qr", "Text", "Share this card anywhere — scan the QR code to visit our website instantly."],
  installButton: ["qr", "Install button", "Add to Home Screen"],
  installStepsIos: ["qr", "Install steps (iPhone)", "Tap the Share button in Safari, then choose “Add to Home Screen”."],
  installSteps: ["qr", "Install steps (other phones)", "Open your browser menu and choose “Install app” or “Add to Home Screen”."],
  liveTitle: ["headings", "Live section", "Live Services"],
  radioTitle: ["headings", "Radio section", "CCN Radio"],
  verseTitle: ["headings", "Bible verse section", "CCN Today's Bible Verse"],
  timesTitle: ["headings", "Service times section", "Service Time"],
  aboutTitle: ["headings", "About section", "About Us"],
  reviewsTitle: ["headings", "Reviews section", "Google Reviews"],
  giveTitle: ["headings", "Giving section", "Give Now"],
  locationTitle: ["headings", "Location section", "Location"],
  countdownHeading: ["live", "Countdown heading", "Live Service Starts in"],
  liveNow: ["live", "Heading once the service has started", "🔴 We Are Live!"],
  noService: ["live", "Message when no date is set", "No upcoming live service scheduled"],
  days: ["live", "Countdown: days", "Days"],
  hours: ["live", "Countdown: hours", "Hours"],
  minutes: ["live", "Countdown: minutes", "Minutes"],
  seconds: ["live", "Countdown: seconds", "Seconds"],
  liveScreen: ["live", "Label above the video", "Live Screen"],
  watchYoutube: ["live", "YouTube link", "Watch on YouTube"],
  radioIntro: ["live", "Radio introduction", "Tune in to CCN Radio — Sunday live worship and the Word, streaming online."],
  radioOffAir: ["live", "Radio off-air message", "CCN Radio is currently off air."],
  verseAlt: ["verseGive", "Bible verse picture description", "CCN Daily Bible Verse"],
  verseText: ["verseGive", "Bible verse introduction", "Today's daily Bible verse from CCN Christ's Calvary."],
  giveAlt: ["verseGive", "Give Now picture description", "Give Now - CCN Ministries"],
  giveText: ["verseGive", "Giving introduction", "At CCN Christ's Calvary (TGS CCN Ministries), we believe that giving is not a burden but a blessing. Your offerings and tithes help us continue spreading God's love."],
  giveNowButton: ["verseGive", "Give button", "Give Now"],
  offerHeading: ["about", "About: offerings heading", "What We Offer"],
  areasHeading: ["about", "About: areas heading", "Areas We Serve"],
  accessHeading: ["about", "About: accessibility heading", "Accessibility"],
  reviewsCountLabel: ["about", "Words after the review count", "reviews on Google"],
  seeAllReviews: ["about", "All reviews link", "See all reviews on Google →"],
  writeReview: ["about", "Write review button", "Write a Review"],
  openMaps: ["about", "Open map link", "Open in Maps"],
  share: ["about", "Share button", "Share"],
  linkCopied: ["about", "Message after copying a location", "Location link copied!"],
  connectTitle: ["footer", "Contact heading", "Connect with Us"],
  connectText: ["footer", "Contact text", "Reach out to us directly on WhatsApp — we'd love to hear from you."],
  connectButton: ["footer", "Contact button", "Connect Us"],
  playStoreButton: ["footer", "Google Play button", "Get it on Google Play"],
  copyright: ["footer", "Copyright line", "© 2026 CCN Christ's Calvary. All rights reserved."],
} satisfies Record<string, Entry>;

export type TextKey = keyof typeof TEXT;

export const resolveText = (raw: Record<string, unknown> = {}) =>
  Object.fromEntries(
    Object.entries(TEXT).map(([key, [, , fallback]]) => {
      const v = raw[key];
      return [key, typeof v === "string" && v.trim() !== "" ? v : fallback];
    })
  ) as Record<TextKey, string>;
