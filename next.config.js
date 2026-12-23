/** @type {import('next').NextConfig} */
const nextConfig = {
    basePath: '/nextjs',
    devIndicators: false,
    async redirects() {
        return [
            {
                source: '/',
                destination: '/tailwind3/spreadsheet/default',
                permanent: true,
            },
        ]
    },
    typescript: {
        ignoreBuildErrors: true,
    }
}

module.exports = nextConfig
