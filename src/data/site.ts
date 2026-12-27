export const site = {
  name: 'SixTT Studio',
  year: 2026,
  /** 预览版：显示下载示例提示并给全站加 noindex。正式发布前改成 false。 */
  preview: true,
  email: 'molinwu2023@163.com',
  github: 'https://github.com/wamingmo/sixtt-studio',
  /**
   * 访问统计（推荐 Umami Cloud 免费 Hobby 版）：
   * 在 https://cloud.umami.is 创建站点后，把 Website ID 填到下面，
   * 或者用环境变量 PUBLIC_UMAMI_WEBSITE_ID 覆盖（推荐在托管平台设置）。
   * 只有生产构建、site.preview === false 且 Website ID 非空时才会加载脚本。
   */
  analytics: {
    umami: {
      websiteId: '',
      scriptUrl: 'https://cloud.umami.is/script.js',
    },
  },
};
