/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GH_PAGES === 'true';

const nextConfig = {
  output: 'export',
  ...(isGithubPages ? {
    basePath: '/FlightTracker',
    assetPrefix: '/FlightTracker',
  } : {}),
};

export default nextConfig;
