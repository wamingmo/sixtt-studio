# SixTT Studio 展示站 · 项目上下文

> 给 AI Agent 的速查表：只放稳定信息（项目、命令、文件地图、硬约定、改动入口、会复发的坑、会话纪律）。
> 易变状态（线上、待办、本轮改动、最近验证）只在 [doc/交接.md](doc/交接.md)；新会话先读交接。
> 最后更新：2026-12-29

> **外部贡献者（包括用 AI 加作品的人）先看这里**：要加 / 改作品，先完整阅读 [doc/添加作品指南.md](doc/添加作品指南.md)，按指南和下面的边界动手；把本文件交给 AI 时，也明确要求它先读这份指南。

## 0. 事实纪律（硬性）

- 涉及**线上 / 部署 / 版本 / 环境状态**时，文档只是记录，可能过期；引用要写明「已核实 / 文档记载 / 推测 / 待确认」。
- 没证据就说不确定；不要把猜测包装成结论。
- 不写密钥、token、授权码；不碰 `D:\jizhang-app` 的 `.signing/`、keystore、密码。
- 部署、删除、改品牌 / 署名等对外或不可逆操作前先提醒并确认（见第 5 节）；只读排查不受限。
- 文档分工见第 9 节；同一事实只写一处，其他位置放链接；历史交给 git。

## 0.1 参与者与权限边界（公共 / 站长区）

| 区域 | 范围 | 谁能改 |
| --- | --- | --- |
| 公共贡献区 | `src/data/apps.ts` 里**自己作品**的条目；`public/apps/<slug>/` 里自己作品的素材；`works/<slug>/` 里自己作品的源码（可选，见添加作品指南） | 外部贡献者（含其 AI）；fork + PR 只允许新增作品（新 slug 条目 + 新素材目录），不改已有作品；修改已有作品由站长做 |
| 站长维护区 | `src/data/site.ts`、`src/data/copy.ts`、`src/layouts/`、`src/components/`、`src/views/`、`src/pages/`、`src/styles/`、`astro.config.mjs`、`.github/`、`package.json`、`README*.md`、`AGENTS.md`、`doc/`、法律 / 版权声明、域名 / 部署 / 统计 / 品牌 / 署名 | 站长 wamingmo |
| 作品版权 | 作品与素材的版权归各作者；站点只按授权展示；站点自身内容的使用规则见 `/copyright/` 版权声明页 | 作者保留版权；投稿 / 展示不改变归属 |
| 个人 harness（不提交） | `.local/<handle>/`：个人 AI 规则、笔记、脚本；已 gitignore，不进仓库 | 每位开发者自己 |

> 公共贡献区里的作品条目和素材**必须提交**，否则站点生成不出来；个人 harness 不进仓库，也不能替代项目共享约定（本文件 + 指南）。

## 1. 一句话

SixTT Studio 是 622 工作室的小作品展示站（Astro 7 纯静态、中英双语）：展示「记账」Android App 和室友的「DIY 卡片」Web。托管在 GitHub Pages + 自定义域名 `https://sixtt.cn/`（仓库 `wamingmo/sixtt-studio`）；`astro.config.mjs`：`site: 'https://sixtt.cn'`、`base: '/'`。README 中英双语。当前发布 / 部署 / 统计状态见交接。

## 2. 常用命令

本地用 Node 24 验证；Astro 7 要求 Node ≥ 22.23.4。

```bash
npm install
npm run dev        # 开发，http://localhost:4321/
npm run build      # 产物 dist/
npm run check      # 类型检查（astro check）
npm run validate   # 作品内容校验（CI 的 PR 范围检查需 PR_BASE_SHA）
npm run preview    # 预览 dist/，http://localhost:4321/
npm run qa         # 整页截图 + 溢出 / 菜单 / 灯箱检查；需 preview 在 4321（默认 http://localhost:4321）+ 本机 Edge
```

