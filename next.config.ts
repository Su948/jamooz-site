import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // Retired hair-tangle article: permanent redirect to the replacement sourcing guide.
        source: "/blog/scalp-massager-hair-tangle-test",
        destination: "/blog/red-light-ems-scalp-massager-applicator-b2b-sourcing-guide",
        statusCode: 301,
      },
      {
        // Case study URL anonymised from a named country to the East Asia market.
        source: "/cases/south-korea-jmz-706h-private-label-oem",
        destination: "/cases/east-asia-jmz-706h-private-label-oem",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
