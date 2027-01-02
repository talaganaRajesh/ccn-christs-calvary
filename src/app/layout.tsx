import type { Metadata } from "next";
import "./globals.css";
import { getSiteData } from "@/sanity/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSiteData();
  const images = [{ url: seo.image.url, width: 1200, height: 630, alt: seo.image.alt }];

  return {
    metadataBase: new URL("https://ccnchristscalvary.org"),
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: "CCN Christ's Calvary" }],
    creator: "CCN Christ's Calvary",
    publisher: "CCN Christ's Calvary",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: "https://ccnchristscalvary.org",
      siteName: "CCN Christ's Calvary",
      title: seo.ogTitle,
      description: seo.ogDescription,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.twitterTitle,
      description: seo.twitterDescription,
      images: [seo.image.url],
    },
    alternates: {
      canonical: "https://ccnchristscalvary.org",
    },
    category: "religion",
    ...(seo.googleVerification && {
      verification: { google: seo.googleVerification },
    }),
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#0F172A" />
        <meta name="geo.region" content="IN-KA" />
        <meta name="geo.placename" content="Bengaluru" />
        <meta name="geo.position" content="13.0285;77.6540" />
        <meta name="ICBM" content="13.0285, 77.6540" />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