DSH 沙箱备注：npm 缓存要放本地 `D:\ShowVibeAppPage\.npm-cache`；启动 Edge 需要 full access。验证结果写交接。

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
| `works/` | 可选：作品源码，按作品分 `works/<slug>/`（作者坚持放本站仓库时）；见 [doc/添加作品指南.md](doc/添加作品指南.md) 2.1 |
| `scripts/qa-shots.mjs` | Edge CDP 整页截图 + QA（固定页面 + 按 `apps.ts` 自动生成作品详情页） |
| `scripts/validate-content.mjs` | 作品内容校验（`npm run validate`）+ CI 的 PR 范围检查 |
| `.github/workflows/` | `deploy.yml`（main push 部署）；`pr-check.yml`（PR 建议性检查，不阻断合并；`checks-override` 标签放行） |

> 除 `src/data/apps.ts`（只限自己的作品条目）、`public/apps/<slug>/`（自己的素材）和 `works/<slug>/`（自己的源码，可选）外，其余文件默认属于站长维护区，见第 0.1 节。

不要手改 `dist/`、`preview/`、`node_modules/`。

## 4. 关键语义 / 硬约定

- **发布闸门**：`site.preview`（`src/data/site.ts:5`）为 `true` 时，全站 `noindex`（`BaseLayout.astro:32`）、显示预览提示、不加载统计。改成 `false` 前必须先提醒用户（见第 5 节）。
- **域名 / 托管**：站点托管在 GitHub Pages + 自定义域名 `https://sixtt.cn/`。`astro.config.mjs` 的 `site` / `base` 必须与托管一致；改域名 / 换托管按 [doc/部署.md](doc/部署.md) 做。旧 `https://wamingmo.github.io/sixtt-studio/` 和 `www.sixtt.cn` 会 301 到主域名（GitHub Pages 自动行为，关不掉；博客仍在 `wamingmo.github.io` 根路径，不受影响）。域名在阿里云注册；到期日、HTTPS 是否已强制等状态见交接。
- **统计**：`import.meta.env.PROD && !site.preview && WebsiteId 非空` 时才注入 Umami（`BaseLayout.astro:21`）。Website ID 填 `site.ts` 或环境变量 `PUBLIC_UMAMI_WEBSITE_ID`；脚本地址默认 `https://cloud.umami.is/script.js`（`.env.example`）。启用前先更新站点隐私页的统计说明。
- **下载计数**：详情页两个下载按钮带 `data-umami-event="download-<slug>"`（`AppDetail.astro:90`、`:229`）。口径是**按钮点击**，不是下载完成量或安装量，不能对外说成真实下载数。
- **路由**：中文在根路径、英文在 `/en/`；站内链接必须用 `href()`（`src/lib/url.ts`），语言切换由页面传 `altPath`。当前 `base: '/'`；以后改域名 / 子路径时同步改 `astro.config.mjs` 的 `site`、`base`。
- **PR 检查 / 放行**：`.github/workflows/pr-check.yml` 在 `pull_request` 上跑 build、check、validate；**默认不是 required check**（红了也能合并）；维护者给 PR 加 `checks-override` 标签后跳过检查并显示通过（标签需先在仓库 Labels 里建好）。外部 PR 只允许新增作品（`apps.ts` 新条目 + 新 slug 的 `public/apps/<slug>/`，可选 `works/<slug>/`）；改已有作品条目 / 素材会被 validate 拦下，但可被站长放行。本地 `npm run validate` 只查内容；设 `PR_BASE_SHA` 才做范围检查。
- **记账 App 事实**：来源 `D:\jizhang-app`（README / DESIGN / docs/交接 / docs/发版 / docs/变现讨论与计划）；强制登录 + uniCloud 云同步 + 双人共享；不是公开上架产品；官网用的图标 / 截图来自 App 仓库（见 README）。不编功能、版本、上架状态。
- **DIY 卡片**：室友的 Web 作品；目前只有“一个 DIY 卡片的网页”这一条事实，署名选“622 出品”，其余素材不要编（待补项见交接）。
- **品牌 / 署名**：`SixTT Studio`；“622 出品”用于作品署名。站内不要用“宿舍 / Room 622”（用户要求，显学生气），统一“工作室 / Studio 622”；“622 出品”保留，名字来自门牌号（6 和 22 → SixTT）的说法暂留。版权 / 页脚署名只用 `SixTT Studio`，**不写真实姓名**（用户 2026-12-28 确认）。
- **站点法律页范围**：`/privacy/`、`/terms/`、`/copyright/` 只写 SixTT Studio **网站自身**的隐私政策 / 用户协议 / 版权声明（`copy.ts` 的 `privacy` / `terms` / `copyright`，`Legal.astro` 分节渲染）；不写任何 App / 作品的数据处理、账号注销等内容，也不代管作品协议。作品详情页的「数据与隐私」只做展示说明，不链接本站隐私页；作品自己的隐私 / 协议由作品负责。版权声明页由页脚版权区链接，中英路径 `/copyright/`、`/en/copyright/`。
- **版权 / 许可**：站点内容保留所有权利的口径写在 `/copyright/`；页脚版权行与 `copy.ts` 的 `common.copyright` / `common.copyrightNotice` 同步。各作品和素材的版权归各作者，站点只按授权展示；欢迎他人投稿展示自己的作品，但不得复制站点代码或内容。仓库不设 LICENSE（2026-12-29 用户决定），**不要自行添加或更换 LICENSE**。
- **GitHub 链接**：`src/data/site.ts` 的 `github` 指向项目仓库 `https://github.com/wamingmo/sixtt-studio`（导航 / 页脚 / 关于页共用）。
- **仓库内容边界**：本仓库是展示站（Astro 代码 + 作品展示数据/图标/截图/封面），**不含 APK 本体**。App 用 `downloadUrl` 外链下载地址，Web 用 `downloadUrl` + `downloadLabel`（如“打开网页”）外链跳转；不做 iframe 嵌入。作品源码默认留在各自仓库/托管；作者确实要把源码放进本站时，统一放 `works/<slug>/`（每作品一个文件夹，自带 README / 可选 LICENSE，不放 APK、依赖、构建产物、密钥），见 [添加作品指南](doc/添加作品指南.md) 2.1。`works/` 只是源码归档，站点不展示 / 不链接源码，展示入口仍是 `downloadUrl`（成品下载 / 线上地址）。平台类型按真实写（Android / Web / Windows / Linux，`platform` 自由文本）；当前数据模型一个作品只有一个 `platform` 和一个 `downloadUrl`（多平台需拆条目或改代码）；Web 作品没有已部署的公开地址就只能用 `status: 'upcoming'` 占位。

