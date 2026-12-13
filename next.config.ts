import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
  // For deploy with Docker
  output: 'standalone',

  // increase build speed
  typescript: {
    ignoreBuildErrors: true,
  },

  agentRules: false,
  cacheComponents: true,
  partialPrefetching: true,

  // svgr
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
    ignoreIssue: [
      {
        // Bundler does not know about ::view-transition-group-children()
        path: /globals\.css$/,
        description: /view-transition-group-children/,
      },
    ],
  },

  poweredByHeader: false,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  compress: false,
  logging: {
    fetches: {
      fullUrl: true,
    },
  },

  experimental: {
    agentUpgrade: false,
  },
}

const withNextIntl = createNextIntlPlugin('./src/shared/i18n/request.ts')
export default withNextIntl(nextConfig)
