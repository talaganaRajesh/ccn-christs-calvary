import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CCN Christ's Calvary Telugu Church",
    short_name: "Christ's Calvary",
    description: "Worship, biblical teaching and fellowship at CCN Christ's Calvary Telugu Church, Bangalore.",
    start_url: "/",
    display: "standalone",
    background_color: "#0F172A",
    theme_color: "#0F172A",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
