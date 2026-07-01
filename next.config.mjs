/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // GitHub Pages serves this repo at /<repo-name>/, not the domain root.
  // Set NEXT_PUBLIC_BASE_PATH at build time in CI (see .github/workflows/deploy.yml);
  // leave unset for local dev, where the site is served from /.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: {
    unoptimized: true, // static export can't use the Next.js image optimizer
  },
};

export default nextConfig;
