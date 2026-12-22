import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "nebraska-kde-cloud-attached.trycloudflare.com",
  ],
  images: {
    unoptimized: process.env.NODE_ENV === "development",

    // remotePatterns: [new URL('https://web-assets-buckets.s3.ap-south-1.amazonaws.com/**')],
    remotePatterns: [new URL('https://cdn.eveready.in/**')],
  },
  env: {
    API_ENDPOINT: process.env.API_ENDPOINT,
    MEDIA_URL: process.env.MEDIA_URL,
    ACCESS_KEY: process.env.ACCESS_KEY,
    NEXT_PUBLIC_MEDIA_URL: process.env.NEXT_PUBLIC_MEDIA_URL,
    GOOGLE_PROJECT_ID: process.env.GOOGLE_PROJECT_ID,
    GOOGLE_KEY_FILE: process.env.GOOGLE_KEY_FILE

  },
  trailingSlash: true
};

export default nextConfig;
