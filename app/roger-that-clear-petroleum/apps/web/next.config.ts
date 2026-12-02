import type { NextConfig } from "next";

const config: NextConfig = {
  // Los paquetes del monorepo exportan TypeScript directo (sin build): Next los transpila.
  transpilePackages: ["@rt/prompts", "@rt/exporters", "@rt/gfx-engine", "@rt/gfx-kits", "@rt/ui", "@rt/schema", "@rt/core", "@rt/validators", "@rt/providers", "@rt/timeline", "@rt/sync", "@rt/fixtures"],
  reactStrictMode: true,
};

export default config;
