/** @type {import('next').NextConfig} */

const path = require('path');

const nextConfig = {
  // Raíz del workspace para el file tracing del build.
  // Sin esto, Next infiere la raíz subiendo hasta encontrar un lockfile y puede
  // elegir el directorio padre (si hay un package-lock.json suelto ahí),
  // incluyendo archivos ajenos en el bundle de producción.
  outputFileTracingRoot: path.join(__dirname),

  // Optimización de imágenes
  images: {
    formats: ['image/avif', 'image/webp'],
    domains: [], // Agregar dominios externos si se necesitan
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Headers de seguridad
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          }
        ]
      }
    ];
  },

  // Compilación optimizada
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // React strict mode
  reactStrictMode: true,

  // Configuración de TypeScript
  typescript: {
    ignoreBuildErrors: false,
  },

  // ESLint
  eslint: {
    ignoreDuringBuilds: false,
  },
};

module.exports = nextConfig;