## 5. 用户的硬性要求

- **不要自行部署、不要改 `preview: false`、不要把下载链接换成真地址**，除非用户明确要求发布。
- 用户要正式发布 / 上线 / 关预览时，**先提醒并确认**，按 [README.md](README.md) 的「发布前必做」逐项核对；清单以 README 为准，不在本文件复制。
- 关键边界：
  - 站点隐私政策 / 用户协议只覆盖网站自身；作品（记账 App 等）的协议 / 隐私由作品自己负责，本站不代管；
  - App 端的隐私政策 / 用户协议、账号注销 / 数据删除入口属于 `D:\jizhang-app`，不在本站范围；不要上传 `.signing/` / keystore / 密码；公开下载可行性按 README 清单核对；
  - 站点内容里不编功能、版本、上架状态；英文文案是 AI 初稿，发布前用户自己过一遍。
- **不要自行添加或更换仓库 LICENSE / 开源许可证**；版权与许可口径已定（2026-12-29）：不设 LICENSE、站点保留所有权利，欢迎作品投稿展示、不欢迎抄站，见交接。

## 6. 常见改动入口

| 想改什么 | 动哪里 |
| --- | --- |
| 加 / 改作品（外部贡献者 / AI） | **先完整读 [doc/添加作品指南.md](doc/添加作品指南.md)** → 只改自己作品的 `src/data/apps.ts` 条目 + `public/apps/<slug>/` 素材（确需放源码再加 `works/<slug>/`）→ `npm run build` → `npm run preview` 手看新页面 → `npm run qa`（覆盖所有路由） |
| 改界面文案（中英） | `src/data/copy.ts`：`en` 用 `typeof zh` 约束，缺 / 多 key 靠 `npm run check` 报错 |
| 改视觉 / 主题色 | `src/styles/global.css`（变量在 `:root`） |
| 改首页 / 详情 / 关于 / 支持 | `src/views/*.astro`，路由在 `src/pages/` |
| 改统计 | `src/data/site.ts` 的 `analytics.umami` 或环境变量；启用前见第 4 节 |
| 发布 / 部署 | 先读 [doc/部署.md](doc/部署.md) 并确认；不要在未确认时执行 |
| 本地验收 / 截图 | `npm run preview` → `npm run qa`；改作品数据再跑 `npm run validate` |
| 验收外部 PR | 看 PR Check（build / check / validate）结果；它不强制通过，确认没问题可直接合并，也可加 `checks-override` 标签放行 |

