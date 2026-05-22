import { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cavrix Core",
    short_name: "Cavrix",
    description: "Engineering Intelligent Systems For The Future",
    start_url: "/",
    display: "standalone",
    background_color: "#030712",
    theme_color: "#00D4FF",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  }
}
