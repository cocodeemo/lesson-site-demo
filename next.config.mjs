/** @type {import('next').NextConfig} */
const nextConfig = {
  // 纯静态导出：next build 后产物在 out/，可直接放 Nginx / Cloudflare Pages
  output: 'export',
  // 导出为 目录/index.html 形式，Nginx 等任意静态服务器都能直接访问
  trailingSlash: true,
};

export default nextConfig;
