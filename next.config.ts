import type { NextConfig } from "next";

const scriptSource =
  process.env.NODE_ENV === "development"
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com"
    : "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com";
const upgradeInsecureRequests = process.env.VERCEL
  ? "; upgrade-insecure-requests"
  : "";

const nextConfig: NextConfig = {
  experimental: {
    optimizeCss: true,
  },
  turbopack: {
    root: process.cwd(),
  },
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/global-finance/:path*", destination: "/research", permanent: true },
      { source: "/research/global-finance/:path*", destination: "/research", permanent: true },
      { source: "/setora/about", destination: "/research/capital-flows", permanent: true },
      { source: "/setora/research", destination: "/research/capital-flows/updates", permanent: true },
      { source: "/setora/:path*", destination: "/research/capital-flows/:path*", permanent: true },
      {
        source: "/mistake-journal",
        destination: "/portfolio/mistake-journal",
        permanent: true,
      },
      {
        source: "/portfolio-dashboard",
        destination: "/portfolio",
        permanent: true,
      },
      { source: "/portfolios", destination: "/portfolio", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: `default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; frame-src 'self' https://app.powerbi.com; object-src 'none'; img-src 'self' data: blob:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; ${scriptSource}; connect-src 'self' https://*.vercel-insights.com https://*.supabase.co${upgradeInsecureRequests}`,
          },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
