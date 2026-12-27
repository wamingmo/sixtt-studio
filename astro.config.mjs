import { defineConfig } from 'astro/config';

// 发布到 GitHub Pages 时：
// - 用户主页仓库（wamingmo.github.io）：base 保持 '/'
// - 项目仓库（如 show-vibe-app）：设置 base: '/<仓库名>/'
export default defineConfig({
  // site: 'https://wamingmo.github.io',
  // base: '/',
});
