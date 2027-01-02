/**
 * Built-in default content.
 *
 * This is the single source of truth for the site's content when Sanity is
 * not configured or its dataset is empty. The live page always merges Sanity
 * data OVER these defaults, so the site never renders blank. The seed file
 * (sanity/seed.ndjson) is generated from these same values.
 */

import { resolveText, type TextKey } from "./text";

export interface ServiceTime {
  title: string;
  time: string;
  frequency: string;
  /** Picks the icon on the homepage. */
  kind: "service" | "prayer";
}

export interface ReviewItem {
  name: string;
  rating: number;
  date: string;
  text: string;
}

export interface Location {
  name: string;
  heading: string;
  address: string;
  /** What the embedded map searches for; falls back to the address. */
  mapSearch: string;
  mapsLink: string;
  showPhone: boolean;
}

export interface SiteData {
  text: Record<TextKey, string>;
  images: { logo: string; hero: string; verse: string; give: string };
  links: { give: string; writeReview: string; playStore: string };
  locations: Location[];
  hero: {
    eyebrow: string;
    subtitle: string;
    title: string;
    description: string;
  };
  contact: {
    phone: string;
    email: string;
    website: string;
  };
  social: {
    youtube: string;
    facebook: string;
    instagram: string;
  };
  live: {
    countdownTarget: string;
    streamUrl: string;
    thumbnailUrl: string;
  };
  radio: {
    streamUrl: string;
    thumbnailUrl: string;
  };
  serviceTimes: ServiceTime[];
  officeHours: string;
  about: {
    paragraphs: string[];
    offerings: string[];
    areasServed: string[];
    accessibility: string[];
  };
  reviewsSummary: {
    rating: string;
    count: number;
    googleUrl: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogTitle: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
    /** Used in the structured data (JSON-LD) on the homepage. */
    schemaDescription: string;
    image: { url: string; alt: string };
    googleVerification: string;
  };
}

