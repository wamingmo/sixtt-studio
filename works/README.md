# works/

作品源码（可选）。

本站默认只做展示，作品源码留在作者自己的仓库 / 托管；如果作者确实想把源码也放进本站仓库，按下面规则放：

- 路径：`works/<slug>/`，每个作品一个文件夹；`<slug>` 与 `src/data/apps.ts` 中该作品的 `slug` 一致（例如 `works/diy-card/`）。
- 每个作品文件夹自带 `README.md`（作品名、作者、构建 / 运行方式）和可选的 `LICENSE`；不写 `LICENSE` 默认保留所有权利。作品的版权与使用规则归作者，站点 `/copyright/` 中的「保留所有权利」不适用于作品源码。
- 只放源码：不要放 APK / 安装包、`node_modules/`、`dist/`、`.env`、密钥、keystore、`.signing/`、隐私数据或无权使用的第三方内容。
- 展示仍走正常流程：在 `src/data/apps.ts` 加条目、在 `public/apps/<slug>/` 放图标 / 截图 / 封面；站点只展示成品——`downloadUrl` 指向下载链接或线上地址，不提供源码浏览 / 源码链接。`works/` 只是源码归档，不会被 Astro 自动构建成页面，也不会自动出现在站点上。Web 作品要有公开线上地址才能 `live`，把地址填进 `downloadUrl`。
- 外部贡献者只改自己的 `works/<slug>/`、自己的 `apps.ts` 条目和自己的 `public/apps/<slug>/` 素材。
- 完整规则见 [doc/添加作品指南.md](../doc/添加作品指南.md)（第 2.1 节）；用 AI 时先读 [AGENTS.md](../AGENTS.md) 和指南。
