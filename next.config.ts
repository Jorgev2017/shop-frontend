import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const nextConfig: NextConfig = {
  images: {
    // Las imágenes vienen de la API (Laravel). Permitimos cualquier host;
    // en producción puedes restringirlo al dominio real de tu API.
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
    // Necesario para optimizar imágenes de http://localhost:8000 en desarrollo
    ...(isDev ? { dangerouslyAllowLocalIP: true } : {}),
  },
};

export default nextConfig;
