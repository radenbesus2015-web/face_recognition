/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['@tabler/icons-react', 'lucide-react'],
  },
  env: {
    VITE_WS_HTTP_BASE: process.env.VITE_WS_HTTP_BASE,
    VITE_TLS_CONNECTION: process.env.VITE_TLS_CONNECTION,
  },
};

module.exports = nextConfig;