export const DEFAULT_SITE: SiteData = {
  text: resolveText(),
  images: {
    logo: "/png-logo.png",
    hero: "/images/hero-2g-poster.webp",
    verse: "https://ccntelugu.christcalvary.com/daily%20verse/jan%202027/ccn%20daily%20bible%20verse.webp",
    give: "https://ccntelugu.christcalvary.com/daily%20verse/jan%202027/Give%20now%202027.webp",
  },
  links: {
    give: "https://rzp.io/rzp/9DLHx42x",
    writeReview: "https://search.google.com/local/writereview?placeid=ChIJdTBDhNkRrjsRrbGrYUzCcyM",
    playStore: "https://play.google.com/store/apps/details?id=com.christscalvary_mobile_app&pcampaignid=web_share",
  },
  locations: [
    {
      name: "Horamavu",
      heading: "Horamavu Campus",
      address: "CCN Christ's Calvary Telugu Church Campus, near Riyan International School Academy, Horamavu Agara, Horamavu, Bengaluru, Karnataka 560113, India",
      mapSearch: "CCN Christ's Calvary Telugu Church Campus, Horamavu Agara, Horamavu, Bengaluru, Karnataka 560113",
      mapsLink: "https://maps.google.com/?cid=2554599046961148333",
      showPhone: true,
    },
    {
      name: "KR Puram",
      heading: "KR Puram Location",
      address: "CCN Christ's Calvary Telugu Church, Krishnarajapuram (KR Puram), Bengaluru, Karnataka, India",
      mapSearch: "CCN Christ's Calvary Telugu Church, KR Puram, Bengaluru, Karnataka",
      mapsLink: "https://www.google.com/maps/search/CCN+Christ's+Calvary+KR+Puram+Bangalore",
      showPhone: false,
    },
  ],
  hero: {
    eyebrow: "Pastor Vijay Bernard",
    subtitle: "A Telugu Church in Bangalore",
    title: "CCN Christ's Calvary",
    description:
      "A Journey of Prayer. A Life Anchored in the Word. A Church That Belongs to Christ. Since 2012, CCN Christ's Calvary Telugu Church has continued its mission of spreading God's love through worship, biblical teaching, and fellowship in Bangalore.",
  },
  contact: {
    phone: "+918495895957",
    email: "ccnconnect@christcalvary.com",
    website: "https://ccnchristscalvary.org",
  },
  social: {
    youtube: "https://www.youtube.com/@ccnchristscalvaryteluguchurch",
    facebook: "https://www.facebook.com/ccnchristscalvaryteluguchurch/",
    instagram: "https://www.instagram.com/ccnchristscalvaryteluguchurch",
  },
  live: {
    countdownTarget: "",
    streamUrl:
      "https://www.ccnstreammcp.christcalvary.com:2020/VideoPlayer/ccn360?autoplay=1",
    thumbnailUrl:
      "https://ccntelugu.christcalvary.com/web/1st%20jan%202027%20%20thumbnails%20.webp",
  },
  radio: {
    streamUrl:
      "https://www.ccnstreammcp.christcalvary.com:2020/AudioPlayer/radioccn?mount=&",
    thumbnailUrl:
      "https://ccntelugu.christcalvary.com/web/radioccn%20sunday%20live.webp",
  },
  serviceTimes: [
    { title: "Women's Fellowship", time: "11:00 AM", frequency: "Monday – Friday", kind: "prayer" },
    { title: "Fasting Prayer", time: "7:00 PM", frequency: "Every Friday", kind: "prayer" },
    { title: "Sunday School", time: "9:30 AM", frequency: "Every Sunday", kind: "service" },
    { title: "Youth Service", time: "9:30 AM", frequency: "Every Sunday", kind: "service" },
    { title: "Special Monthly Fasting Prayer", time: "10:00 AM", frequency: "2nd Saturday of every month", kind: "prayer" },
    { title: "Bible Study", time: "8:00 PM", frequency: "1st Wednesday of every month", kind: "service" },
    { title: "Cottage Prayer", time: "7:00 PM", frequency: "Every Saturday", kind: "prayer" },
    { title: "Sunday Service", time: "10:00 AM", frequency: "Horamavu Campus", kind: "service" },
  ],
  officeHours:
    "Office Hours: Monday – Saturday, 10 AM – 8 PM | Sunday, 10 AM – 12 PM",
  about: {
    paragraphs: [
      "CCN Christ's Calvary is a Telugu-speaking Christian church community in Bangalore, dedicated to experiencing God's love through heartfelt worship services and Bible-centered teaching since 2012. Under the leadership of Pastor Vijay Bernard, our church provides a welcoming environment for Telugu-speaking families across Bangalore.",
      "With two campuses — Horamavu and KR Puram — we serve the Telugu Christian community across multiple areas including Ramamurthy Nagar, Bidarahalli, Kithaganur, Medahalli, Dooravaninagar, Kalkere, and many more neighborhoods.",
    ],
    offerings: [
      "Worship Services",
      "Biblical Teaching",
      "Church Fellowship",
      "Telugu Church",
      "Sunday School",
      "Fasting Prayer",
      "Youth Ministry",
      "CCN Radio",
    ],
    areasServed: [
      "Horamavu", "Ramamurthy Nagar", "KR Puram", "Bidarahalli", "Avalahalli",
      "Margondanahalli", "Kithaganur", "Medahalli", "Dooravaninagar", "Kalkere",
      "NRI Layout", "Seegehalli", "Akshaya Nagar", "TC Palya", "Aandapura",
      "K Channasandra", "Battarahalli", "Rampura", "Budigere Cross",
    ],
    accessibility: [
      "Wheelchair-accessible parking",
      "Wheelchair-accessible entrance",
      "Wheelchair-accessible restroom",
    ],
  },
  reviewsSummary: {
    rating: "5.0",
    count: 29,
    googleUrl:
      "https://search.google.com/local/reviews?placeid=ChIJdTBDhNkRrjsRrbGrYUzCcyM",
  },
  seo: {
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
    ogTitle: "CCN Christ's Calvary | A Telugu Church in Bangalore",
    ogDescription:
      "Experience God's love through worship, biblical teaching, and fellowship at CCN Christ's Calvary Telugu Church in Bangalore. Horamavu & KR Puram campuses.",
    twitterTitle: "CCN Christ's Calvary | Telugu Church in Bangalore",
    twitterDescription:
      "Join CCN Christ's Calvary Telugu Church in Bangalore for worship, biblical teaching, and fellowship. Sunday Service at 10 AM.",
    schemaDescription:
      "CCN Christ's Calvary is a Telugu-speaking Christian church in Bangalore offering worship services, biblical teaching, and church fellowship since 2012.",
    image: {
      url: "/images/hero-poster.png",
      alt: "CCN Christ's Calvary Telugu Church - Horamavu Campus, Bangalore",
    },
    googleVerification: "",
  },
};

export const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    name: "Siva K",
    rating: 5,
    date: "August 2026",
    text: "A truly Spirit-filled Telugu church. The worship is uplifting and everyone is so welcoming — it genuinely feels like family here.",
  },
  {
    name: "Harshita P",
    rating: 5,
    date: "August 2026",
    text: "Such a peaceful atmosphere. The pastor and his wife are loving and humble, and the Sunday School has really helped our children grow in faith and good values.",
  },
  {
    name: "Anji R",
    rating: 5,
    date: "July 2026",
    text: "So blessed by this church. You can feel God's presence in the heartfelt worship, and we were treated like family from the very first visit.",
  },
  {
    name: "Nasar V",
    rating: 5,
    date: "July 2026",
    text: "I have been attending for 13 years. The prayer ministry is wonderful — every prayer request is noted and lifted up in the pastors' prayer meetings.",
  },
  {
    name: "Hepsiba N",
    rating: 5,
    date: "July 2026",
    text: "A loving Telugu church centred on fellowship, prayer and spiritual growth, with a caring Sunday School for the children. Highly recommend.",
  },
];
