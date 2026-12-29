English | [简体中文](README.md)

# SixTT Studio Showcase

> **Small software from Studio 622.** This is the showcase site for [SixTT Studio](https://sixtt.cn/): the Jizhang app + the DIY Cards web app.  
> Currently a **preview**: the UI is in place, download links are `example`, and preview mode is still on; the site privacy policy / terms of use / copyright notice have been added in a **site-only version** (covering the website itself, not the works).
>
> Project docs (Chinese): [AI quick reference](AGENTS.md) · [handoff notes](doc/交接.md) · [deployment steps](doc/部署.md)

## Current status (2026-12-28)

- **Tech**: Astro 7.5.3 static site (no UI framework, no backend, no database), hand-written CSS; verified on Node 24 (Astro 7 requires Node ≥ 22.23.4).
- **Pages**: home, work detail pages (Jizhang / DIY Cards), about, support, privacy policy, terms of use, copyright, 404 — all bilingual (Chinese / English).
- **Wired up**: Jizhang app icon, 4 screenshots, features, changelog and data notes. Assets come from `D:\jizhang-app` (README / DESIGN / docs/交接 / docs/发版).
- **Not yet wired up**: a real APK download URL, DIY Cards assets, donation/payment entry, online demo, forms or email subscriptions.
- **Analytics**: Umami integration is reserved (page views + download button clicks) but currently disabled; turn it on once the Website ID is decided.
- **Deployment**: **GitHub Pages + custom domain** `https://sixtt.cn/` (repo `wamingmo/sixtt-studio`, public; in Settings → Pages the Source is GitHub Actions and the Custom domain is `sixtt.cn`; `astro.config.mjs` sets `site: 'https://sixtt.cn'` and `base: '/'`; `.github/workflows/deploy.yml` builds with Node 24 and deploys `dist/`). **Verified live on 2026-12-28**: `https://sixtt.cn/` returns HTTP 200 and in-site links / assets use root paths; the old `https://wamingmo.github.io/sixtt-studio/` URL 301s to `sixtt.cn`, and `www.sixtt.cn` 301s to `sixtt.cn`; the site still shows the preview notice and `noindex`. The HTTPS certificate is issued; Enforce HTTPS is not enabled yet (as of 2026-12-28). History: a GitHub Pages project site was used before; Cloudflare Workers / Access were tried and abandoned because Zero Trust Free needs a payment method (the Worker remains, workers.dev shows Disabled). See [doc/部署.md](doc/部署.md) for steps.
- **Release gate**: `preview: true` in `src/data/site.ts` shows the preview notice and adds `noindex, nofollow` site-wide. Set it to `false` before a public release.

## Running

```bash
npm install
npm run dev        # dev: http://localhost:4321/
npm run build      # output in dist/
npm run check      # type check (astro check)
npm run validate   # content validation (fields / assets / sizes, etc.)
npm run preview    # preview the build: http://localhost:4321/
```

> When installing dependencies inside this workspace, the npm cache outside it may be read-only. You can use:
> `$env:npm_config_cache='D:\ShowVibeAppPage\.npm-cache'; npm install`

> If `127.0.0.1:4321` does not open on your machine, use `localhost:4321` (Astro 7 preview may listen only on IPv6 `::1`).

Optional: `npm run qa` (with `npm run preview` running on port 4321; the script defaults to `http://localhost:4321`, override with `SITE_URL`) outputs full-page screenshots to `preview/` using local Edge in headless mode and checks every route (Chinese and English pages plus 404) for horizontal overflow, the mobile menu and the screenshot lightbox; the script exits with code 1 if any check fails. Requires Edge; it fails without it.

## Analytics (Umami Cloud, recommended)

Goal: **view data in the dashboard only**; track page views and download button clicks; downloads are counted as button clicks.

**Umami Cloud Hobby** is recommended (free): 100k events/month, 1 website, 6 months of data retention, custom events, no cookies; data is stored on Umami's US and EU servers (official pricing page, 2026-12). Reference: <https://umami.is/pricing>.

The code is ready, but **analytics is currently off**:

- `BaseLayout.astro` injects the Umami script only in production builds when `site.preview === false` and a Website ID is configured;
- the two download buttons on detail pages carry `data-umami-event="download-<slug>"`, plus app and version event properties;
- currently `site.preview` is still `true` and the Website ID is empty, so no data is sent.

To enable:

1. Register at <https://cloud.umami.is> (free) and create a Website (the domain can be changed later);
2. Put the Website ID into `analytics.umami.websiteId` in `src/data/site.ts`, or set the `PUBLIC_UMAMI_WEBSITE_ID` environment variable on your hosting platform (locally, write it to `.env`; see `.env.example`);
3. Set `site.preview` to `false` and rebuild when going live;
4. Open the Umami dashboard: Pages shows page views, Events shows `download-jizhang` (download button clicks).

Notes:

- This is **button clicks**, not completed downloads or installs; do not present it as an exact download count.
- The Hobby plan does not include API access; viewing data in the dashboard is fine for now, but showing numbers publicly on the page needs another approach (Pro, self-hosting, or a platform API).
- Once enabled, update the "Analytics" section of the site privacy policy (it currently says analytics is off) to describe what is collected, where data goes and how to get in touch.
- Whether the Umami script and dashboard are stable from mainland China needs testing; the script uses `defer`, so it won't block the page, but no data arrives if it can't load.

## Hosting (decided: GitHub Pages + custom domain sixtt.cn)

The site is hosted on **GitHub Pages** with the custom domain `https://sixtt.cn/` (repo `wamingmo/sixtt-studio`, public). `.github/workflows/deploy.yml` builds with Node 24 and deploys `dist/`; `astro.config.mjs` sets `site: 'https://sixtt.cn'` and `base: '/'`. The old `https://wamingmo.github.io/sixtt-studio/` URL 301s to `sixtt.cn` (automatic GitHub Pages behavior; it cannot be turned off separately); the blog remains at the `wamingmo.github.io` root (a separate repo), unaffected. The domain `sixtt.cn` is registered with Alibaba Cloud (2026-12-27, expires 2027-12-27, real-name verification passed); DNS has four A records for `@` pointing to GitHub Pages IPs and a CNAME for `www` pointing to `wamingmo.github.io`. See [doc/部署.md](doc/部署.md) for full steps and domain setup. A GitHub Pages project site was used before; Cloudflare Workers / Access were abandoned because Zero Trust Free requires a payment method (the Worker remains, workers.dev shows Disabled).

## Project structure

```
src/
  data/
    apps.ts        # work data (zh/en fields, icon, screenshots, features, changelog, download links…)
    copy.ts        # all UI copy (zh / en)
    site.ts        # brand, email, GitHub, preview flag
    lang.ts
  lib/url.ts       # href() prefixes the Astro base, handy for sub-path deployments
  layouts/BaseLayout.astro
  components/      # SiteHeader / SiteFooter / AppGallery
  views/           # Home / AppDetail / About / Support / Legal
  pages/           # zh/en routes; /apps/<slug>/ and /en/apps/<slug>/
  styles/global.css # design variables + all styles
public/
  apps/jizhang/    # icon + screenshots/{home,record,stats,theme}.png
  apps/diy-card/   # placeholder icon / cover (SVG)
  favicon.svg
  .nojekyll        # keep GitHub Pages from running Jekyll
scripts/qa-shots.mjs
README.md / README.en.md  # Chinese / English README
doc/
  交接.md          # current status, next steps, this round's changes, latest validation (read first in a new session)
  部署.md          # GitHub Pages deployment steps + Cloudflare Workers history
  添加作品指南.md   # adding a work: fields, assets, constraints and PR flow
.github/workflows/deploy.yml  # GitHub Pages build & deploy
.dsh/skills/session-handoff/SKILL.md  # project-specific wrap-up flow
```

## Adding a new work

Full field reference, asset requirements, hidden rules and constraints are in [doc/添加作品指南.md](doc/添加作品指南.md) (in Chinese). If you are using AI to add a work, hand [AGENTS.md](AGENTS.md) and that guide to the AI and tell it to read both first. Shortest path:

1. Add an entry to the `apps` array in `src/data/apps.ts` (follow existing entries: `name`, `tagline`, `description`, `tags`, `icon`, `screenshots`, `features`, `changelog`, `downloadUrl`, etc.; both Chinese and English).
2. Put assets under `public/apps/<slug>/` and use paths like `/apps/<slug>/...`.
3. Keep the Chinese and English copy structurally identical; the site generates `/apps/<slug>/` and `/en/apps/<slug>/` automatically.
4. Run `npm run build`, `npm run check` and `npm run validate`, then `npm run qa` to review the screenshots.

External contributions go through fork + PR and automatically run `.github/workflows/pr-check.yml` (build / check / validate; **advisory checks that never block merging**). The maintainer can merge anyway when satisfied, or add the `checks-override` label to skip the checks.

When editing `copy.ts`: Chinese lives under `zh`, English under `en`, and both sides must have the same keys.

## Before release (**very important**)

The user explicitly asked: **when he asks for a formal release (turn off preview / go live), remind him of the following first** (agreed 2026-12-26). Confirm with him before any step below; do not publish on your own:

- [ ] **The site privacy policy / terms of use were added (2026-12-27), but they cover the website itself only** (`privacy` / `terms` in `src/data/copy.ts`, rendered section by section by `Legal.astro`); the analytics section says analytics is off, no cookies, GitHub Pages hosting logs, email contact, external links. **Privacy policies / terms for works (the Jizhang app, etc.) are still provided by each work itself**: the Jizhang app **requires sign-in**; ledgers, comments and images are stored in **uniCloud** for sync and two-person sharing; avatars, todo photos and comment photos are uploaded; the app also needs **account deletion and data deletion paths**. The site does not manage works' terms, and the app detail page no longer links to the site privacy page.
- [ ] **The app currently lacks account deletion / data deletion entry points** (see `D:\jizhang-app\docs\变现讨论与计划.md`, "商业化相关缺口", 2026-12-17). Add them before a public download, or at least document the deletion method.
- [ ] **Download links are examples now**: `src/data/apps.ts` has `https://example.com/downloads/jizhang-1.4.8.apk`. Replace with real URLs.
- [ ] **The jizhang repo is currently private** (`docs/发版.md`). So GitHub Releases won't be downloadable by unauthorized users; make the repo public or host the APK elsewhere. **Do not commit `.signing/`, keystores, passwords or signed artifacts.**
- [ ] Check version and screenshots: currently **1.4.8 / versionCode 148 / 15,344,294 bytes** (built 2026-12-26, docs say pending upload; the online docs say 1.4.2). The four screenshots on the site are from 12-12; retake them before release.
- [ ] Set `preview` to `false` in `src/data/site.ts` (removes the preview notice and `noindex`).
- [ ] Analytics: to enable Umami, first update the "Analytics" section of the site privacy policy (it currently says analytics is off), then fill in the Website ID (or `PUBLIC_UMAMI_WEBSITE_ID`); otherwise leave the Website ID empty. **Do not present `download-*` clicks as completed downloads.**
- [ ] Check `astro.config.mjs`: the custom domain is bound (`site: 'https://sixtt.cn'`, `base: '/'`); update both if you change domains / hosting, and keep `.nojekyll`.
- [ ] The English copy is a first draft translated from the Chinese; review it yourself before release.
- [ ] If donation / payment entry is added, remove the "still preparing" copy and don't show payment codes without a real channel.
- [ ] Confirm the DIY Cards web app credit and assets with the roommate (currently credited to "From Studio 622"; intro, icon and screenshots are placeholders).
- [ ] Test access from mainland China; the site is live at `https://sixtt.cn/` (verified HTTP 200 on 2026-12-28, still showing the preview notice and `noindex`); the custom domain is bound.

## Content guidelines

- Brand name **SixTT Studio** (set by the user on 2026-12-26); in Chinese it is also written "SixTT Studio"; the origin line is "6 and 22 → SixTT"; the door number comes from Studio 622.
- The Jizhang app is a single-maintainer ledger shared by two people; it is **not** a publicly launched commercial product (at least not yet). "Free download" is the current positioning; paid plans are still in discussion notes and nothing is promised.
- Features and changelog follow the docs in `D:\jizhang-app`; do not invent features, user counts, install counts or store status.
- DIY Cards is the roommate's work; the only fact right now is "a web page for making DIY cards"; do not invent the rest.
- Jizhang screenshots/icon come from the app repo; the app's code is MIT licensed.

## TODO

- Wait for the roommate's DIY Cards name, intro, screenshots, live URL and permission.
- Prepare a real "why we made it" for Jizhang to replace the current design-doc citation (optional).
- Replace the download link; decide how to host the APK.
- Add privacy policy / terms and account deletion to the app (app repo; the site only showcases and does not manage works' terms).
- Tick Enforce HTTPS in GitHub Pages (the HTTPS certificate is issued; as of 2026-12-28 HTTP still works directly).
- Decide on the analytics service (Umami Cloud recommended), register, fill in the Website ID, and verify one page view and one download click after going live.
- Renew the domain `sixtt.cn` (expires 2027-12-27).
- Wire up the donation / payment entry later.
- Add `og:image`, hreflang, feed, etc. as needed.
