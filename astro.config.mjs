import { defineConfig } from 'astro/config';

// 托管：GitHub Pages（仓库 wamingmo/sixtt-studio，免费账号需 public）
// 自定义域名：https://sixtt.cn/（2026-12-28 已在仓库 Settings → Pages 绑定，DNS 校验通过）
// 站点挂在自定义域名根路径，base 必须是 '/'；旧的 https://wamingmo.github.io/sixtt-studio/ 由 GitHub 跳转到新域名。
export default defineConfig({
  site: 'https://sixtt.cn',
  base: '/',
});
