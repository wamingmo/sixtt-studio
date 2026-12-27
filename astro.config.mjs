import { defineConfig } from 'astro/config';

// 托管：GitHub Pages 项目站点（仓库 wamingmo/sixtt-studio，免费账号需 public）
// 地址：https://wamingmo.github.io/sixtt-studio/
// 以后绑定自定义域名时：改 site 为域名、base 改回 '/'。
export default defineConfig({
  site: 'https://wamingmo.github.io',
  base: '/sixtt-studio/',
});
