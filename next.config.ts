import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Strip console.* calls in production builds
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // SAMEORIGIN protects against external clickjacking while keeping
          // the same-origin /resume.pdf iframe preview working in ResumeModal.
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          // No includeSubDomains/preload on *.vercel.app since we don't control every subdomain.
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          // Start CSP in Report-Only mode so fonts, GSAP, canvas, and modals aren't broken.
          // Check DevTools -> Console, tune allowlists, then rename to 'Content-Security-Policy'.
          {
            key: "Content-Security-Policy-Report-Only",
            value:
              "default-src 'self'; frame-ancestors 'self'; frame-src 'self'; object-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data: https:; connect-src 'self' https:;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
