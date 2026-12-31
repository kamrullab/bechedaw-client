export default {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination:
          (process.env.API_URL ||
            (process.env.NODE_ENV === "development"
              ? "http://127.0.0.1:4000"
              : null) ||
            "https://bechedaw-api-kamrullab.vercel.app") + "/api/:path*",
      },
    ];
  },
};
