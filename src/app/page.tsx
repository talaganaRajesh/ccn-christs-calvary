import HomeClient from "@/components/HomeClient";
import { getSiteData, getReviews } from "@/sanity/lib/data";
import type { SiteData } from "@/sanity/lib/defaults";

/* ───────────────── STRUCTURED DATA (SEO) ───────────────── */
function StructuredData({ site }: { site: SiteData }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: "CCN Christ's Calvary Telugu Church",
    alternateName: "CCN Christ's Calvary",
    description:
      "CCN Christ's Calvary is a Telugu-speaking Christian church in Bangalore offering worship services, biblical teaching, and church fellowship since 2012.",
    url: site.contact.website,
    telephone: site.contact.phone,
    email: site.contact.email,
    foundingDate: "2012",
    image: `${site.contact.website.replace(/\/$/, "")}/images/hero-poster.png`,
    address: [
      { "@type": "PostalAddress", streetAddress: "CCN Christ's Calvary Telugu Church Campus, near Riyan International School Academy, Horamavu Agara", addressLocality: "Horamavu, Bengaluru", addressRegion: "Karnataka", postalCode: "560113", addressCountry: "IN" },
      { "@type": "PostalAddress", streetAddress: "CCN Christ's Calvary Telugu Church", addressLocality: "KR Puram, Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
    ],
    geo: { "@type": "GeoCoordinates", latitude: "13.0285", longitude: "77.6540" },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "20:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "10:00", closes: "12:00" },
    ],
    sameAs: [site.social.youtube, site.social.facebook, site.social.instagram].filter(Boolean),
    aggregateRating: { "@type": "AggregateRating", ratingValue: site.reviewsSummary.rating, reviewCount: String(site.reviewsSummary.count), bestRating: "5", worstRating: "1" },
    priceRange: "Free",
    hasMap: "https://maps.google.com/?cid=2554599046961148333",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

/* ───────────────── MAIN PAGE ───────────────── */
export default async function HomePage() {
  const [site, reviews] = await Promise.all([getSiteData(), getReviews()]);
  return (
    <>
      <StructuredData site={site} />
      <HomeClient site={site} reviews={reviews} />
    </>
  );
}
