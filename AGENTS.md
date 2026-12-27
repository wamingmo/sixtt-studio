# SixTT Studio 展示站 · 项目上下文

> 给 AI Agent 的速查表：先读本文件，再读 [doc/交接.md](doc/交接.md)；按文件地图看具体文件，不要通读全仓。
> 最后更新：2026-12-27（预览版；GitHub 仓库；GitHub Pages 项目站点已上线 https://wamingmo.github.io/sixtt-studio/（当日实测 HTTP 200，带预览提示 / noindex）；站点隐私政策 / 用户协议已补为站点版（不含作品）；统计已预留 Umami，未启用）

## 0. 事实纪律（硬性）

- 涉及**线上 / 部署 / 版本 / 环境状态**时，文档只是历史记录，可能过期；引用要写明「已核实 / 文档记载 / 推测 / 待确认」。
- 没证据就说不确定；不要把猜测包装成结论。
- 不写密钥、token、授权码；不碰 `D:\jizhang-app` 的 `.signing/`、keystore、密码。
- 部署、删除、改品牌 / 署名等对外或不可逆操作前先提醒并确认（见第 5 节）；只读排查不受限。

## 1. 一句话

SixTT Studio 是 622 工作室的小作品展示站（Astro 7 纯静态、中英双语）：目前展示「记账」Android App 和室友的「DIY 卡片」Web。现在是**预览版**：`preview: true`、下载链接是 example；站点隐私政策 / 用户协议已补为**站点版**（只覆盖网站自身，2026-12-27；作品自己的协议 / 隐私由作品负责）。已推到 GitHub 仓库 `wamingmo/sixtt-studio`，GitHub Pages 项目站点 `https://wamingmo.github.io/sixtt-studio/` 已上线（2026-12-27 实测 HTTP 200；仓库已核实为 public）。

## 2. 常用命令

本地用 Node 24 验证；Astro 7 要求 Node ≥ 22.23.4。

```bash
npm install
npm run dev        # 开发，http://localhost:4321/sixtt-studio/
npm run build      # 产物 dist/（已验证通过，15 页）
npm run preview    # 预览 dist/，http://localhost:4321/sixtt-studio/
npm run qa         # 整页截图 + 溢出 / 菜单 / 灯箱检查；需 preview 在 4321（SITE_URL 带 base）+ 本机 Edge
```

DSH 沙箱备注：npm 缓存要放本地 `D:\ShowVibeAppPage\.npm-cache`；启动 Edge 需要 full access。

## 3. 文件地图

| 路径 | 职责 |
| --- | --- |
| `src/data/apps.ts` | 作品数据（中英、状态、图标、截图、功能、更新记录、下载链接） |
| `src/data/copy.ts` | 全部界面文案（`zh` / `en` 必须同构） |
| `src/data/site.ts` | 品牌、邮箱、GitHub、`preview`（`:5`）、`analytics.umami`（`:14`） |
| `src/layouts/BaseLayout.astro` | head / meta / 预览 noindex（`:32`）/ 统计脚本注入（`:18`、`:41`） |
| `src/views/` | Home、AppDetail、About、Support、Legal 页面视图 |
| `src/components/` | SiteHeader、SiteFooter、AppGallery（截图灯箱） |
| `src/pages/` | 路由；`/` 中文、`/en/` 英文，`/apps/[slug]/` 由 apps 生成 |
| `src/lib/url.ts` | `href()` 拼 base；`localePath()` 生成中英路径 |
| `src/styles/global.css` | 设计变量 + 全部样式（暖白 / 珊瑚橙） |
| `public/apps/` | 作品图标、截图、DIY 占位 SVG |
| `scripts/qa-shots.mjs` | Edge CDP 整页截图 + QA |
| `doc/交接.md` | 当前状态 / 下一步 / 最近改动（**新会话先读**） |
| `doc/部署.md` | GitHub Pages 部署步骤 + Cloudflare Workers 历史 |
| `doc/添加作品指南.md` | 给协作/自己加作品的字段、素材、约束与 PR 流程（2026-12-27 加） |
| `README.md` | 面向人的概览、访问统计说明、发布前检查清单 |

不要手改 `dist/`、`preview/`、`node_modules/`。

## 4. 关键语义 / 硬约定

