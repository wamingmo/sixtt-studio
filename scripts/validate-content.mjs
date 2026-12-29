// 作品内容校验 + PR 改动范围校验。
// 用法：
//   npm run validate                     只校验当前内容（本地 / CI 都可用）
//   PR_BASE_SHA=<sha> npm run validate   CI 里额外校验 PR 改动路径与已有作品保护
// 退出码：有 error 时为 1；warning 不阻断。
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { apps } from '../src/data/apps.ts';
import { site } from '../src/data/site.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const warnings = [];
const fail = (message) => errors.push(message);
const warn = (message) => warnings.push(message);

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HEX_RE = /^#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_ASSET_BYTES = 5 * 1024 * 1024;
const WARN_ASSET_BYTES = 1024 * 1024;
const FORBIDDEN_EXT = new Set([
  'apk', 'aab', 'exe', 'dll', 'so', 'dylib', 'jar', 'msi', 'dmg', 'pkg', 'iso', 'bin', 'class',
  'pem', 'key', 'p12', 'pfx', 'jks', 'keystore', 'mobileprovision',
]);

const nonEmpty = (value) => typeof value === 'string' && value.trim().length > 0;
const isLString = (value) => Boolean(value) && nonEmpty(value.zh) && nonEmpty(value.en);
const isLStringArray = (value) =>
  Boolean(value) &&
  Array.isArray(value.zh) &&
  Array.isArray(value.en) &&
  value.zh.length > 0 &&
  value.en.length > 0 &&
  [...value.zh, ...value.en].every(nonEmpty);

function assetFile(src) {
  if (!nonEmpty(src) || !src.startsWith('/')) return null;
  const file = join(root, 'public', src);
  const rel = relative(join(root, 'public'), file);
  if (rel.startsWith('..') || rel.includes(`..${sep}`)) return null;
  return file;
}

function checkAsset(label, src, slug) {
  if (!nonEmpty(src)) {
    fail(`${label} 缺失`);
    return;
  }
  if (!src.startsWith(`/apps/${slug}/`)) {
    fail(`${label} 路径必须是 /apps/${slug}/...（当前 ${src}）`);
  }
  const file = assetFile(src);
  if (!file || !existsSync(file)) fail(`${label} 文件不存在：public${src}`);
}

