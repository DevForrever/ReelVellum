import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    output: 'standalone',
    devIndicators: false,
    images: {
        remotePatterns: [new URL('https://image.tmdb.org/t/p/**')]
    },
    cacheComponents: true,
    partialPrefetching: true,
    reactCompiler: true,
    turbopack: {
        rules: {
            '*.css': {
                loaders: ['@tailwindcss/turbopack'],
                as: '*.css'
            }
        }
    }
}

export default nextConfig
