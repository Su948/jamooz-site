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
    ];
  },
};

export default nextConfig;
