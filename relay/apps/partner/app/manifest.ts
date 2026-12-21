import type { MetadataRoute } from "next";

// Lets people add the app to their phone's home screen like a normal app.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Relay Partner",
    short_name: "Relay Partner",
    description: "Drivers need help. You fix it.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#1B2632",
    theme_color: "#1B2632",
    icons: [
      { src: "/app-icon/192", sizes: "192x192", type: "image/png" },
      { src: "/app-icon/512", sizes: "512x512", type: "image/png" },
    ],
  };
}
