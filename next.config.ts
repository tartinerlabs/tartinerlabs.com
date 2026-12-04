import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  reactCompiler: true,
  logging: {
    fetches: {
      fullUrl: true,
    },
    browserToTerminal: "warn",
  },
  typedRoutes: true,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    mcpServer: true,
    typedEnv: true,
    turbopackRustReactCompiler: true,
    requestInsights: true,
    agentUpgrade: "latest",
  },
};

export default nextConfig;
