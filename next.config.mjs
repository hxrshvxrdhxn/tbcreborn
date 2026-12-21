/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3840],
    minimumCacheTTL: 31536000,
  },
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client', 'prisma'],
    outputFileTracingIncludes: {
      '/*': ['./prisma/dev.db'],
      '/api/*': ['./prisma/dev.db']
    }
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Prevent clickjacking
          { key: "X-Frame-Options", value: "DENY" },
          // Prevent MIME-type sniffing
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Legacy XSS filter (belt-and-braces)
          { key: "X-XSS-Protection", value: "1; mode=block" },
          // Referrer policy — send origin only on same-site, nothing cross-origin
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Permissions policy — disable unused browser features
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          // DNS prefetch
          { key: "X-DNS-Prefetch-Control", value: "on" },
          // HSTS
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          // Cross-Origin-Opener-Policy
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          // Content Security Policy
          {
            key: "Content-Security-Policy",
            value: "default-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; script-src 'self' 'unsafe-inline' https://*.clarity.ms https://*.googletagmanager.com https://www.google-analytics.com https://assets.calendly.com https://snap.licdn.com https://connect.facebook.net; style-src 'self' 'unsafe-inline'; frame-src https://www.youtube-nocookie.com https://www.youtube.com https://calendly.com https://www.google.com https://www.googletagmanager.com; img-src 'self' data: https: blob:; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.clarity.ms https://c.bing.com https://px.ads.linkedin.com https://www.facebook.com;"
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Short link for the company-brain service (used in social bios and videos)
      { source: "/company-brain", destination: "/heili", permanent: false },
      // The Brain page moved to /heili when the product was named Heili (21 Dec 2026)
      { source: "/services/custom-llm", destination: "/heili", permanent: true },
      // Folded service pages redirected to Custom Software Development
      { source: "/services/web-development", destination: "/services/custom-software-development", permanent: true },
      { source: "/services/mobile-app-development", destination: "/services/custom-software-development", permanent: true },
      { source: "/services/mvp-development", destination: "/services/custom-software-development", permanent: true },
      { source: "/services/smm", destination: "/services", permanent: true },
      // Old site pages still in search indexes (found 3 Oct 2026)
      { source: "/faq", destination: "/", permanent: true },
      // Links inside older posts that point at posts which were never published (QA 26 Nov)
      { source: "/blog/the-hidden-cost-of-ai-readiness-why-your-data-strategy-comes-before-your-ai-strategy", destination: "/services/ai-readiness-assessment", permanent: true },
      { source: "/blog/agentic-ai-why-your-next-hire-might-not-be-human", destination: "/ai-use-cases", permanent: true },
      { source: "/blog/test-draft-1", destination: "/how-to", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/services-1", destination: "/services", permanent: true },
      { source: "/f/best-tech-stacks-for-non-tech-founders", destination: "/blog", permanent: true },
      { source: "/blogs-1/f/best-tech-stacks-for-non-tech-founders", destination: "/blog", permanent: true },
      {
        source: "/blogs-1/f/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      {
        source: "/f/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      {
        source: "/blogs-1",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/post/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      {
        source: "/blog-1/:slug*",
        destination: "/blog",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
