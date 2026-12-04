import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: { unoptimized: true },
  experimental: {
    // Envoi des images de projets et du CV depuis l'admin
    serverActions: { bodySizeLimit: "40mb" },
  },
};

export default nextConfig;

// Donne accès aux liaisons Cloudflare (D1, R2, secrets) pendant `npm run dev`
initOpenNextCloudflareForDev();
