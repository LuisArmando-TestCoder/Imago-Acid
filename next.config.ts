import path from "node:path";
import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  reactStrictMode: true,
  images: { unoptimized: true },
  sassOptions: { loadPaths: [path.join(process.cwd(), "src/styles")] },
};

export default config;
