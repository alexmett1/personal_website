import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Work lives in one place: the #work section on the homepage.
      { source: "/projects", destination: "/#work", permanent: true },
      // Old résumé file name, linked from earlier copies of the site.
      { source: "/Alex_Mett_Resume.pdf", destination: "/Alex_Mettenheimer_Resume.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
