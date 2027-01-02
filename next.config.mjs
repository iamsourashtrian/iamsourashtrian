/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/wikipedia/commons/**",
      },
      {
        protocol: "https",
        hostname: "sannidhi.net",
        pathname: "/wp-content/uploads/2023/04/**",
      },
      {
        protocol: "https",
        hostname: "blogger.googleusercontent.com",
        pathname: "/img/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/wikipedia/en/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/wikipedia/ta/**",
      },
      {
        protocol: "https",
        hostname: "static.toiimg.com",
        pathname: "/thumb/**",
      },
    ],
  },
  outputFileTracingIncludes: {
    "/books": ["./Books/Sourashtra Gotra Kando .pdf"],
  },
};

export default nextConfig;
