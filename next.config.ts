import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
              icon: true,
              expandProps: 'end',
              // 🎯 Tells SVGR to look for an external config file instead
              svgo: true, 
            },
          },
        ],
        as: '*.js',
      },
    },
  },
};

export default nextConfig;
