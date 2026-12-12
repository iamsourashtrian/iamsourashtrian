/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/wikipedia/commons/**",
      },
    ],
  },
  outputFileTracingIncludes: {
    "/books": ["./Books/Sourashtra Gotra Kando .pdf"],
  },
};

export default nextConfig;
