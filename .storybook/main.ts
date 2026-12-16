import type { StorybookConfig } from '@storybook/react-webpack5';
import webpack from 'webpack';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-docs",
    "@storybook/addon-webpack5-compiler-swc"
  ],
  "framework": {
    "name": "@storybook/react-webpack5",
    "options": {}
  },
  typescript: {
    check: false,
    reactDocgen: 'react-docgen-typescript',
  },
  webpackFinal: async (config) => {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'next/link': require.resolve('./mocks/next-link.tsx'),
      'next/router': require.resolve('./mocks/next-router.ts'),
      'next/navigation': require.resolve('./mocks/next-navigation.ts'),
    };

    // Add fallbacks for Node.js modules that aren't available in browser
    config.resolve.fallback = {
      ...(config.resolve.fallback || {}),
      'zlib': false,
      'fs': false,
      'path': false,
      'crypto': false,
      'stream': false,
      'http': false,
      'https': false,
      'os': false,
      'url': false,
      'assert': false,
      'util': false,
    };

    // Ensure TS/TSX are resolved
    config.resolve.extensions = Array.from(
      new Set([...(config.resolve.extensions || []), '.ts', '.tsx'])
    );

    config.plugins = config.plugins || [];
    config.plugins.push(
      new webpack.DefinePlugin({
        'process.env.NEXT_PUBLIC_HEADER_ALWAYS_VISIBLE': JSON.stringify('true'),
        'process.env.NEXT_PUBLIC_HEADER_TITLE': JSON.stringify('my website'),
        'process.env.NEXT_PUBLIC_HEADER_TITLE_HREF': JSON.stringify('/'),
        'process.env.NEXT_PUBLIC_HEADER_NAV_ITEMS': JSON.stringify(
          JSON.stringify([
            { label: 'home', href: '/' },
            { label: 'about us', href: '/about' },
          ])
        ),
        'process.env.NEXT_PUBLIC_HEADER_GA_MEASUREMENT_ID': JSON.stringify('G-STORYBOOK-TEST'),
      })
    );

    return config;
  },
};
export default config;
