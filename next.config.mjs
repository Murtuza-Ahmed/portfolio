import { withSentryConfig } from "@sentry/nextjs/config";

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default withSentryConfig(nextConfig, {
  org: "murtuza-ahmed",
  project: "portfolio",
  // Only print logs for uploading source maps in CI.
  silent: !process.env.CI,
  widenClientFileUpload: true,
  disableLogger: true,
});
