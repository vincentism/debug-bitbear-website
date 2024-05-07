/** @type {import('next').NextConfig} */
const nextConfig = {
    compress: false, // 这里关闭压缩的原因是，proxy的时候会导致openai返回到sse失效
    async rewrites() {
        return [
            {
                source: '/api/:path*',
                destination: 'http://localhost:8080/api/:path*' // Proxy to Backend
            }
        ]
    },
}

module.exports = nextConfig
