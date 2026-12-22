const nextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  output: process.env.PORTFOLIO_STATIC_EXPORT === "true" ? "export" : undefined,
};

export default nextConfig;
