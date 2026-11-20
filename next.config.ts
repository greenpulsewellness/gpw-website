import type { NextConfig } from "next";

// Keep in sync with sanity/env.ts so Sanity images are always allowed for the active project
const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "fn9p8ovy";

const isProd = process.env.NODE_ENV === "production";

/**
 * Content-Security-Policy for the public site (not applied to /studio, which needs a much
 * wider policy). Next.js injects inline bootstrap scripts, so script-src keeps
 * 'unsafe-inline' (the "without nonces" setup from the Next.js CSP guide); everything else
 * is locked to this origin plus Sanity's image CDN and the Google Analytics endpoints
 * (loaded only after cookie consent).
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.sanity.io https://*.greenpulsewellness.com https://*.google-analytics.com https://*.googletagmanager.com",
  "media-src 'self' blob: data:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const baseSecurityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "X-Frame-Options", value: "DENY" },
];

/**
 * Products archived in the November 2026 catalogue refresh → nearest live replacement.
 * Permanent (301) so search engines move the old page's ranking to the replacement.
 * If a product is brought back (removed from hiddenProductIds in data/home.ts), delete its line here.
 */
const archivedProductRedirects: [string, string][] = [
  ["cold-plunge-foldable-aircore", "/products/arctic-oval-cold-plunge"],
  ["cryo-mini-cryome", "/products/arctic-pod-mini-cryotherapy-chamber"],
  ["cryo-chill-cryome-icechill", "/products/arctic-cube-cryotherapy-chamber"],
  ["cryo-one-cryome", "/products/arctic-cube-cryotherapy-chamber"],
  ["cryo-ultra-cryome-pro", "/products/arctic-cube-cryotherapy-chamber"],
  ["led-therapy-full-stand", "/products/led-therapy-full-stand-2"],
  ["led-therapy-full-body-stand-chamber", "/products/led-therapy-full-body-clam-2-m6l"],
  ["oxy-1-hyperbaric-oxygen-chamber-single", "/products/hbot-single-cube-chamber"],
  ["oxy-2-hyperbaric-oxygen-chamber-double", "/products/hbot-double-cube-chamber"],
  ["hbot-single-mini-komjet", "/products/hbot-single-cube-chamber"],
  ["lounge-sl-massage-chair", "/products/serene-lounge-lite-massage-chair"],
  ["lounge-360-massage-chair", "/products/serene-360-swivel-massage-chair"],
  ["comfort-sl-massage-chair", "/products/serene-classic-massage-chair"],
  ["compression-system-konbest-9690k", "/products/pulsewave-pro-8-air-compression-recovery-system-8-chamber"],
  ["pulsewave-glow-wireless-compression-boots-with-infrared-light", "/products/compression-boots-dj-sets"],
  ["pulsewave-ease-air-compression-leg-massager", "/products/compression-boots-dj-sets"],
  ["pulsewave-charge-rechargeable-air-compression-boots", "/products/compression-boots-dj-sets"],
  ["pulsewave-recover-air-compression-recovery-system", "/products/pulsewave-restore-air-compression-recovery-system"],
  ["pulsewave-4-direct-air-compression-boots", "/products/pulsewave-4-air-compression-boots-wireless-app-control"],
  ["pulsewave-5-portable-air-compression-boots", "/products/pulsewave-4-plus-air-compression-boots"],
  ["frostfire-joint-wrap", "/products/cold-therapy-unit-806pro"],
  ["led-stand-gy-t320", "/products/luma-go-1500-portable-red-light-stand"],
  ["led-lamp-focus", "/products/luma-go-portable-red-light-stand"],
  ["led-bracket-panel-mid", "/products/luma-go-1000-portable-red-light-stand"],
  ["glide-flex-foldable-electric-wheelchair", "/solutions/agewell"],
  ["glide-trek-1-electric-wheelchair", "/solutions/agewell"],
  ["glide-trek-2-electric-wheelchair", "/solutions/agewell"],
  ["glide-core-wheelchair", "/solutions/agewell"],
  ["glide-junior-pediatric-electric-wheelchair", "/solutions/agewell"],
  ["rise-1-standing-wheelchair", "/solutions/agewell"],
  ["rise-2-standing-wheelchair", "/solutions/agewell"],
  ["rise-3-standing-wheelchair", "/solutions/agewell"],
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: [
    "*.trycloudflare.com",
    "*.ngrok-free.app",
    "localhost",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
    // Each width below is a separate (billed) transformation per image, so keep the list short.
    // 2048 is also the max width scripts/optimize-public-images.mjs keeps for photos in /public.
    deviceSizes: [640, 828, 1080, 1440, 2048],
    imageSizes: [64, 128, 256, 384],
    // Product photos change rarely; Sanity URLs are content-hashed. Cache optimized variants for
    // 31 days. When replacing a photo in /public, give it a new file name so the old copy isn't served.
    minimumCacheTTL: 60 * 60 * 24 * 31,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.greenpulsewellness.com",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: `/images/${sanityProjectId}/**`,
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/blog/importing-wellness-equipment-installation-and-warranty",
        destination: "/blog/buying-wellness-equipment-installation-and-support",
        permanent: true,
      },
      ...archivedProductRedirects.map(([id, destination]) => ({
        source: `/products/${id}`,
        destination,
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [
      {
        // Everything except the Sanity Studio gets the strict policy.
        source: "/((?!studio).*)",
        headers: [
          ...baseSecurityHeaders,
          ...(isProd
            ? [
                { key: "Strict-Transport-Security", value: "max-age=63072000" },
                { key: "Content-Security-Policy", value: csp },
              ]
            : []),
        ],
      },
      {
        // The Studio is a large app that loads its own workers and assets; keep the basics only.
        source: "/studio/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