// ---- 作品内容校验 ----
const seen = new Set();
for (const app of apps) {
  const at = `apps[${app?.slug ?? '?'}]`;
  if (!app || !nonEmpty(app.slug)) {
    fail(`${at}.slug 缺失`);
    continue;
  }
  const slug = app.slug;
  if (!SLUG_RE.test(slug)) fail(`${at}.slug 必须是小写字母 / 数字 / 短横线（当前 ${slug}）`);
  if (seen.has(slug)) fail(`${at}.slug 重复`);
  seen.add(slug);

  if (!['live', 'upcoming'].includes(app.status)) {
    fail(`${at}.status 只能是 live 或 upcoming（当前 ${app.status}）`);
  }

  for (const field of ['name', 'tagline', 'description', 'meta', 'platform', 'credit']) {
    if (!isLString(app[field])) fail(`${at}.${field} 必须同时有非空的 zh / en`);
  }
  for (const field of ['size', 'price', 'downloadLabel', 'dataNote', 'quote', 'quoteSource']) {
    if (app[field] !== undefined && !isLString(app[field])) {
      fail(`${at}.${field} 如果填写，必须同时有非空的 zh / en`);
    }
  }
  if (!isLStringArray(app.tags)) fail(`${at}.tags 需要非空的 zh / en 字符串数组`);
  for (const field of ['accent', 'accentSoft']) {
    if (!HEX_RE.test(String(app[field] ?? ''))) {
      fail(`${at}.${field} 必须是十六进制颜色（当前 ${app[field]}）`);
    }
  }

  if (!nonEmpty(app.icon)) fail(`${at}.icon 必填`);
  else checkAsset(`${at}.icon`, app.icon, slug);
  if (app.cover !== undefined) checkAsset(`${at}.cover`, app.cover, slug);

  if (!Array.isArray(app.screenshots)) {
    fail(`${at}.screenshots 必须是数组`);
  } else {
    app.screenshots.forEach((shot, i) => {
      if (!shot || !nonEmpty(shot.src)) fail(`${at}.screenshots[${i}].src 缺失`);
      else checkAsset(`${at}.screenshots[${i}].src`, shot.src, slug);
      if (!shot || !isLString(shot.alt)) {
        fail(`${at}.screenshots[${i}].alt 必须同时有非空的 zh / en`);
      }
    });
  }

  if (!Array.isArray(app.features)) {
    fail(`${at}.features 必须是数组`);
  } else {
    app.features.forEach((feature, i) => {
      if (!feature || !isLString(feature.title)) {
        fail(`${at}.features[${i}].title 必须同时有非空的 zh / en`);
      }
      if (!feature || !isLString(feature.desc)) {
        fail(`${at}.features[${i}].desc 必须同时有非空的 zh / en`);
      }
    });
  }

  if (!Array.isArray(app.changelog)) {
    fail(`${at}.changelog 必须是数组`);
  } else {
    app.changelog.forEach((entry, i) => {
      if (!entry || !nonEmpty(entry.version)) fail(`${at}.changelog[${i}].version 缺失`);
      if (
        !entry ||
        !DATE_RE.test(String(entry.date ?? '')) ||
        Number.isNaN(new Date(`${entry.date}T00:00:00Z`).getTime())
      ) {
        fail(`${at}.changelog[${i}].date 必须是 YYYY-MM-DD（当前 ${entry?.date}）`);
      }
      if (!entry || !isLStringArray(entry.notes)) {
        fail(`${at}.changelog[${i}].notes 需要非空的 zh / en 字符串数组`);
      }
    });
  }

  if (app.status === 'live') {
    if (!nonEmpty(app.downloadUrl)) {
      fail(`${at}: live 作品必须填写 downloadUrl`);
    } else {
      let url = null;
      try {
        url = new URL(app.downloadUrl);
      } catch {
        // 下面统一报错
      }
      if (!url || !['http:', 'https:'].includes(url.protocol)) {
        fail(`${at}.downloadUrl 必须是 http(s) 链接（当前 ${app.downloadUrl}）`);
      } else if (/(^|\.)example\.(com|org|net)$/i.test(url.hostname)) {
        if (site.preview) {
          warn(`${at}.downloadUrl 仍是示例地址（preview 期间允许；发布前换成真实地址）`);
        } else {
          fail(`${at}.downloadUrl 仍是示例地址，发布前必须换成真实地址`);
        }
      } else if (['localhost', '127.0.0.1', '0.0.0.0', '[::1]'].includes(url.hostname)) {
        fail(`${at}.downloadUrl 指向本机地址，别人打不开（${app.downloadUrl}）`);
      }
    }
    if (Array.isArray(app.screenshots) && app.screenshots.length === 0) {
      fail(`${at}: live 作品至少需要 1 张截图`);
    }
    if (Array.isArray(app.features) && app.features.length === 0) {
      warn(`${at}: live 作品建议至少写 2–3 条 features`);
    }
  } else if (app.status === 'upcoming') {
    if (app.downloadUrl !== undefined) {
      fail(`${at}: upcoming 作品不要填写 downloadUrl（有公开地址后改成 live 再填）`);
    }
    if (!nonEmpty(app.cover)) fail(`${at}: upcoming 作品需要 cover`);
  }
}

