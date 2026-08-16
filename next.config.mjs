/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Remote images are not used; local /public images are optimized automatically.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
