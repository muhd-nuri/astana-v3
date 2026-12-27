const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://astanabiz.com"

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Keeps every file of a test site out of search engines, pictures included.
  async headers() {
    if (siteUrl === "https://astanabiz.com") return []
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ]
  },
}

export default nextConfig
