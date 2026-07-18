import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Y ISSAC Founder Portfolio",
    short_name: "Y ISSAC",
    description: "Official portfolio of Y ISSAC, Founder of FW Concepts.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f172a",
    theme_color: "#0f172a",
    icons: [
      {
        src: "/images/fw-logo.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
