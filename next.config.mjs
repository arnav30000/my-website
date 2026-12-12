/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Trimmed from Next's defaults (8 + 8 entries) to the handful of widths
    // this site's galleries actually render at. Fewer possible widths means
    // fewer distinct on-demand transformations Vercel ever has to generate
    // and cache, which is what the Hobby plan's image-optimization quota is
    // metered on — most portfolio-scale image needs never require the
    // largest default sizes (1920px+) this app has no full-bleed images.
    deviceSizes: [420, 640, 828, 1080, 1440],
    imageSizes: [256, 384],
  },
  async headers() {
    const isPreview = process.env.VERCEL_ENV === "preview" || process.env.PORTFOLIO_PREVIEW === "1";
    return [
      ...(isPreview ? [{
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      }] : []),
      {
        // Filenames here are content-stable (only replaced by hand, not
        // rebuilt per deploy), so a long immutable cache is safe and keeps
        // returning visitors from re-downloading them at all.
        source: "/photos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/resume.pdf",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
    ];
  },
};

export default nextConfig;
