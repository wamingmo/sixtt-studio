import type { L } from './lang';

export type AppStatus = 'live' | 'upcoming';

export interface AppFeature {
  title: L<string>;
  desc: L<string>;
}

export interface AppScreenshot {
  src: string;
  alt: L<string>;
}

export interface AppChangelog {
  version: string;
  date: string;
  notes: L<string[]>;
}

export interface AppInfo {
  slug: string;
  status: AppStatus;
  name: L<string>;
  tagline: L<string>;
  description: L<string>;
  meta: L<string>;
  platform: L<string>;
  version?: string;
  size?: L<string>;
  price?: L<string>;
  credit: L<string>;
  tags: L<string[]>;
  accent: string;
  accentSoft: string;
  icon: string;
  cover?: string;
  downloadUrl?: string;
  downloadLabel?: L<string>;
  screenshots: AppScreenshot[];
  features: AppFeature[];
  dataNote?: L<string>;
  quote?: L<string>;
  quoteSource?: L<string>;
  changelog: AppChangelog[];
}

const jizhang: AppInfo = {
  slug: 'jizhang',
  status: 'live',
  name: { zh: '记账', en: 'Jizhang' },
  tagline: { zh: '两个人的日常账本。', en: 'A shared everyday ledger for two.' },
  description: {
    zh: '一个可爱风的个人记账 App，两个人共用一本账。点按键盘记一笔，看统计和预算，还能把待办放在一起。',
    en: 'A cute personal finance app for two. Tap the keypad to log an expense, check stats and budgets, and keep your todos in the same place.',
  },
  meta: { zh: 'Android · 免费', en: 'Android · Free' },
  platform: { zh: 'Android', en: 'Android' },
  version: '1.4.8',
  size: { zh: '约 15 MB', en: '~15 MB' },
  price: { zh: '免费', en: 'Free' },
  credit: { zh: '622 出品', en: 'From Studio 622' },
  tags: {
    zh: ['记账', '共享账本', '多主题'],
    en: ['Bookkeeping', 'Shared ledger', 'Themes'],
  },
  accent: '#ff8a65',
  accentSoft: '#ffe9de',
  icon: '/apps/jizhang/icon.png',
  downloadUrl: 'https://example.com/downloads/jizhang-1.4.8.apk',
  downloadLabel: { zh: '下载 Android 版', en: 'Download for Android' },
  screenshots: [
    {
      src: '/apps/jizhang/screenshots/home.png',
      alt: {
        zh: '记账首页：本月支出、账单明细和四个 tab',
        en: 'Jizhang home: monthly spending, the ledger list and the four tabs',
      },
    },
    {
      src: '/apps/jizhang/screenshots/record.png',
      alt: {
        zh: '记一笔：金额键盘、分类和备注',
        en: 'Add an entry: the amount keypad, categories and note field',
      },
    },
    {
      src: '/apps/jizhang/screenshots/stats.png',
      alt: {
        zh: '统计：收支趋势和分类占比',
        en: 'Stats: spending trends and category share',
      },
    },
    {
      src: '/apps/jizhang/screenshots/theme.png',
      alt: {
        zh: '主题：蜜桃橙、薄荷绿、樱花粉和奶油咖啡',
        en: 'Themes: peach, mint, sakura and coffee',
      },
    },
  ],
  features: [
    {
      title: { zh: '记一笔，顺手就行', en: 'Quick entry' },
      desc: {
        zh: '金额键盘支持四则运算，两级分类、备注、补记日期；记错了也能改。',
        en: 'An amount keypad with arithmetic, two-level categories, notes and backdated entries. Entries can be edited.',
      },
    },
    {
      title: { zh: '统计与预算', en: 'Stats & budgets' },
      desc: {
        zh: '周 / 月 / 年趋势、分类占比与排行；支持总预算和分类预算。',
        en: 'Weekly, monthly and yearly trends, category share and rankings, plus overall and per-category budgets.',
      },
    },
    {
      title: { zh: '两个人，一本账', en: 'A ledger for two' },
      desc: {
        zh: '用邀请码加入共享账本，账单可以评论。改、删只能动自己记的。',
        en: 'Join a shared ledger with an invite code and comment on entries. You can only edit or delete what you added.',
      },
    },
    {
      title: { zh: '待办也在一起', en: 'Todos, in the same place' },
      desc: {
        zh: '勾选、编辑、排序、配图、设置到期时间，和账本放在同一个 App 里。',
        en: 'Check off, edit, sort, attach a photo and set due dates — all inside the same app.',
      },
    },
    {
      title: { zh: '多账本与周期记账', en: 'Multiple books & recurring entries' },
      desc: {
        zh: '日常、旅行、工作可以分开记；周期规则还能指定记到哪个账本。',
        en: 'Keep everyday, travel and work apart. Recurring rules can target a specific ledger.',
      },
    },
    {
      title: { zh: '换一套喜欢的颜色', en: 'Make it yours' },
      desc: {
        zh: '蜜桃橙、薄荷绿、樱花粉、奶油咖啡四套主题，也可以用 RGB 自己调。',
        en: 'Four built-in themes — peach, mint, sakura and coffee — plus your own RGB colours.',
      },
    },
    {
      title: { zh: '备份与导出', en: 'Backup & export' },
      desc: {
        zh: 'JSON 全量备份、CSV 导出，导入时会做合并校验。',
        en: 'Full JSON backups and CSV export, with validation when importing.',
      },
    },
    {
      title: { zh: '应用内更新', en: 'In-app updates' },
      desc: {
        zh: 'Android 版支持在应用内检查更新，下载后直接安装。',
        en: 'The Android version checks for updates inside the app, downloads and installs them.',
      },
    },
  ],
  quote: {
    zh: '两个人的日常账本：轻松、可爱，但不幼稚。',
    en: 'A shared everyday ledger: light and lovely, never childish.',
  },
  quoteSource: {
    zh: '摘自「记账」设计文档',
    en: 'From the Jizhang design notes',
  },
  dataNote: {
    zh: '记账需要登录账号。账本、评论和图片保存在云端（uniCloud），用来支持同步和双人共享。完整的隐私说明还在完善中。',
    en: 'Jizhang requires an account. Ledgers, comments and images live in the cloud (uniCloud) to power sync and sharing between two people. The full privacy policy is still being written.',
  },
  changelog: [
    {
      version: '1.4.8',
      date: '2026-12-26',
      notes: {
        zh: [
          '修复评论 / 待办加图时拍照失败的问题',
          '拍摄 / 相册选择改用自绘主题面板，不再弹系统白色选择框',
          '长按删除账单 / 评论改用可爱风确认卡片，默认高亮「再想想」',
          '包含自定义 RGB 主题、分类拖动排序、自绘 tabBar、餐饮预设 v8',
        ],
        en: [
          'Fixed camera failures when adding photos to comments and todos',
          'Photo source now uses our own themed sheet instead of the system white picker',
          'Press-and-hold delete for entries and comments now uses a cute confirmation card, with "Think again" highlighted by default',
          'Includes custom RGB themes, drag-to-sort categories, a custom tab bar and dining presets v8',
        ],
      },
    },
    {
      version: '1.4.2',
      date: '2026-12-12',
      notes: {
        zh: ['周期规则可以指定账本', '新增「我 / TA / 全部」视图', '分类可以排序', '补上水果与收入二级分类'],
        en: [
          'Recurring rules can target a specific ledger',
          'New "Me / Them / All" views',
          'Categories can be sorted',
          'Added fruit and income subcategories',
        ],
      },
    },
    {
      version: '1.3.2',
      date: '2026-11-17',
      notes: {
        zh: ['待办支持排序与配图', '头像面板', '同步链路修复'],
        en: ['Todos can be sorted and carry photos', 'Avatar sheet', 'Sync fixes'],
      },
    },
  ],
};

const diyCard: AppInfo = {
  slug: 'diy-card',
  status: 'upcoming',
  name: { zh: 'DIY 卡片', en: 'DIY Cards' },
  tagline: { zh: '一个 DIY 卡片的网页。', en: 'A DIY card maker for the web.' },
  description: {
    zh: '622 的另一件作品：一个可以 DIY 卡片的网页。介绍、截图和在线体验还在整理中。',
    en: "Studio 622's next project: a web app for making your own cards. The intro, screenshots and a live demo are on their way.",
  },
  meta: { zh: 'Web · 即将上线', en: 'Web · Coming soon' },
  platform: { zh: 'Web', en: 'Web' },
  credit: { zh: '622 出品', en: 'From Studio 622' },
  tags: {
    zh: ['Web', 'DIY 卡片'],
    en: ['Web', 'DIY cards'],
  },
  accent: '#5fc9a8',
  accentSoft: '#e4f7f1',
  icon: '/apps/diy-card/icon.svg',
  cover: '/apps/diy-card/cover.svg',
  screenshots: [],
  features: [],
  changelog: [],
};

export const apps: AppInfo[] = [jizhang, diyCard];