## 7. 已知坑（会复发的）

- **同一文件不要在一个工具批次里并行 `edit`**：Windows 上并发 `ReplaceFileW` 会报 `cannot write ... EIO (Win32 1175)`，这不是工作区权限问题；同一路径串行改、不同文件可并行，失败后串行重试即可。DSH 的实现是“临时文件 + ReplaceFileW”，没有并发重试。
- `.phone` 的 `position: relative` 写在 hero 之后，会盖掉 hero 手机的 `position: absolute`；需要绝对定位时用 `.phone.xxx` 提高优先级（已踩过）。
- 用 `msedge --headless --screenshot --window-size=390,...` 截手机尺寸会错位（窗口最小宽度）；用 `scripts/qa-shots.mjs` 的 CDP `Emulation.setDeviceMetricsOverride`。横向溢出以 `innerWidth === scrollWidth` 判断，不能只看截图。
- `npm run qa` 需要 preview 在 4321 且本机有 Edge；当前 `base` 是 `/`，脚本默认 `SITE_URL=http://localhost:4321`（以后改回子路径要同步改）。**Astro 7 preview 可能只监听 IPv6 `::1`**：`127.0.0.1:4321` 可能被拒，QA 用 `localhost` / `[::1]`。在 DSH 沙箱里启动 Edge 需要 full access（workspace-write 下会报 `No Edge page target`）。
- `npm run validate` 不带 `PR_BASE_SHA` 时只读本地文件；带 `PR_BASE_SHA` 时用 Node `child_process` 调 git，DSH 沙箱下管道会被拒（`spawnSync git EPERM`），需 full access；CI 里正常。
- GitHub Pages 免费账号只能从 **public** 仓库发布（私有仓库 Pages 要 GitHub Pro）；博客 `wamingmo.github.io`（另一个仓库、根路径）与本站互不干扰。
- GitHub Pages 绑定自定义域名后，原来的 `https://<user>.github.io/<repo>/` 会自动 301 到自定义域名，没有开关可以关掉（旧地址不是第二份站点）；一个自定义域名只能绑一个 Pages 站点。
- 阿里云云解析 DNS「添加记录」里把记录类型从 A 切到 CNAME 后，可能仍显示 A 记录的值校验（“A记录的记录值为IPv4形式”）；清空重填 / 重新选类型 / 关掉重开 / 刷新即可，值本身没问题。
- GitHub Pages 刚保存 Custom domain 时 Enforce HTTPS 可能显示 "Unavailable ... not properly configured to support HTTPS"：证书签发需要时间，先等 / 刷新；证书可用后 Enforce HTTPS 仍需手动勾（当前是否已勾见交接）。
- DSH 沙箱里 `curl.exe` 访问 HTTPS 会报 schannel `AcquireCredentialsHandle failed: SEC_E_NO_CREDENTIALS`；HTTPS 验证改用 web_fetch（或 Node fetch），HTTP / DNS 用 curl / `Resolve-DnsName` 正常。
- PowerShell 下 `git push` 成功时也可能因 stderr 被判 NativeCommandError、exit 1；看输出末尾 `main -> main`，再用 `git status -sb` / `git log -1 origin/main` 确认。
- DSH 沙箱里 `npm install` 可能因缓存不在工作区失败；设置 `$env:npm_config_cache='D:\ShowVibeAppPage\.npm-cache'`。
- DSH 沙箱里 `git push` 走 SSH 时，Git 自带的 msys `ssh.exe` 会报 `couldn't create signal pipe, Win32 error 5`；先设 `$env:GIT_SSH_COMMAND='C:/Windows/System32/OpenSSH/ssh.exe'` 再 push（Windows 自带 ssh 认证正常）。

## 8. 验证

