import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ccnchristscalvary.org"),
  title: "CCN Christ's Calvary Telugu Church | A Telugu Church in Bangalore",
  description:
    "CCN Christ's Calvary is a Telugu-speaking church in Bangalore offering worship services, biblical teaching, and church fellowship. Locations at Horamavu & KR Puram. Sunday Service at 10:00 AM. Join us for prayer, worship, and community.",
  keywords: [
    "CCN Christ's Calvary",
    "Telugu Church Bangalore",
    "Telugu Church in Bangalore",
    "CCN Christ's Calvary Telugu Church",
    "Pastor Vijay Bernard",
    "Church in Horamavu",
    "Church in KR Puram",
    "Telugu Christian Church Bangalore",
    "Sunday Service Bangalore",
    "Calvary Telugu Church",
    "Christian Church Horamavu",
    "Christian Church KR Puram",
    "Telugu worship Bangalore",
    "Biblical teaching Bangalore",
    "Church fellowship Bangalore",
    "Friday fasting prayer Bangalore",
    "Telugu prayer meeting Bangalore",
    "CCN Church Bangalore",
    "Christ Calvary Church",
    "Telugu Church near me",
  ],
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
    title: "CCN Christ's Calvary | A Telugu Church in Bangalore",
    description:
      "Experience God's love through worship, biblical teaching, and fellowship at CCN Christ's Calvary Telugu Church in Bangalore. Horamavu & KR Puram campuses.",
    images: [
      {
        url: "/images/hero-poster.png",
        width: 1200,
        height: 630,
        alt: "CCN Christ's Calvary Telugu Church - Horamavu Campus, Bangalore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CCN Christ's Calvary | Telugu Church in Bangalore",
    description:
      "Join CCN Christ's Calvary Telugu Church in Bangalore for worship, biblical teaching, and fellowship. Sunday Service at 10 AM.",
    images: ["/images/hero-poster.png"],
  },
  alternates: {
    canonical: "https://ccnchristscalvary.org",
  },
  category: "religion",
};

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
