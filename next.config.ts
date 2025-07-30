import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configuration pour l'hébergement Hostinger
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true, // Nécessaire pour l'export statique
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Configuration pour les assets statiques
  assetPrefix: process.env.NODE_ENV === "production" ? "/" : "",

  // Désactiver ESLint pour le build
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
