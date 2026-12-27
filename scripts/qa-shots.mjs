// 用本机 Edge 无头浏览器 + CDP 做整页截图和横向溢出检查。
// 用法（先 npm run preview / npm run dev）：
//   node scripts/qa-shots.mjs
// 可选环境变量：SITE_URL（默认 http://127.0.0.1:4321）、EDGE_PATH、SHOT_DIR（默认 preview）
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EDGE = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = Number(process.env.QA_PORT || 9333);
const BASE = (process.env.SITE_URL || 'http://127.0.0.1:4321').replace(/\/$/, '');
const OUT = process.env.SHOT_DIR || 'preview';
const PROFILE = join(process.cwd(), '.edge-profile-cdp');
const ONLY = process.env.QA_ONLY || '';
const SKIP_INTERACTIONS = process.env.QA_SKIP_INTERACTIONS === '1';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const SPECS = [
  { name: 'home-zh-desktop', url: '/', width: 1440, height: 1000, mobile: false, file: 'qa-home-zh-1440.png' },
  { name: 'home-zh-mobile', url: '/', width: 390, height: 844, mobile: true, file: 'qa-home-zh-390.png' },
  { name: 'home-en-desktop', url: '/en/', width: 1440, height: 1000, mobile: false, file: 'qa-home-en-1440.png' },
  { name: 'detail-zh-desktop', url: '/apps/jizhang/', width: 1440, height: 1000, mobile: false, file: 'qa-detail-zh-1440.png' },
  { name: 'detail-zh-mobile', url: '/apps/jizhang/', width: 390, height: 844, mobile: true, file: 'qa-detail-zh-390.png' },
  { name: 'detail-en-desktop', url: '/en/apps/jizhang/', width: 1440, height: 1000, mobile: false, file: 'qa-detail-en-1440.png' },
  { name: 'diy-mobile', url: '/apps/diy-card/', width: 390, height: 844, mobile: true, file: 'qa-diy-zh-390.png' },
  { name: 'about-desktop', url: '/about/', width: 1440, height: 1000, mobile: false, file: 'qa-about-zh-1440.png' },
  { name: 'support-desktop', url: '/support/', width: 1440, height: 1000, mobile: false, file: 'qa-support-zh-1440.png' },
  { name: 'privacy-desktop', url: '/privacy/', width: 1440, height: 1000, mobile: false, file: 'qa-privacy-zh-1440.png' },
];

mkdirSync(OUT, { recursive: true });

