/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for Vercel / Netlify / GitHub Pages
  // Remove the line below if using Next.js API routes or SSR features
  // output: 'export',

  images: {
    // Add external image domains if you add product images later
    domains: [],
    unoptimized: false,
  },

  // Strict mode for catching bugs during development
  reactStrictMode: true,
};

module.exports = nextConfig;
