import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./src/lib/cloudinaryLoader.ts",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async redirects() {
    return [
      {
        source: "/tours/VISIT%20LAMU",
        destination: "/tours/visit-lamu",
        permanent: true,
      },
      {
        source: "/tours/VISIT LAMU",
        destination: "/tours/visit-lamu",
        permanent: true,
      },
      {
        source: "/blog/Altitude%20Training%20Kenya",
        destination: "/blog/altitude-training-kenya",
        permanent: true,
      },
      {
        source: "/blog/Altitude Training Kenya",
        destination: "/blog/altitude-training-kenya",
        permanent: true,
      },
      {
        source: "/destinations/ambosseli-national-park",
        destination: "/destinations/amboseli-national-park",
        permanent: true,
      },
      {
        source: "/services/airticketing",
        destination: "/services/flights",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/company#about",
        permanent: true,
      },
      {
        source: "/calling",
        destination: "/company#calling",
        permanent: true,
      },
      {
        source: "/impact",
        destination: "/company#impact",
        permanent: true,
      },
      {
        source: "/faqs",
        destination: "/company#faqs",
        permanent: true,
      },
      {
        source: "/testimonials",
        destination: "/company#testimonials",
        permanent: true,
      },
    ];
  },
  async headers() {
    const cspReportOnly = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://connect.facebook.net https://elfsightcdn.com https://static.elfsight.com https://www.youtube.com https://www.youtube-nocookie.com https://maps.googleapis.com https://maps.gstatic.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: blob: https://res.cloudinary.com https://images.unsplash.com https://cdn.sanity.io https://i.ytimg.com https://www.facebook.com https://maps.gstatic.com https://maps.googleapis.com https://*.elfsight.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://www.google.com https://maps.google.com",
      "connect-src 'self' https://*.sanity.io https://*.supabase.co https://api.emailjs.com https://res.cloudinary.com https://connect.facebook.net https://www.facebook.com https://*.elfsight.com https://elfsightcdn.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; ");

    return [
      {
        source: "/((?!admin|api/admin).*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "Content-Security-Policy-Report-Only", value: cspReportOnly },
        ],
      },
    ];
  },
};

export default nextConfig;
