import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name}: WhatsApp & Instagram Automation`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f4",
    theme_color: "#ef3d23",
    icons: [{ src: "/brand/neuramsg-app-512.png", sizes: "512x512", type: "image/png" }],
  };
}
