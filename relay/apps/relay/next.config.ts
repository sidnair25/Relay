import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The shared design package is plain TypeScript, so Next compiles it for us.
  transpilePackages: ["@relay/ui"],
};

export default nextConfig;