| 方式 | 管什么 | 注意 |
| --- | --- | --- |
| `npm run build` | 静态构建 / 页面生成 | 改代码后；产物在 `dist/` |
| `npm run check` | TS / Astro 类型检查（含 `copy.ts` 的 `en: typeof zh`） | 改文案或 `.ts` 后；`build` 不做类型检查 |
| `npm run validate` | 作品字段 / 素材文件 / 体积 / 禁用文件类型；设 `PR_BASE_SHA` 时加 PR 范围检查 | 改 `apps.ts` / 素材 / `works/` 后；warning 不阻断 |
| `npm run qa` | 页面无横向溢出、菜单、截图灯箱 | 需 preview 在 4321 + 本机 Edge；默认 `SITE_URL=http://localhost:4321`，DSH 沙箱需 full access；固定页面 + 按 `apps.ts` 生成的作品详情页，任一失败退出码 1 |
| 部署后浏览器实测 | 真实 URL、深链接、资源、统计脚本 | 以线上实测为准；结果写交接 |
| Umami 后台 | 页面访问 / `download-*` 点击 | 启用并上线后才有 |

项目没有单测；CI 只有 GitHub Actions 的部署（main push，`deploy.yml`）和 PR 建议性检查（`pr-check.yml`，不阻断合并）。最近一次验证结果与未验证项在交接。

## 9. 文档分工与索引

| 文档 | 只写什么 |
| --- | --- |
| [AGENTS.md](AGENTS.md) | 稳定上下文：项目一句话、命令、代码文件地图、硬约定、改动入口、会复发的坑、会话纪律 |
| [doc/交接.md](doc/交接.md) | 易变状态：现在状态、下一步、本轮改动、最近验证（**新会话先读**） |
| [doc/部署.md](doc/部署.md) | 部署步骤、域名 / GitHub Pages 配置、Cloudflare Workers 历史 |
| [doc/添加作品指南.md](doc/添加作品指南.md) | 加作品的字段、素材、约束与 PR 流程；**外部贡献者 / AI 的入口，AI 要先读这份** |
| [README.md](README.md) / [README.en.md](README.en.md) | 面向人：概览、运行、统计、发布前必做（中英同构） |
| [.env.example](.env.example) | Umami 环境变量模板 |
| [.dsh/skills/session-handoff/SKILL.md](.dsh/skills/session-handoff/SKILL.md) | 本项目收尾 / 交接流程 |
| [.dsh/skills/project-doc-system/SKILL.md](.dsh/skills/project-doc-system/SKILL.md) | 通用项目文档体系 skill + 模板 |

外部文档：记账 App 见 `D:\jizhang-app\README.md`、`docs/交接.md`、`docs/发版.md`、`docs/变现讨论与计划.md`；用户级个人档案 `~/.dsh/AGENTS.md`（个人事实不进项目文档）。

## 10. 技术选型

| 领域 | 选择 | 备注 |
| --- | --- | --- |
| 框架 | Astro 7 静态站 | 纯静态、无后端 |
| 托管 | GitHub Pages + 自定义域名 `sixtt.cn` | 配置在 `astro.config.mjs` 和 `.github/workflows/deploy.yml`；步骤见部署，状态见交接；Cloudflare Workers 已放弃（历史见部署） |
| 统计 | Umami Cloud Hobby（推荐，待确认） | 免费、无 Cookie、自定义事件；代码预留；是否采用见交接 |
| 下载口径 | 按钮点击 | 用户选择；不代表真实下载完成 |
| 品牌 | SixTT Studio / 622 出品 | 2026-12-26 定 |

## 11. 会话纪律

- 需求验收后按 [session-handoff](.dsh/skills/session-handoff/SKILL.md) 收尾；新会话开场先读 [doc/交接.md](doc/交接.md)（AGENTS 会自动注入，不用主动重读）。
- 交接只覆盖变化的当前状态 / 下一步 / 本轮改动：内容没变就不改，变了直接覆盖最新值；不要追加重复条目或逐轮历史。
- AGENTS.md 只收稳定事实 / 规则 / 坑；部署流水账、近期验证、待办不写进来。改 AGENTS 要一次改完，避免多次零碎编辑（每次修改都会触发整份文件重新注入）。
- 收尾不改业务代码（除非用户要求）；把情况停在可构建状态。