- **发布闸门**：`site.preview`（`src/data/site.ts:5`）为 `true` 时，全站 `noindex`（`BaseLayout.astro:32`）、显示预览提示、不加载统计。改成 `false` 前必须先提醒用户（见第 5 节）。
- **统计**：`import.meta.env.PROD && !site.preview && WebsiteId 非空` 时才注入 Umami（`BaseLayout.astro:21`）。Website ID 填 `site.ts` 或环境变量 `PUBLIC_UMAMI_WEBSITE_ID`；脚本地址默认 `https://cloud.umami.is/script.js`（`.env.example`）。目前未启用。
- **下载计数**：详情页两个下载按钮带 `data-umami-event="download-<slug>"`（`AppDetail.astro:90`、`:229`）。口径是**按钮点击**，不是下载完成量或安装量，不能对外说成真实下载数。
- **路由**：中文在根路径、英文在 `/en/`；站内链接必须用 `href()`（`src/lib/url.ts`），语言切换由页面传 `altPath`。部署到子路径时只改 `astro.config.mjs` 的 `base`。
- **记账 App 事实**：来源 `D:\jizhang-app`（README / DESIGN / docs/交接 / docs/发版 / docs/变现讨论与计划）；强制登录 + uniCloud 云同步 + 双人共享；不是公开上架产品；官网用的图标 / 截图来自 App 仓库（见 README）。不编功能、版本、上架状态。
- **DIY 卡片**：室友的 Web 作品；目前只有“一个 DIY 卡片的网页”这一条事实，署名选“622 出品”，其余素材待补，不要编。
- **品牌 / 署名**：`SixTT Studio`（用户 2026-12-26 定）；“622 出品”用于作品署名。2026-12-27 用户要求文案里不要“宿舍”（显得像学生）：站内“宿舍 / Room 622”统一改成“工作室 / Studio 622”；“622 出品”保留，名字来自门牌号（6 和 22 → SixTT）的说法暂留。
- **站点法律页范围**：`/privacy/`、`/terms/` 只写 SixTT Studio **网站自身**的隐私政策 / 用户协议（2026-12-27 补齐；`copy.ts` 的 `privacy` / `terms`，`Legal.astro` 分节渲染）；不写任何 App / 作品的数据处理、账号注销等内容，也不代管作品协议。作品详情页的「数据与隐私」只做展示说明，已不再链到本站隐私页；作品自己的隐私 / 协议由作品负责。以后启用 Umami 必须先更新网站隐私页的统计说明。
- **GitHub 链接**：`src/data/site.ts` 的 `github` 指向项目仓库 `https://github.com/wamingmo/sixtt-studio`（导航 / 页脚 / 关于页共用，2026-12-27 从个人主页改来）。
- **仓库内容边界**：本仓库只是展示页（Astro 代码 + 作品展示数据/图标/截图/封面），**不含任何作品源码，也不含 APK 本体**。App 用 `downloadUrl` 外链下载地址，Web 用 `downloadUrl` + `downloadLabel`（如“打开网页”）外链跳转；不做 iframe 嵌入。作品源码留在各自仓库/托管。平台类型按真实写（Android / Web / Windows / Linux，`platform` 自由文本）；当前数据模型一个作品只有一个 `platform` 和一个 `downloadUrl`（多平台需拆条目或改代码）；Web 作品没有已部署的公开地址就只能用 `status: 'upcoming'` 占位。

## 5. 用户的硬性要求（2026-12-26 起）

- **不要自行部署、不要改 `preview: false`、不要把下载链接换成真地址**，除非用户明确要求发布。
- 2026-12-27：用户要求先不让别人看到效果 → GitHub 仓库用 private、部署后加 Cloudflare Access；完成 Access 保护前不要把 `*.workers.dev` 链接外发（Worker 级 Access 一并覆盖 workers.dev 与预览；该方案已放弃，见部署文档 §3 历史）。
- 2026-12-27 14:06：用户无可用付款方式（无 Apple Pay / PayPal / 银行卡）→ Cloudflare Zero Trust Free 无法激活 → Worker 级 Access 暂停；用户决定改回 **GitHub Pages**。14:12 已配成项目站点 `https://wamingmo.github.io/sixtt-studio/`（`astro.config.mjs` 的 site/base + `.github/workflows/deploy.yml`）；14:18 用户截图显示 **Pages → Source 已选 GitHub Actions**（用户没有点 Jekyll / Static HTML 的 Configure）。**2026-12-27 实测站点已上线**：`https://wamingmo.github.io/sixtt-studio/` 返回 HTTP 200，仍带预览提示与 noindex；GitHub 仓库已核实为 public（2026-12-27 Actions API `private:false`）。博客在 `wamingmo.github.io` 根路径，本站是项目站点，两个仓库互不干扰。Cloudflare Worker 保留、workers.dev 仍 disabled。
- 用户要正式发布 / 上线 / 关预览时，**先提醒并确认**：
  - 站点隐私政策 / 用户协议已于 2026-12-27 补齐（`src/data/copy.ts` 的 `privacy` / `terms`，`Legal.astro` 分节渲染）：**只覆盖网站自身**（访问统计未启用、无 Cookie、GitHub Pages 托管日志、邮件联系、外部链接）；不含任何 App / 作品的数据处理说明。作品（记账 App 等）的隐私政策 / 用户协议由作品自己提供，本站不代管；App 详情页不再链接本站隐私页；
  - App 端仍缺隐私政策 / 用户协议文本与账号注销 / 数据删除入口（`D:\jizhang-app\docs\变现讨论与计划.md` 2026-12-17 记录 + 本次源码 grep）；这属于 App 仓库，不在本站范围；
  - 下载链接是示例 `https://example.com/downloads/jizhang-1.4.8.apk`；**jizhang 仓库是私有的**，GitHub Releases 需登录，公开下载不可用；不要上传 `.signing/` / keystore / 密码；
  - 核对版本（1.4.8 / 148 / 15,344,294 字节，文档记载待上传；线上文档记载 1.4.2）和截图（当前 4 张来自 12-12）；
  - 检查 `astro.config.mjs` 的 `site` / `base`：当前为 GitHub Pages 项目站点（`site: 'https://wamingmo.github.io'`、`base: '/sixtt-studio/'`）；绑定自定义域名时 `site` 改域名、`base` 改回 `'/'`；
  - 英文文案是初稿，发布前用户自己过一遍；
  - 若启用 Umami：先更新网站隐私页的“访问统计”一节，再填好 Website ID（当前写的是“本站目前没有启用访问统计”）。
