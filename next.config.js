/** @type {import('next').NextConfig} */
const nextConfig = {
  // 移除 output: 'export'：接入 DeepSeek API 后需要使用 Next.js API Route，
  // 纯静态导出无法提供服务端运行时，也无法安全保存 API Key。
  distDir: 'dist',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
