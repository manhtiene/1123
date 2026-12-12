import withNextIntl from "next-intl/plugin";

const withNextIntlConfig = withNextIntl("./language/i18n/request.ts");

export default withNextIntlConfig({
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "decorandmore.vn",
      },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "public.blob.vercel-storage.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "flagcdn.com",
        pathname: "/w20/us.png",
      },
      {
        protocol: "https",
        hostname: "flagcdn.com",
        pathname: "/w20/vn.png",
      },
      {
        protocol: "https",
        hostname: "readdy.ai",
        pathname: "/api/search-image/**",
      },
      {
        protocol: "https",
        hostname: "gohub.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "gohub.vn",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "blob.v0.dev",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.example.com",
        pathname: "/**",
      },
      // Add this pattern for localhost images
      {
        protocol: "http", // Use http for localhost
        hostname: "localhost",
        port: "4000", // Specify the port if your local server runs on a non-standard port
        pathname: "/uploads/**", // Allow any path under /uploads
      },
      {
        protocol: "https",
        hostname: "api.vietqr.io",
        pathname: "/**", // Cho phép mọi ảnh từ VietQR
      },
      {
        protocol: "https",
        hostname: "api.simhubglobal.com",
        pathname: "/**",
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
});