const browser = spawn(
  EDGE,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--disable-crash-reporter',
    '--no-sandbox',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${PROFILE}`,
    '--window-size=1400,1000',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

async function findPage() {
  for (let i = 0; i < 120; i += 1) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((target) => target.type === 'page');
      if (page) return page;
    } catch {
      // Edge 还没起来，继续等
    }
    await sleep(150);
  }
  throw new Error('No Edge page target');
}

let socket;
try {
  const page = await findPage();
  socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve);
    socket.addEventListener('error', reject);
  });

  let nextId = 0;
  const pending = new Map();
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message);
      pending.delete(message.id);
    }
  });

  const send = (method, params = {}) =>
    new Promise((resolve) => {
      const id = ++nextId;
      pending.set(id, resolve);
      socket.send(JSON.stringify({ id, method, params }));
    });

  const evaluate = async (expression) => {
    const response = await send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (response.result?.exceptionDetails) {
      throw new Error(JSON.stringify(response.result.exceptionDetails));
    }
    return response.result?.result?.value;
  };

  await send('Page.enable');
  await send('Runtime.enable');

  for (const spec of SPECS.filter((item) => !ONLY || item.name === ONLY)) {
    await send('Emulation.setDeviceMetricsOverride', {
      width: spec.width,
      height: spec.height,
      deviceScaleFactor: 1,
      mobile: spec.mobile,
      screenWidth: spec.width,
      screenHeight: spec.height,
    });
    await send('Page.navigate', { url: `${BASE}${spec.url}` });
    await sleep(1600);

    const metrics = await evaluate(`(() => {
      const doc = document.documentElement;
      const vw = window.innerWidth;
      const offenders = [...document.querySelectorAll('body *')]
        .map((el) => {
          const r = el.getBoundingClientRect();
          return {
            tag: el.tagName.toLowerCase(),
            cls: typeof el.className === 'string' ? el.className.slice(0, 60) : '',
            left: Math.round(r.left),
            right: Math.round(r.right),
            width: Math.round(r.width),
          };
        })
        .filter((item) => item.right > vw + 1 || item.left < -1)
        .slice(0, 12);
      const rectOf = (selector) => {
        const el = document.querySelector(selector);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        return {
          top: Math.round(r.top),
          left: Math.round(r.left),
          width: Math.round(r.width),
          height: Math.round(r.height),
          position: style.position,
          topCss: style.top,
          rightCss: style.right,
        };
      };
      return {
        innerWidth: vw,
        scrollWidth: doc.scrollWidth,
        scrollHeight: doc.scrollHeight,
        visualWidth: Math.round(window.visualViewport?.width ?? 0),
        offenders,
        debug: {
          hero: rectOf('.hero'),
          heroVisual: rectOf('.hero-visual'),
          heroPhones: rectOf('.hero-phones'),
          heroPhoneMain: rectOf('.hero-phone-main'),
          heroPhoneSide: rectOf('.hero-phone-side'),
        },
      };
    })()`);

    console.log(JSON.stringify({ name: spec.name, ...metrics }));

    const layout = await send('Page.getLayoutMetrics');
    const contentSize = layout.result?.cssContentSize ?? layout.result?.contentSize;
    const clipWidth = Math.ceil(Math.max(contentSize.width, spec.width));
    const clipHeight = Math.ceil(Math.min(contentSize.height, 16000));
    const shot = await send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: clipWidth, height: clipHeight, scale: 1 },
    });
    if (!shot.result?.data) throw new Error(`Screenshot failed for ${spec.name}`);
    writeFileSync(join(OUT, spec.file), Buffer.from(shot.result.data, 'base64'));
    console.log(`  saved ${spec.file} (${clipWidth}x${clipHeight})`);
  }

  if (!SKIP_INTERACTIONS) {
    // 交互检查：移动端菜单 / 截图灯箱
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
      screenWidth: 390,
      screenHeight: 844,
    });
    await send('Page.navigate', { url: `${BASE}/` });
    await sleep(1200);
    const menuCheck = await evaluate(`(() => {
      const toggle = document.querySelector('[data-menu-toggle]');
      const nav = document.getElementById('site-nav');
      toggle?.click();
      const opened = nav?.classList.contains('is-open') ?? false;
      const expanded = toggle?.getAttribute('aria-expanded');
      toggle?.click();
      return { opened, expanded, closedAfterSecondClick: !(nav?.classList.contains('is-open') ?? false) };
    })()`);
    console.log(JSON.stringify({ check: 'mobile-menu', ...menuCheck }));

    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: false,
      screenWidth: 1440,
      screenHeight: 1000,
    });
    await send('Page.navigate', { url: `${BASE}/apps/jizhang/` });
    await sleep(1200);
    const lightboxCheck = await evaluate(`(async () => {
      const dialog = document.querySelector('[data-lightbox]');
      const image = document.querySelector('[data-lightbox-img]');
      document.querySelector('[data-gallery-item]')?.click();
      await new Promise((resolve) => setTimeout(resolve, 150));
      const opened = !!dialog?.open;
      const src = image?.getAttribute('src') ?? '';
      document.querySelector('[data-lightbox-close]')?.click();
      await new Promise((resolve) => setTimeout(resolve, 100));
      return { opened, src, closed: !dialog?.open };
    })()`);
    console.log(JSON.stringify({ check: 'lightbox', ...lightboxCheck }));
  }

  await send('Browser.close');
} finally {
  socket?.close();
  browser.kill();
}
