import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.ngrok-free.app", "*.ngrok.io"],
  outputFileTracingExcludes: {
    "/*": ["./archive/**", "./**/.DS_Store", "./**/*.tsbuildinfo", "./**/*.log", "./**/*.tmp", "./dq-customer-orders.yaml", "./PORTFOLIO_REDESIGN_PLAN.md", "./AGENTS.md", "./CLAUDE.md"],
  },
  async redirects() {
    return [
      { source: "/demo3/projects", destination: "/projects", permanent: true },
      { source: "/demo", destination: "/", permanent: true },
      { source: "/demo1", destination: "/", permanent: true },
      { source: "/demo3", destination: "/", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