- 完整发布前清单在 [README.md](README.md) 的“发布前必做”。

## 6. 常见改动入口

| 想改什么 | 动哪里 |
| --- | --- |
| 加 / 改作品 | 先读 `doc/添加作品指南.md` → `src/data/apps.ts` 加条目 → 素材放 `public/apps/<slug>/` → `npm run build` → `npm run preview` 手看新页面 → `npm run qa`（脚本只覆盖写死的几个页面） |
| 改界面文案（中英） | `src/data/copy.ts`（`zh` / `en` 同步） |
| 改视觉 / 主题色 | `src/styles/global.css`（变量在 `:root`） |
| 改首页 / 详情 / 关于 / 支持 | `src/views/*.astro`，路由在 `src/pages/` |
| 改统计 | `src/data/site.ts` 的 `analytics.umami` 或环境变量；启用前见第 5 节 |
| 发布 / 部署 | 先读 [doc/部署.md](doc/部署.md) 并确认；不要在未确认时执行 |
| 本地验收 / 截图 | `npm run preview` → `npm run qa` |

## 7. 已知坑（会复发的）

- `.phone` 的 `position: relative` 写在 hero 之后，会盖掉 hero 手机的 `position: absolute`；需要绝对定位时用 `.phone.xxx` 提高优先级（已踩过）。
- 用 `msedge --headless --screenshot --window-size=390,...` 截手机尺寸会错位（窗口最小宽度）；用 `scripts/qa-shots.mjs` 的 CDP `Emulation.setDeviceMetricsOverride`。横向溢出以 `innerWidth === scrollWidth` 判断，不能只看截图。
- `npm run qa` 需要 preview 在 4321 且本机有 Edge；现在站点 `base` 是 `/sixtt-studio/`，跑 QA 要设 `SITE_URL=http://localhost:4321/sixtt-studio`（脚本按 `SITE_URL + 站内路径` 访问；默认的 4321 根地址会 404）。**Astro 7 preview 可能只监听 IPv6 `::1`**：2026-12-27 实测 `127.0.0.1:4321` 被拒、`localhost` / `[::1]` 可达，QA 用 `localhost`。在 DSH 沙箱里启动 Edge 需要 full access（workspace-write 下报 `No Edge page target`）。
- GitHub Pages 免费账号只能从 **public** 仓库发布（私有仓库 Pages 要 GitHub Pro）；仓库 `wamingmo/sixtt-studio` 曾为 private，**2026-12-27 已核实为 public**（Actions API `private:false`；公开源码含 `doc/`、`AGENTS.md`）。用户站点 `wamingmo.github.io`（博客）与项目站点 `wamingmo.github.io/sixtt-studio/` 是两个仓库、两套 Pages 配置，互不干扰。
- DSH 沙箱里 `npm install` 可能因缓存不在工作区失败；设置 `$env:npm_config_cache='D:\ShowVibeAppPage\.npm-cache'`。
- DSH 沙箱里 `git push` 走 SSH 时，Git 自带的 msys `ssh.exe` 会报 `couldn't create signal pipe, Win32 error 5`；先设 `$env:GIT_SSH_COMMAND='C:/Windows/System32/OpenSSH/ssh.exe'` 再 push（Windows 自带 ssh 认证正常）。
- Cloudflare 控制台（2026-12）新版没有 Pages 创建入口：Workers & Pages → Create application 只有 Workers 选项，官方文档的 “Continue to Pages” 链接在界面里看不到。（这是当时改走 Workers 的原因；2026-12-27 14:12 已改回 GitHub Pages，不再走 Cloudflare Workers。）
- Cloudflare Workers 级 Access（2026-12 界面）：没有单独的 “Access” 标签，选项在 Worker 的 **Security** 标签；账号未建 Zero Trust 组织时只显示 “Set up Zero Trust”，要先建组织和认证域名（Free）才会出现保护选项。别再把用户指去不存在的 Access 标签（已踩过）。
- Cloudflare Zero Trust Free 激活要付款方式（2026-12-27 用户截图）：Activate Zero Trust Free 页要求 Apple Pay / PayPal / 银行卡（Due today $0/month）；用户无 Apple Pay / PayPal / 可用银行卡 → 已放弃 Cloudflare Access/Workers，改回 GitHub Pages（2026-12-27 14:12）。

