import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // fleet photos uploaded to the public `fleet` bucket
    remotePatterns: [{ protocol: "https", hostname: "ejxpvupminaznehogljs.supabase.co", pathname: "/storage/v1/object/public/fleet/**" }],
    // 75 for everything else; the fleet photos ask for 85 so paintwork and grilles stay crisp
    qualities: [75, 85],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
