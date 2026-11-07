import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  images: { remotePatterns: [{protocol:"https",hostname:"mail.infrafocus.ng"},{protocol:"https",hostname:"infrafocus.ng"},{protocol:"https",hostname:"images.unsplash.com"}] },
};
export default nextConfig;
