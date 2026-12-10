import type { NextConfig } from "next";
import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,

  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 160, 192, 240, 256, 384, 512],
    minimumCacheTTL: 2592000,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  experimental: {
    optimizePackageImports: [
      'lucide-react',
      '@radix-ui/react-avatar',
      '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-separator',
      '@radix-ui/react-slot',
      'motion/react',
      'next-themes',
      'react-hook-form',
      'web-vitals',
    ],
    optimizeCss: true,
  },

  // AI tools look for /llms.txt (the llmstxt.org convention); serve the
  // existing public/llm.txt there too so there's only one file to maintain.
  async rewrites() {
    return [{ source: "/llms.txt", destination: "/llm.txt" }];
  },

  async headers() {
    // No Cache-Control rule for /_next/static: Next.js already serves its
    // content-hashed production assets as immutable, and forcing it here also
    // applies in `next dev`, where chunk URLs are stable — the browser then
    // keeps running stale JS and every edit causes a hydration mismatch.
    return [
      {
        source: "/:path*.(jpg|jpeg|png|webp|avif|svg|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);

// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   // Enable experimental features for better performance
//   experimental: {
//     optimizePackageImports: [
//       'lucide-react',
//       '@radix-ui/react-avatar',
//       '@radix-ui/react-dropdown-menu',
//       '@radix-ui/react-separator',
//       '@radix-ui/react-slot',
//       'motion/react',
//       'next-themes',
//       'react-hook-form',
//       'web-vitals',
//     ],
//     optimizeCss: true,
//   },

//   // Image optimization with quality settings
//   images: {
//     formats: ['image/webp', 'image/avif'],
//     deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
//     imageSizes: [16, 32, 48, 64, 96, 128, 160, 192, 240, 256, 384],
//     minimumCacheTTL: 60,
//     dangerouslyAllowSVG: true,
//     contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
//   },

//   // Compression and optimization
//   compress: true,
//   poweredByHeader: false,

//   // Output optimization
//   output: 'standalone',


//   // Bundle analyzer (conditionally)
//   ...(process.env.ANALYZE === 'true' && {
//     bundleAnalyzer: {
//       enabled: true,
//       openAnalyzer: true,
//     },
//   }),

//   // Headers for better performance
//   async headers() {
//     return [
//       {
//         source: '/(.*)',
//         headers: [
//           {
//             key: 'X-Frame-Options',
//             value: 'DENY',
//           },
//           {
//             key: 'X-Content-Type-Options',
//             value: 'nosniff',
//           },
//           {
//             key: 'Referrer-Policy',
//             value: 'origin-when-cross-origin',
//           },
//           {
//             key: 'X-DNS-Prefetch-Control',
//             value: 'on',
//           },
//         ],
//       },
//       {
//         source: '/static/(.*)',
//         headers: [
//           {
//             key: 'Cache-Control',
//             value: 'public, max-age=31536000, immutable',
//           },
//         ],
//       },
//       {
//         source: '/momin.jpg',
//         headers: [
//           {
//             key: 'Cache-Control',
//             value: 'public, max-age=31536000, immutable',
//           },
//           {
//             key: 'Link',
//             value: '</momin.jpg>; rel=preload; as=image',
//           },
//         ],
//       },
//       {
//         source: '/:path*',
//         headers: [
//           {
//             key: 'Cache-Control',
//             value: 'public, max-age=31536000, immutable',
//           },
//         ],
//       },
//     ];
//   },

//   // Webpack optimization
//   webpack: (config, { dev, isServer }) => {
//     // Optimize bundle splitting
//     if (!dev && !isServer) {
//       config.optimization.splitChunks.chunks = 'all';
//       config.optimization.splitChunks.cacheGroups = {
//         ...config.optimization.splitChunks.cacheGroups,
//         vendor: {
//           test: /[\\/]node_modules[\\/]/,
//           name: 'vendors',
//           chunks: 'all',
//           priority: 10,
//         },
//         radix: {
//           test: /[\\/]node_modules[\\/]@radix-ui[\\/]/,
//           name: 'radix-ui',
//           chunks: 'all',
//           priority: 20,
//         },
//         motion: {
//           test: /[\\/]node_modules[\\/]motion[\\/]/,
//           name: 'motion',
//           chunks: 'all',
//           priority: 20,
//         },
//         lucide: {
//           test: /[\\/]node_modules[\\/]lucide-react[\\/]/,
//           name: 'lucide',
//           chunks: 'all',
//           priority: 20,
//         },
//         // Separate large libraries
//         react: {
//           test: /[\\/]node_modules[\\/]react[\\/]/,
//           name: 'react',
//           chunks: 'all',
//           priority: 30,
//         },
//         next: {
//           test: /[\\/]node_modules[\\/]next[\\/]/,
//           name: 'next',
//           chunks: 'all',
//           priority: 30,
//         },
//       };
//     }

//     // Add performance optimizations
//     if (!dev) {
//       config.optimization.minimize = true;
//       config.optimization.usedExports = true;
//       config.optimization.sideEffects = true;
//       config.optimization.concatenateModules = true;
//       // Enable more aggressive optimizations
//       config.optimization.innerGraph = true;
//       config.optimization.mangleExports = true;
//     }

//     // Reduce bundle size by removing unnecessary polyfills
//     if (!isServer) {
//       config.resolve.fallback = {
//         ...config.resolve.fallback,
//         fs: false,
//         path: false,
//         crypto: false,
//         buffer: false,
//         process: false,
//       };
//     }

//     return config;
//   },
// };

// export default nextConfig;
