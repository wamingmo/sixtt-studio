简体中文 | [English](README.en.md)

# SixTT Studio 展示站

> **622 出品的小软件。** 这是 [SixTT Studio](https://sixtt.cn/) 的作品展示页：记账 App + DIY 卡片 Web。  
> 当前是**预览版**：UI 已搭好，下载链接是 `example`，尚未关闭预览；站点隐私政策 / 用户协议 / 版权声明已补为**站点版**（只覆盖网站自身，不含作品）。
>
> 项目文档（中文）：[AI 速查表](AGENTS.md) · [交接文档](doc/交接.md) · [部署步骤](doc/部署.md)

## 当前状态（2026-12-28）

- **技术**：Astro 7.5.3 纯静态站（无 UI 框架、无后端、无数据库），手写 CSS；Node 24 下已验证（Astro 7 要求 Node ≥ 22.23.4）。
- **页面**：首页、作品详情（记账 / DIY 卡片）、关于、支持、隐私政策、用户协议、版权声明、404，全部中英双语。
- **已接入**：记账 App 图标、4 张截图、功能、版本记录、数据说明。素材来源 `D:\jizhang-app`（README / DESIGN / docs/交接 / docs/发版）。
- **还没接**：真实 APK 下载地址、DIY 卡片素材、捐赠/付费入口、在线 demo、表单或邮件订阅。
- **统计**：已预留 Umami 接入（页面访问 + 下载按钮点击），当前未启用；等确定 Website ID 后再开。
- **部署**：**GitHub Pages + 自定义域名** `https://sixtt.cn/`（仓库 `wamingmo/sixtt-studio`，public；Settings → Pages 的 Source 为 GitHub Actions、Custom domain 为 `sixtt.cn`；`astro.config.mjs` 已设 `site: 'https://sixtt.cn'`、`base: '/'`；`.github/workflows/deploy.yml` 负责 Node 24 构建并部署 `dist/`）。**2026-12-28 实测线上**：`https://sixtt.cn/` HTTP 200，站内链接 / 资源为根路径；旧地址 `https://wamingmo.github.io/sixtt-studio/` 301 到 `sixtt.cn`，`www.sixtt.cn` 301 到 `sixtt.cn`；站点仍带预览提示与 `noindex`。HTTPS 证书已签发，Enforce HTTPS 尚未勾选（截至 2026-12-28）。历史：此前用 GitHub Pages 项目站点；试过 Cloudflare Workers / Access，因 Zero Trust Free 激活需付款方式放弃（Worker 仍在、workers.dev 显示 Disabled）。步骤见 [doc/部署.md](doc/部署.md)。
- **发布闸门**：`src/data/site.ts` 里的 `preview: true` 会显示预览提示，并给全站加 `noindex, nofollow`。正式发布前再改成 `false`。

## 运行

```bash
npm install
npm run dev        # 开发：http://localhost:4321/
npm run build      # 产物在 dist/
npm run check      # 类型检查（astro check）
npm run validate   # 作品内容校验（字段 / 素材 / 体积等）
npm run preview    # 预览构建产物：http://localhost:4321/
```

> 在这个工作区内安装依赖时，npm 缓存在外面可能没有写权限，可用：
> `$env:npm_config_cache='D:\ShowVibeAppPage\.npm-cache'; npm install`

> 如果本机 `127.0.0.1:4321` 打不开，用 `localhost:4321`（Astro 7 preview 可能只监听 IPv6 `::1`）。

可选：`npm run qa`（先让 `npm run preview` 跑在 4321 端口；脚本默认连 `http://localhost:4321`，可用 `SITE_URL` 覆盖）会用本机 Edge 无头浏览器输出整页截图到 `preview/`，检查所有路由（中英页面 + 404）的横向溢出、移动端菜单和截图灯箱；有失败时脚本以退出码 1 结束。需要 Edge；本机没有会失败。

## 访问统计（Umami Cloud，推荐）

目标：**只在后台看数据**；统计页面访问和下载按钮点击；下载按“点击”算。

推荐 **Umami Cloud Hobby**（免费）：每月 10 万事件、1 个站点、6 个月数据留存，支持自定义事件，不使用 Cookie；数据存放在 Umami 的美国和欧盟服务器（2026-12 官网价格页）。参考：<https://umami.is/pricing>。

代码里已经预留接入，但**现在没有启用**：

- `BaseLayout.astro` 只有在生产构建、`site.preview === false` 且配置了 Website ID 时，才会插入 Umami 脚本；
- 详情页两个下载按钮带 `data-umami-event="download-<slug>"`，以及 app、version 事件属性；
- 目前 `site.preview` 仍是 `true`、Website ID 为空，所以不会发送任何数据。

启用步骤：

1. 在 <https://cloud.umami.is> 注册（免费），新建一个 Website（域名之后可以改）；
2. 把 Website ID 填到 `src/data/site.ts` 的 `analytics.umami.websiteId`，或在托管平台设置环境变量 `PUBLIC_UMAMI_WEBSITE_ID`（本地可写进 `.env`，模板见 `.env.example`）；
3. 正式上线时把 `site.preview` 改成 `false` 并重新构建；
4. 打开 Umami 后台：Pages 看页面访问，Events 里看 `download-jizhang`（下载按钮点击次数）。

注意：

- 这是**按钮点击次数**，不是下载完成次数或安装量；不要把它当作精确下载量对外展示。
- Hobby 版不含 API access；当前只在后台看没问题，想在页面公开展示数字需要其他方案（Pro 或自建/平台 API）。
- 启用后，网站隐私政策里“访问统计”一节（目前写的是未启用）要改成实际说明（记录内容、数据去向、联系方式）。
- 国内访问 Umami 的脚本和后台是否稳定需要实测；脚本用了 `defer`，不会阻塞页面，但加载不到就收不到数据。

## 托管（已定：GitHub Pages + 自定义域名 sixtt.cn）

当前托管在 **GitHub Pages**，绑定自定义域名 `https://sixtt.cn/`（仓库 `wamingmo/sixtt-studio`，public）。`.github/workflows/deploy.yml` 用 Node 24 构建并部署 `dist/`；`astro.config.mjs` 已设 `site: 'https://sixtt.cn'`、`base: '/'`。原来的 `https://wamingmo.github.io/sixtt-studio/` 会 301 跳转到 `sixtt.cn`（GitHub Pages 的自动行为，不能单独关掉）；博客仍在 `wamingmo.github.io` 根路径（另一个仓库），互不影响。域名 `sixtt.cn` 在阿里云注册（2026-12-27，到期 2027-12-27，实名认证成功）；DNS 为 `@` 的 4 条 A 记录指向 GitHub Pages IP、`www` 的 CNAME 指向 `wamingmo.github.io`。完整步骤与域名配置见 [doc/部署.md](doc/部署.md)。此前用过 GitHub Pages 项目站点；Cloudflare Workers / Access 因 Zero Trust Free 激活需付款方式已放弃（Worker 仍保留、workers.dev 显示 Disabled）。

## 项目结构

```
src/
  data/
    apps.ts        # 作品数据（中英字段、图标、截图、功能、更新记录、下载链接…）
    copy.ts        # 全部界面文案（zh / en）
    site.ts        # 品牌、邮箱、GitHub、preview 开关
    lang.ts
  lib/url.ts       # href() 会拼上 Astro base，方便部署到子路径
  layouts/BaseLayout.astro
  components/      # SiteHeader / SiteFooter / AppGallery
  views/           # Home / AppDetail / About / Support / Legal
  pages/           # 中英路由；/apps/<slug>/ 和 /en/apps/<slug>/
  styles/global.css # 设计变量 + 全部样式
public/
  apps/jizhang/    # 图标 + screenshots/{home,record,stats,theme}.png
  apps/diy-card/   # 占位 icon / cover（SVG）
  favicon.svg
  .nojekyll        # GitHub Pages 不跑 Jekyll
scripts/qa-shots.mjs
README.md / README.en.md  # 中文 / 英文说明
doc/
  交接.md          # 当前状态、下一步、本轮改动、最近验证（新会话先读）
  部署.md          # GitHub Pages 部署步骤 + Cloudflare Workers 历史
  添加作品指南.md   # 加作品的字段、素材、约束与 PR 流程
.github/workflows/deploy.yml  # GitHub Pages 构建部署
.dsh/skills/session-handoff/SKILL.md  # 项目专属收尾流程
```

## 怎么加一个新作品

完整字段说明、素材要求、隐藏规则和约束见 [doc/添加作品指南.md](doc/添加作品指南.md)。用 AI 加作品的，先把 [AGENTS.md](AGENTS.md) 和该指南一起交给 AI，并要求它先读完这两份文件。最短流程：

1. 在 `src/data/apps.ts` 的 `apps` 数组里加一条（照现有条目填：`name`、`tagline`、`description`、`tags`、`icon`、`screenshots`、`features`、`changelog`、`downloadUrl` 等，中英都要）。
2. 素材放到 `public/apps/<slug>/`，路径用 `/apps/<slug>/...`。
3. 文案里中英文保持同一结构；页面会自动生成 `/apps/<slug>/` 和 `/en/apps/<slug>/`。
4. `npm run build`、`npm run check`、`npm run validate` 都过一遍；再 `npm run qa` 看截图。

外部投稿走 fork + PR 时，会自动跑 `.github/workflows/pr-check.yml`（build / check / validate，**建议性检查，不阻断合并**）；维护者确认没问题可直接合并，也可给 PR 加 `checks-override` 标签跳过检查。

查 `copy.ts` 时注意：中文在 `zh`、英文在 `en`，两边的 key 必须一样。

## 发布前必做（**非常重要**）

用户明确要求：**等他要正式发布（关预览 / 上线）的时候，先提醒他这些事**（2026-12-26 约定）。在做下面任何一步之前先和他确认，不要自行发布：

- [ ] **站点隐私政策 / 用户协议已补（2026-12-27），但只覆盖网站自身**（`src/data/copy.ts` 的 `privacy` / `terms`，`Legal.astro` 分节渲染）；访问统计写的是未启用、无 Cookie、GitHub Pages 托管日志、邮件联系、外部链接。**作品（记账 App 等）的隐私政策 / 用户协议仍由作品自己提供**：记账 App **必须登录**；账本、评论、图片存在 **uniCloud** 云端用于同步与双人共享；头像 / 待办配图 / 评论配图会上传；App 还需要**账号注销与数据删除方式**。本站不代管作品协议，App 详情页已不再链接本站隐私页。
- [ ] **App 端目前缺账号注销 / 数据删除入口**（见 `D:\jizhang-app\docs\变现讨论与计划.md` 2026-12-17 的“商业化相关缺口”）。公开下载前补上，或至少把删除方式写清楚。
- [ ] **下载链接现在是示例**：`src/data/apps.ts` 里是 `https://example.com/downloads/jizhang-1.4.8.apk`。要换成真实地址。
- [ ] **jizhang 仓库目前是私有的**（`docs/发版.md` 末尾写着）。所以直接挂 GitHub Releases 的话，未授权用户下载不了；要么公开仓库，要么用别的公开托管。**不要把 `.signing/`、keystore、密码或带签名的产物传进仓库。**
- [ ] 核对版本与截图：当前写的是 **1.4.8 / versionCode 148 / 15,344,294 字节**（2026-12-26 打的包，文档记载待上传；线上文档记载 1.4.2）。官网截图用的 4 张是 12-12 的，发版前最好重新拍一遍。
- [ ] 把 `src/data/site.ts` 的 `preview` 改成 `false`（去掉预览提示与 `noindex`）。
- [ ] 统计：如果要启用 Umami，先更新网站隐私政策里“访问统计”一节（当前写“本站目前没有启用访问统计”），再填好 Website ID（或 `PUBLIC_UMAMI_WEBSITE_ID`）；不启用就把 Website ID 留空。**不要把 `download-*` 的点击次数说成下载完成量。**
- [ ] 检查 `astro.config.mjs`：当前已绑定自定义域名（`site: 'https://sixtt.cn'`、`base: '/'`）；以后换域名 / 托管时同步改 `site`、`base` 并保留 `.nojekyll`。
- [ ] 英文文案目前是照着中文写的初稿，发布前自己过一遍。
- [ ] 捐赠 / 付费入口如果要上，别再把“还在准备中”的文案留着；不要在没有真实渠道时放收款码。
- [ ] 与室友确认 DIY 卡片 Web 的署名与素材（现在用“622 出品”署名，介绍、图标、截图是占位）。
- [ ] 实测中国大陆访问；站点已上线（`https://sixtt.cn/`，2026-12-28 实测 HTTP 200，仍带预览提示与 `noindex`）；自定义域名已绑定。

## 内容口径

- 品牌名 **SixTT Studio**（用户 2026-12-26 定）；中文写作「SixTT Studio」，来源一句话是“6 和 22 → SixTT”，门牌来自 622 工作室。
- 记账 App 是单人维护、两个人共用的账本；**不是**公开上架的商用产品（至少目前不是）。站内“免费下载”是当前定位，后续付费方案仍在讨论稿里，没有承诺。
- 功能、版本记录都按 `D:\jizhang-app` 里的文档写；不要自己编功能、用户数、安装量、上架状态。
- DIY 卡片是室友的作品；目前只有“一个 DIY 卡片的网页”这一条事实，其余不要编。
- 记账截图/图标来自 App 仓库；App 代码是 MIT 许可证。

## 待办

- 等室友给 DIY 卡片的名字、介绍、截图、线上链接和授权。
- 给记账 App 准备一段真实的“为什么做”，替掉目前只引用设计文档的写法（可选）。
- 替换下载链接；决定 APK 托管方式。
- App 端补隐私政策 / 用户协议、账号注销（属于 App 仓库；本站只展示，不代管作品协议）。
- 在 GitHub Pages 设置里勾上 Enforce HTTPS（HTTPS 证书已签发；截至 2026-12-28 HTTP 仍可直接访问）。
- 确认统计服务选型（推荐 Umami Cloud）后再注册、填 Website ID，上线后实测一次页面访问和下载点击。
- 续费域名 `sixtt.cn`（2027-12-27 到期）。
- 以后再把捐赠/付费入口接起来。
- 按需加 `og:image`、hreflang、feed 等。
