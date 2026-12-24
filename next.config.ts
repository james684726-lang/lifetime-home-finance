import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old addresses keep working. permanent: false means they are easy to change later.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: false },
      { source: "/privacy.html", destination: "/privacy", permanent: false },
      { source: "/terms.html", destination: "/terms", permanent: false },
      { source: "/nmls-disclosure.html", destination: "/nmls-disclosure", permanent: false },
      { source: "/products", destination: "/#loans", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
    ];
  },
};

export default nextConfig;
