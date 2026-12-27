import type { Lang } from '../data/lang';

/**
 * 给站内路径拼上 Astro 的 base。
 * 发到 GitHub Pages 项目仓库（如 /show-vibe-app/）时，改 astro.config.mjs 的 base 即可。
 */
export function href(path: string): string {
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith('mailto:') || path.startsWith('tel:') || path.startsWith('#')) {
    return path;
  }
  const base = import.meta.env.BASE_URL;
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}` || '/';
}

/** 中文在根路径，英文在 /en 下。返回不带 base 的路径。 */
export function localePath(lang: Lang, path: string): string {
  if (lang === 'zh') return path;
  if (path === '/') return '/en/';
  return `/en${path}`;
}

export function homePath(lang: Lang): string {
  return lang === 'zh' ? '/' : '/en/';
}