// ---- 素材 / 源码目录扫描 ----
function walk(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function checkFile(rel, size, label) {
  const ext = rel.includes('.') ? rel.slice(rel.lastIndexOf('.') + 1).toLowerCase() : '';
  if (FORBIDDEN_EXT.has(ext)) fail(`不能提交这类文件：${rel}`);
  if (size > MAX_ASSET_BYTES) fail(`${label}过大（>5MB）：${rel}（${(size / 1048576).toFixed(1)} MB）`);
  else if (size > WARN_ASSET_BYTES) warn(`${label}偏大（>1MB）：${rel}（${Math.round(size / 1024)} KB），建议压缩`);
}

function toPosix(path) {
  return relative(root, path).split(sep).join('/');
}

for (const file of walk(join(root, 'public', 'apps'))) {
  const rel = toPosix(file);
  const parts = rel.split('/');
  if (parts.includes('node_modules') || parts.includes('dist') || parts.includes('build')) {
    fail(`素材目录里不要放依赖 / 构建产物：${rel}`);
  }
  checkFile(rel, statSync(file).size, '素材');
}

const worksRoot = join(root, 'works');
if (existsSync(worksRoot)) {
  for (const entry of readdirSync(worksRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const slug = entry.name;
    if (!seen.has(slug)) fail(`works/${slug}/ 没有对应的 apps.ts 条目（slug 必须一致）`);
    const files = walk(join(worksRoot, slug));
    if (!files.some((file) => relative(join(worksRoot, slug), file).toLowerCase() === 'readme.md')) {
      warn(`works/${slug}/ 缺少 README.md（指南要求）`);
    }
    for (const file of files) {
      const rel = toPosix(file);
      const inner = rel.split('/').slice(2);
      if (inner.includes('node_modules') || inner.includes('dist') || inner.includes('build')) {
        fail(`works/${slug}/ 里不要放依赖 / 构建产物：${rel}`);
      }
      checkFile(rel, statSync(file).size, '源码');
    }
  }
}

// ---- PR 改动范围校验（仅 CI / 指定 PR_BASE_SHA 时） ----
const baseSha = process.env.PR_BASE_SHA;
if (baseSha) {
  const git = (args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
  let baseApps = [];
  try {
    const source = git(['show', `${baseSha}:src/data/apps.ts`]);
    const tmp = join(tmpdir(), `sixtt-pr-base-apps-${process.pid}-${Date.now()}.mts`);
    try {
      writeFileSync(tmp, source, 'utf8');
      const mod = await import(pathToFileURL(tmp).href);
      baseApps = Array.isArray(mod.apps) ? mod.apps : [];
    } finally {
      rmSync(tmp, { force: true });
    }
  } catch (e) {
    fail(`无法读取 base 的 apps.ts（PR_BASE_SHA=${baseSha}）：${e.message}`);
  }
  const baseSlugs = new Set(baseApps.map((app) => app.slug));

  let changed = [];
  try {
    changed = git(['diff', '--name-only', `${baseSha}...HEAD`])
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
  } catch (e) {
    fail(`无法读取 PR 改动（PR_BASE_SHA=${baseSha}）：${e.message}`);
  }

  const isAllowed = (path) => {
    if (path === 'src/data/apps.ts') return true;
    const publicMatch = path.match(/^public\/apps\/([^/]+)\//);
    if (publicMatch) return !baseSlugs.has(publicMatch[1]);
    const worksMatch = path.match(/^works\/([^/]+)\//);
    if (worksMatch) return !baseSlugs.has(worksMatch[1]);
    return false;
  };

  for (const path of changed) {
    if (!isAllowed(path)) {
      fail(`PR 改动了公共贡献区以外的文件：${path}`);
    }
    const ext = path.includes('.') ? path.slice(path.lastIndexOf('.') + 1).toLowerCase() : '';
    if (FORBIDDEN_EXT.has(ext)) fail(`PR 改动了禁止提交的文件类型：${path}`);
  }

  for (const baseApp of baseApps) {
    const headApp = apps.find((app) => app.slug === baseApp.slug);
    if (!headApp) fail(`PR 删除了已有作品：${baseApp.slug}`);
    else if (!isDeepStrictEqual(headApp, baseApp)) {
      fail(`PR 修改了已有作品条目：${baseApp.slug}（外部 PR 只允许新增作品，改已有作品需站长处理）`);
    }
  }
}

for (const message of warnings) console.warn(`WARN  ${message}`);
for (const message of errors) console.error(`ERROR ${message}`);
if (errors.length) {
  console.error(`\n校验失败：${errors.length} 个 error，${warnings.length} 个 warning`);
  process.exitCode = 1;
} else {
  console.log(
    `校验通过：${apps.length} 个作品，0 errors，${warnings.length} 个 warning${baseSha ? '（含 PR 范围检查）' : ''}`,
  );
}