## 8. 验证

| 方式 | 管什么 | 状态 |
| --- | --- | --- |
| `npm run build` | 静态构建 / 页面生成 | 2026-12-27 已验证通过，15 页；改 GitHub Pages base `/sixtt-studio/` 后再次验证通过，产物链接均带 `/sixtt-studio/` 前缀；站点法律页改动后再次通过 |
| `npm run qa` | 页面无横向溢出、菜单、截图灯箱 | 2026-12-27 已通过（预览服务 + Edge）；本轮站点法律页改动后只重跑 `QA_ONLY=privacy-desktop` 并通过，未跑全套（base 下的全套仍待跑；需 `SITE_URL` 带 base） |
| 部署后浏览器实测 | 真实 URL、深链接、资源、统计脚本 | GitHub Pages：**2026-12-27 实测站点已上线，HTTP 200**（页面仍为预览版：带预览提示与 noindex；未验证统计脚本，未启用）；此前 Workers 首次部署成功（`vibe.sixtt.workers.dev`）但本机 DNS 被污染/超时，且 workers.dev 之后显示 Disabled |
| Umami 后台 | 页面访问 / `download-*` 点击 | 未验证；未启用 |

项目没有单测 / CI（当前只有构建与 QA 脚本）。英文文案是 AI 初稿，非用户审校版。

## 9. 文档索引

- [doc/交接.md](doc/交接.md) — **新会话先读**
- [doc/部署.md](doc/部署.md) — GitHub Pages 部署步骤 + Cloudflare Workers 历史
- [doc/添加作品指南.md](doc/添加作品指南.md) — 加作品的字段 / 素材 / 约束 / PR 流程
- [README.md](README.md) — 概览 / 访问统计 / 发布前必做
- [.env.example](.env.example) — Umami 环境变量模板
- [.dsh/skills/session-handoff/SKILL.md](.dsh/skills/session-handoff/SKILL.md) — 本项目收尾流程
- 记账 App 文档：`D:\jizhang-app\README.md`、`docs/交接.md`、`docs/发版.md`、`docs/变现讨论与计划.md`
- 用户级个人档案：`~/.dsh/AGENTS.md`（个人事实不进项目文档）

## 10. 技术选型

| 领域 | 选择 | 备注 |
| --- | --- | --- |
| 框架 | Astro 7 静态站 | 已落地；纯静态、无后端 |
| 托管 | **GitHub Pages 项目站点（2026-12-27 14:12 起；此前 Cloudflare Workers 已放弃）** | URL `https://wamingmo.github.io/sixtt-studio/`；仓库 `wamingmo/sixtt-studio`（需 public）；`astro.config.mjs` site/base 已配（`base: '/sixtt-studio/'`）；`.github/workflows/deploy.yml` 已加；**Pages Source 已选 GitHub Actions（14:18 用户截图）**；**2026-12-27 实测站点已上线（HTTP 200，仍带预览提示与 noindex）**；仓库已核实为 public（Actions API `private:false`）。Cloudflare Worker `vibe`（`wrangler.jsonc`、`vibe.sixtt.workers.dev`）保留但未公开、Access 未加，建议日后删除/断开 |
| 统计 | Umami Cloud Hobby（推荐，待确认） | 免费、无 Cookie、自定义事件；代码预留、未启用；用户还没注册，方案未最终拍板 |
| 下载口径 | 按钮点击 | 用户选择；不代表真实下载完成 |
| 品牌 | SixTT Studio / 622 出品 | 2026-12-26 定 |

## 11. 会话纪律

- 需求验收后按 [doc/交接.md](doc/交接.md) 的流程收尾；有项目专属流程时（`.dsh/skills/session-handoff/SKILL.md`）按其执行。
- 新稳定事实 / 规则 / 坑立即写回 AGENTS.md；易变状态写 doc/交接.md；专题细节写 doc/，避免同一事实多处抄。
- 收尾不改业务代码（除非用户要求）；把情况停在可构建状态。
