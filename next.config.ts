import type { NextConfig } from "next";

const config: NextConfig = {
  // Genera un servidor mínimo para la imagen de Docker.
  output: "standalone",
  poweredByHeader: false,
  // Evita que `next dev` genere archivos AGENTS.md en el repositorio.
  agentRules: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  async redirects() {
    return [{ source: "/servicios", destination: "/#areas", permanent: false }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default config;
