/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // 输出静态HTML（适合Vercel免费托管）
  output: 'export',
  //  trailingSlash: true,
  // 图片优化
  images: {
    unoptimized: true, // Vercel上如果不用外部图片服务可以这样
  },
}

module.exports = nextConfig
