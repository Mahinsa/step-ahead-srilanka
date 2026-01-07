/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true, // Adds a / to the end of URLs, helping S3 locate index.html files
};

export default nextConfig;
