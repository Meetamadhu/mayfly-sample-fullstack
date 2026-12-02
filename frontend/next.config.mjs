/** Locally, /api goes to the backend on port 5000. In a Mayfly preview, Mayfly does this instead. */
const nextConfig = {
  async rewrites() {
    if (process.env.NODE_ENV === "production") return [];
    return [{ source: "/api/:path*", destination: `${process.env.API_URL || "http://localhost:5000"}/api/:path*` }];
  },
};

export default nextConfig;
