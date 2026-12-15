import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  outputFileTracingRoot: path.join(__dirname),
  poweredByHeader: false,
  compress: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async redirects() {
    return [
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/company.html",
        destination: "/company",
        permanent: true,
      },
      {
        source: "/australia.html",
        destination: "/australia",
        permanent: true,
      },
      {
        source: "/australia-partner",
        destination: "/australia",
        permanent: true,
      },
      {
        source: "/au",
        destination: "/australia",
        permanent: true,
      },
      {
        source: "/work.html",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/services.html",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/our-services",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/career.html",
        destination: "/career",
        permanent: true,
      },
      {
        source: "/careers",
        destination: "/career",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/blogs.html",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/case-study",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/contact-us",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
