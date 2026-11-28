/** @type {import("next").NextConfig} */
const isCloudflarePagesExport = process.env.CLOUDFLARE_PAGES_EXPORT === "1";

const nextConfig = {
  images: { unoptimized: true },
  ...(isCloudflarePagesExport ? { output: "export" } : {}),
};

export default nextConfig;
