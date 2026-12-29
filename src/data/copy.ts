import type { Lang } from './lang';

export const copy = {
  zh: {
    meta: {
      homeTitle: 'SixTT Studio — 622 出品的小软件',
      homeDesc: 'SixTT Studio 来自 622 工作室，做自己用得上、也顺手放出来的小软件。目前有记账 App，和一个正在整理的 DIY 卡片 Web。',
      aboutTitle: '关于 — SixTT Studio',
      aboutDesc: 'SixTT Studio 是 622 工作室，一间做小软件的小工作室。',
      supportTitle: '支持 — SixTT Studio',
      supportDesc: '支持 SixTT Studio 的方式；捐赠与付费入口还在准备中。',
      privacyTitle: '隐私政策 — SixTT Studio',
      privacyDesc: 'SixTT Studio 网站的隐私政策：访问本站时我们会接触哪些信息、怎么处理。',
      termsTitle: '用户协议 — SixTT Studio',
      termsDesc: 'SixTT Studio 网站的使用约定：站内内容、作品链接与责任说明。',
      copyrightTitle: '版权声明 — SixTT Studio',
      copyrightDesc: 'SixTT Studio 网站内容的版权声明与使用规则。',
      notFoundTitle: '页面走丢了 — SixTT Studio',
      notFoundDesc: '这个页面不存在，回首页看看吧。',
    },
    nav: {
      works: '作品',
      about: '关于',
      support: '支持',
      github: 'GitHub',
      switch: 'EN',
      switchAria: '切换到英文',
      menu: '打开菜单',
      menuClose: '关闭菜单',
      brandAria: 'SixTT Studio，回到首页',
    },
    common: {
      skip: '跳到正文',
      fromRoom: '622 出品',
      works: '作品',
      comingSoon: '即将上线',
      backToWorks: '返回作品',
      previewNote: '预览版：下载链接将在正式发布前更新。',
      copyright: '© 2026 SixTT Studio · 622 出品 · 保留所有权利',
      footerSite: '站点',
      footerWorks: '作品',
      footerContact: '联系',
      privacy: '隐私政策',
      terms: '用户协议',
      copyrightNotice: '版权声明',
      email: '邮箱',
      github: 'GitHub',
    },
    home: {
      eyebrow: 'SIXTT STUDIO · FROM STUDIO 622',
      titleLine1: '从 <span class="hl">622</span> 工作室，',
      titleLine2: '长出来的小软件。',
      lead: '做自己用得上的东西，也顺手放出来。手头有两件：一本两个人的账本，和一叠 DIY 卡片。',
      ctaWorks: '看看作品',
      ctaAbout: '关于 SixTT',
      stickerNote: 'v1.4.8 · Android',
      worksKicker: '作品',
      worksTitle: '两件小东西。',
      worksDesc: '都从“自己用得上”开始。',
      cardView: '查看作品',
      cardSoonCta: '看看进度',
      aboutKicker: '关于',
      aboutTitle: '一间工作室，几件小东西。',
      aboutText1: 'SixTT Studio 来自 622 工作室。我们把平时用得上的小工具做出来，顺手放到这里。',
      aboutText2: '名字来自门牌号——6 和 22，读起来就是 SixTT。',
      aboutCaption: 'STUDIO 622',
      aboutCta: '更多关于 SixTT',
      supportKicker: '支持',
      supportTitle: '如果它帮上了忙，欢迎支持。',
      supportText: '捐赠和付费入口还在准备中。现在最好的支持，是把作品分享给需要的人，或者告诉我们哪里还能做得更好。',
      supportCta: '去支持页面',
    },
    about: {
      eyebrow: 'ABOUT',
      title: '关于 SixTT',
      lead: '622 工作室，一间做小软件的小工作室。',
      originTitle: '名字来自门牌号。',
      paragraphs: [
        'SixTT Studio 来自 622 工作室。我们把平时用得上的小工具做出来，顺手放到这里。',
        '名字很简单：6 和 22，读起来就是 SixTT。',
        '网站和大部分作品由 wamingmo 维护；室友的 DIY 卡片也在陆续搬进来。',
        '也欢迎把作品放上来：作品版权归作者，本站只做展示；想投稿可以发邮件，或在 GitHub 上提 PR。',
      ],
      worksKicker: '目前的作品',
      worksTitle: '两件，都来自 622。',
      contactKicker: '联系',
      contactTitle: '想聊作品、提建议，或者只是打个招呼。',
      contactText: '都可以发邮件。能收到你的消息，比什么数据都开心。',
      emailCta: '发邮件给 SixTT',
      githubCta: '去 GitHub',
      roomCaption: '6 · 22 — from Studio 622',
    },
    support: {
      eyebrow: 'SUPPORT',
      title: '支持 SixTT',
      lead: '如果这些工具帮到了你，以后可以在这里请喝杯咖啡。',
      cardTitle: '支持入口还在路上。',
      cardText: '捐赠和付费方式还没有接好，等接好了会出现在这里。现在想支持的话，可以：',
      ways: [
        { title: '分享给需要的人', text: '如果它刚好解决了你的问题，转给同样需要它的人。' },
        { title: '告诉我们哪里能更好', text: 'bug、想法、觉得别扭的地方，都欢迎说。' },
      ],
      mailTitle: '有想法？直接说。',
      mailText: '发邮件就好。能修的我修，能做的我做。',
      mailCta: '发邮件',
      backWorksCta: '回去看看作品',
    },
    privacy: {
      eyebrow: 'LEGAL',
      title: '隐私政策',
      lead: '本站只做作品展示。这一页说明，访问本站时我们会接触哪些信息、以及怎么处理。',
      badge: '本站政策',
      updated: '最后更新：2026-12-27',
      sections: [
        {
          heading: '一、适用范围',
          paragraphs: [
            '本政策只适用于 SixTT Studio 网站（含中文和英文页面）。本站目前是作品展示页：不提供账号注册、登录、评论或表单，也不在站内运行任何作品的功能。',
            '本站由 SixTT Studio（个人开发者运营）维护。站内展示或链接的作品（例如记账 App、DIY 卡片 Web）有各自的隐私说明或协议，本政策不适用于这些作品。',
          ],
        },
        {
          heading: '二、本站不主动收集的信息',
          items: [
            '本站没有账号系统、留言板或订阅表单，不会要求你填写姓名、邮箱或手机号。',
            '本站目前没有启用访问统计，也没有接入广告、评论或第三方追踪脚本。',
            '本站不使用 Cookie，也不会为了追踪而向你的浏览器写入本地存储。',
          ],
        },
        {
          heading: '三、托管与访问日志',
          paragraphs: [
            '本站托管在 GitHub Pages（由 GitHub, Inc. 提供）。和大多数网站一样，托管方可能记录访问日志（例如 IP 地址、浏览器信息、访问时间），用于安全和运行。这部分由 GitHub 按其隐私声明处理，本站不保存这些日志。',
          ],
        },
        {
          heading: '四、你主动发来的邮件',
          paragraphs: [
            '如果你通过邮箱联系我们，我们会收到你的邮箱地址、邮件内容和你选择附带的附件，用来回复你、处理你的问题或建议。',
            '这些邮件保存在我们的邮箱中（邮箱服务由网易 163 邮箱提供）。你可以随时发邮件要求我们删除相关邮件。不提供这些信息也不会影响你浏览本站。',
          ],
        },
        {
          heading: '五、外部链接',
          paragraphs: [
            '本站会链接到 GitHub、作品下载页或其他外部网页。点击后你将离开本站，那些页面的信息处理由相应的提供方按自己的隐私政策负责。',
          ],
        },
        {
          heading: '六、访问统计',
          paragraphs: [
            '本站目前没有启用访问统计。以后如果启用（例如无 Cookie 的 Umami），我们会先更新本页，说明会统计什么、用来做什么。',
          ],
        },
        {
          heading: '七、你的权利',
          paragraphs: [
            '你可以通过下方邮箱要求我们说明、更正或删除你通过邮件提供给我们的信息。我们会尽快处理。',
          ],
        },
        {
          heading: '八、政策更新',
          paragraphs: [
            '本政策更新后，会发布在本页并更新日期。',
          ],
        },
      ],
      note: '本页只适用于网站本身；站内作品（如记账 App）的隐私说明由作品自身提供。',
    },
    terms: {
      eyebrow: 'LEGAL',
      title: '用户协议',
      lead: '使用本站前，先看看这些约定。本站只做展示，作品自身的规则以作品为准。',
      badge: '本站政策',
      updated: '最后更新：2026-12-28',
      sections: [
        {
          heading: '一、适用范围',
          paragraphs: [
            '本协议适用于你访问和使用 SixTT Studio 网站。本站是作品展示页，只提供作品介绍和外部链接，不提供作品本身的功能或服务。',
            '站内作品（例如记账 App、DIY 卡片 Web）的使用规则、授权和隐私说明以作品自身提供的内容为准；本协议不替代它们。',
          ],
        },
        {
          heading: '二、站内内容',
          paragraphs: [
            '本站的文字、图片、界面设计和标识（包括 SixTT Studio、622 出品）归相应作者或工作室所有。除另有说明外，保留所有权利；未经许可，请不要复制、转载、修改或用于商业用途。完整说明见本站《版权声明》。',
            '站内作品介绍、版本记录和截图可能随开发更新，仅用于展示，不一定是最新状态。',
          ],
        },
        {
          heading: '三、使用规范',
          items: [
            '不要利用本站或其中的链接从事违法活动，或干扰、攻击本站及托管服务。',
            '不要用自动化方式批量抓取站内内容，给本站或托管方造成不当负担。',
          ],
        },
        {
          heading: '四、外部链接与下载',
          paragraphs: [
            '本站可能提供通往外部页面或作品下载的链接。这些地址由相应作品或第三方提供，其可用性、安全性和内容不由本站保证。下载、安装或使用前，请自行判断，并查看对应的协议与隐私说明。',
          ],
        },
        {
          heading: '五、服务的可用性',
          paragraphs: [
            '本站按“现状”提供，可能因维护、托管服务或其他原因中断、调整或删除部分内容。我们会尽量维护，但不保证始终可用或没有错误。',
          ],
        },
        {
          heading: '六、责任限制',
          paragraphs: [
            '在法律允许的范围内，对于因使用或无法使用本站、或依赖站内信息与外部链接造成的损失，我们不承担责任。',
          ],
        },
        {
          heading: '七、协议更新',
          paragraphs: [
            '本协议可能更新，更新后会发布在本页并更新日期。如果你不同意更新后的内容，可以停止使用本站；继续使用视为接受更新后的协议。',
          ],
        },
      ],
      note: '本协议只适用于网站本身；作品自身的使用规则由作品提供。',
    },
    copyright: {
      eyebrow: 'LEGAL',
      title: '版权声明',
      lead: '本站的页面、文字、设计和素材，除非另有说明，由 SixTT Studio 创作和整理；站内作品和第三方内容归各自作者。',
      badge: '本站声明',
      updated: '最后更新：2026-12-28',
      sections: [
        {
          heading: '一、适用范围',
          paragraphs: [
            '本声明适用于 SixTT Studio 网站（sixtt.cn，含中文和英文页面）的页面设计、界面样式、文字内容、图标、截图、标识、展示站代码以及内容的整体编排。除另有说明外，这些内容的著作权由 SixTT Studio 或其相应作者保留。',
            '站内展示的作品（例如记账 App、DIY 卡片 Web）的源码、名称、图标、截图等，版权归各作品作者所有；作品的使用规则以作品自身提供的协议为准，本声明不改变这些规则。',
            '本站使用的第三方开源软件（例如 Astro 及其依赖）按其各自的开源许可证提供，不受本声明影响。',
          ],
        },
        {
          heading: '二、你可以做什么',
          items: [
            '正常浏览本站，并把本站链接分享给他人。',
            '为非商业目的引用本站的少量文字或截图，注明来源“SixTT Studio”并附上原文链接。',
            '其他使用方式（转载、较多引用、修改、商业使用等）请先发邮件取得书面许可。',
          ],
        },
        {
          heading: '三、未经许可请不要',
          items: [
            '复制、转载、镜像或批量抓取本站内容。',
            '把本站的页面设计、文案、图标、截图或代码用于你自己的网站、产品、作品集或商业用途。',
            '删除、遮挡或修改本站的署名、水印和版权标识。',
            '将本站内容用于训练、微调 AI 模型或作为类似用途的素材。',
          ],
        },
        {
          heading: '四、作品与第三方内容',
          paragraphs: [
            '本站欢迎作者投稿展示自己的作品；投稿 / 展示不改变版权归属，作品的使用规则以作者提供的协议为准。',
            '本站只展示作品，不改变作品本身的版权归属。若你是作品作者或权利人，认为本站展示的内容不当或需要调整，请发邮件联系我们，我们会核实并处理。',
            '第三方内容的权利归其各自权利人所有；引用之处若标注了来源，请同时遵守原权利人的要求。',
          ],
        },
        {
          heading: '五、许可与联系',
          paragraphs: [
            '需要转载、引用、合作或其他授权，请发邮件说明用途和范围；获得书面许可前，本声明中的限制仍然适用。',
          ],
        },
      ],
      note: '本声明只针对 SixTT Studio 网站本身。站内作品和第三方内容各有自己的版权与许可，以对应作者或项目提供的为准。',
    },
    detail: {
      back: '返回作品',
      exampleNote: '下载链接目前是示例，正式发布后更新。',
      metaPlatform: '平台',
      metaVersion: '版本',
      metaSize: '大小',
      metaPrice: '价格',
      screenshotsKicker: '截图',
      screenshotsTitle: '长什么样',
      screenshotsHint: '点一张看大图。',
      featuresKicker: '功能',
      featuresTitle: '能做什么',
      dataKicker: '数据',
      dataTitle: '数据与隐私',
      changelogKicker: '更新',
      changelogTitle: '最近的版本',
      upcomingKicker: '正在准备',
      upcomingTitle: '还在路上。',
      upcomingText: '介绍、截图和在线体验正在整理中，先留个位置。',
      upcomingItems: ['简介与截图', '在线体验', '入口方式'],
      lightboxClose: '关闭',
      ctaTitle: '带一本回去？',
      ctaText: 'Android 版免费下载，之后可以直接在 App 里更新。',
    },
    notFound: {
      title: '这一页走丢了。',
      text: '它可能被搬走了，或者还没写。',
      cta: '回首页',
    },
  },

  en: {
    meta: {
      homeTitle: 'SixTT Studio — small software from Studio 622',
      homeDesc:
        'SixTT Studio is a tiny studio from Studio 622, making small tools we use ourselves and leaving them out for you. Currently: Jizhang and a DIY card web app.',
      aboutTitle: 'About — SixTT Studio',
      aboutDesc: 'SixTT Studio is a small studio from Studio 622, making small software.',
      supportTitle: 'Support — SixTT Studio',
      supportDesc: 'Ways to support SixTT Studio. Tips and paid options are still on the way.',
      privacyTitle: 'Privacy Policy — SixTT Studio',
      privacyDesc: 'Privacy policy for the SixTT Studio website: what we do with information when you visit.',
      termsTitle: 'Terms of Use — SixTT Studio',
      termsDesc: 'Terms for using the SixTT Studio website: content, links to works and responsibility.',
      copyrightTitle: 'Copyright — SixTT Studio',
      copyrightDesc: 'Copyright notice and usage rules for content on the SixTT Studio website.',
      notFoundTitle: 'Page not found — SixTT Studio',
      notFoundDesc: 'This page does not exist. Head back home.',
    },
    nav: {
      works: 'Works',
      about: 'About',
      support: 'Support',
      github: 'GitHub',
      switch: '中文',
      switchAria: 'Switch to Chinese',
      menu: 'Open menu',
      menuClose: 'Close menu',
      brandAria: 'SixTT Studio, back to home',
    },
    common: {
      skip: 'Skip to content',
      fromRoom: 'From Studio 622',
      works: 'Works',
      comingSoon: 'Coming soon',
      backToWorks: 'Back to works',
      previewNote: 'Preview: download links will be updated before launch.',
      copyright: '© 2026 SixTT Studio · Made in Studio 622 · All rights reserved',
      footerSite: 'Site',
      footerWorks: 'Works',
      footerContact: 'Contact',
      privacy: 'Privacy',
      terms: 'Terms',
      copyrightNotice: 'Copyright',
      email: 'Email',
      github: 'GitHub',
    },
    home: {
      eyebrow: 'SIXTT STUDIO · FROM STUDIO 622',
      titleLine1: 'Small software,',
      titleLine2: 'made in <span class="hl">Studio 622</span>.',
      lead: 'We build small tools we use ourselves — then leave them out here for you. On the workbench: a ledger for two, and a stack of DIY cards.',
      ctaWorks: 'See the works',
      ctaAbout: 'About SixTT',
      stickerNote: 'v1.4.8 · Android',
      worksKicker: 'Works',
      worksTitle: 'Two small things.',
      worksDesc: 'Both started as something we needed ourselves.',
      cardView: 'View project',
      cardSoonCta: 'See progress',
      aboutKicker: 'About',
      aboutTitle: 'One studio, a few small things.',
      aboutText1: 'SixTT Studio started in Studio 622. We make small tools we use ourselves, then leave them here for you.',
      aboutText2: 'The name is just the door number — six, and twenty-two: SixTT.',
      aboutCaption: 'STUDIO 622',
      aboutCta: 'More about SixTT',
      supportKicker: 'Support',
      supportTitle: 'If it helps, you can support us.',
      supportText:
        'Tips and paid options are still being set up. For now, the best support is sharing a project with someone who needs it — or telling us what could be better.',
      supportCta: 'Go to the support page',
    },
    about: {
      eyebrow: 'ABOUT',
      title: 'About SixTT',
      lead: 'A tiny studio from Studio 622.',
      originTitle: 'The name is a door number.',
      paragraphs: [
        'SixTT Studio started in Studio 622. We make small tools we use ourselves, then leave them here for you.',
        'The name is simple: six, and twenty-two — SixTT.',
        "The site and most of the work are maintained by wamingmo; a roommate's DIY card web app is moving in too.",
        "We're also happy to show work from other people: the work stays yours, and the site only displays it. To submit a work, email us or open a PR on GitHub.",
      ],
      worksKicker: 'Currently',
      worksTitle: 'Two things, both from 622.',
      contactKicker: 'Contact',
      contactTitle: 'Say hello, share an idea, or just wave.',
      contactText: 'Email works best. Hearing from you beats any analytics.',
      emailCta: 'Email SixTT',
      githubCta: 'Find us on GitHub',
      roomCaption: '6 · 22 — from Studio 622',
    },
    support: {
      eyebrow: 'SUPPORT',
      title: 'Support SixTT',
      lead: 'If these tools help, you can buy us a coffee here soon.',
      cardTitle: 'The tip jar is on its way.',
      cardText: "Tips and paid options aren't wired up yet; they'll appear here when they are. For now, you can:",
      ways: [
        { title: 'Share it with someone who needs it', text: 'If it solved a problem for you, pass it on.' },
        { title: 'Tell us what could be better', text: 'Bugs, ideas, anything that feels off — all welcome.' },
      ],
      mailTitle: 'Got an idea? Just say it.',
      mailText: "Send an email. If it can be fixed, we'll fix it; if it can be made, we'll make it.",
      mailCta: 'Send an email',
      backWorksCta: 'Back to the works',
    },
    privacy: {
      eyebrow: 'LEGAL',
      title: 'Privacy Policy',
      lead: 'This site is a showcase. This page explains what information we come into contact with when you visit, and how we handle it.',
      badge: 'Site policy',
      updated: 'Last updated: 2026-12-27',
      sections: [
        {
          heading: '1. Scope',
          paragraphs: [
            'This policy applies only to the SixTT Studio website (the Chinese and English pages). The site is currently a showcase: it has no sign-up, login, comments or forms, and no work runs inside the site.',
            'The site is maintained by SixTT Studio (an independently run project). Works shown or linked here, such as the Jizhang app and the DIY Card web page, have their own privacy notices or terms; this policy does not apply to them.',
          ],
        },
        {
          heading: '2. What the site does not collect',
          items: [
            'The site has no account system, guestbook or mailing list, and does not ask you to enter your name, email address or phone number.',
            'Analytics are currently disabled, and there are no ads, comments or third-party tracking scripts on the site.',
            'The site does not use cookies and does not write tracking data to your browser storage.',
          ],
        },
        {
          heading: '3. Hosting and access logs',
          paragraphs: [
            'The site is hosted on GitHub Pages (provided by GitHub, Inc.). Like most websites, the host may record access logs (such as IP address, browser information and time of visit) for security and operation. GitHub handles that under its own privacy statement; we do not keep those logs.',
          ],
        },
        {
          heading: '4. Emails you send us',
          paragraphs: [
            'If you contact us by email, we receive your email address, the message content and any attachments you choose to include, in order to reply and handle your question or suggestion.',
            'Those emails are stored in our mailbox (provided by NetEase 163 Mail). You can email us at any time to ask us to delete the related messages. Not providing this information will not affect your ability to browse the site.',
          ],
        },
        {
          heading: '5. External links',
          paragraphs: [
            'The site links to GitHub, download pages for works and other external pages. Once you click through, you leave this site; those pages handle information under their own privacy policies.',
          ],
        },
        {
          heading: '6. Analytics',
          paragraphs: [
            'The site currently has no analytics enabled. If we enable analytics later (for example, a cookieless tool such as Umami), we will update this page first to explain what is measured and why.',
          ],
        },
        {
          heading: '7. Your choices',
          paragraphs: [
            'You can use the email address below to ask us to explain, correct or delete information you sent us by email. We will handle your request as soon as we can.',
          ],
        },
        {
          heading: '8. Changes to this policy',
          paragraphs: [
            'When this policy changes, we will publish the update on this page and revise the date.',
          ],
        },
      ],
      note: 'This page covers the website only. Privacy notices for works (such as the Jizhang app) are provided by each work itself.',
    },
    terms: {
      eyebrow: 'LEGAL',
      title: 'Terms of Use',
      lead: 'A few ground rules for using this site. The site is a showcase; works have their own terms.',
      badge: 'Site policy',
      updated: 'Last updated: 2026-12-28',
      sections: [
        {
          heading: '1. Scope',
          paragraphs: [
            'These terms apply to your visit to and use of the SixTT Studio website. This is a showcase site: it provides introductions and external links, not the functionality or services of the works themselves.',
            'Rules, licenses and privacy notices for works shown here (such as the Jizhang app and the DIY Card web page) are provided by each work; these terms do not replace them.',
          ],
        },
        {
          heading: '2. Content on this site',
          paragraphs: [
            'Text, images, interface design and marks on this site (including SixTT Studio and 622 出品) belong to the respective authors or studio. Unless stated otherwise, all rights are reserved; please do not copy, republish, modify or use them commercially without permission. See the Copyright page for details.',
            'Descriptions, version notes and screenshots of works may change as development continues; they are for showcase purposes and may not reflect the latest state.',
          ],
        },
        {
          heading: '3. Using the site',
          items: [
            'Do not use the site or its links for unlawful activity, or interfere with or attack the site or its hosting service.',
            'Do not scrape the site in bulk with automated tools in a way that places an undue burden on the site or its host.',
          ],
        },
        {
          heading: '4. External links and downloads',
          paragraphs: [
            'The site may link to external pages or downloads for works. Those addresses are provided by the works or third parties; we do not guarantee their availability, safety or content. Please evaluate them yourself and review the relevant terms and privacy notice before downloading, installing or using anything.',
          ],
        },
        {
          heading: '5. Availability',
          paragraphs: [
            'The site is provided “as is” and may be interrupted, changed or partly removed for maintenance, hosting reasons or otherwise. We try to keep it running, but do not guarantee that it will always be available or error-free.',
          ],
        },
        {
          heading: '6. Limitation of responsibility',
          paragraphs: [
            'To the extent permitted by law, we are not responsible for losses arising from the use of, or inability to use, the site, or from reliance on its content or external links.',
          ],
        },
        {
          heading: '7. Changes to these terms',
          paragraphs: [
            'These terms may change; updates will be published on this page with a revised date. If you do not agree with an update, you can stop using the site; continued use means you accept the updated terms.',
          ],
        },
      ],
      note: 'These terms cover the website only. Each work provides its own rules for use.',
    },
    copyright: {
      eyebrow: 'LEGAL',
      title: 'Copyright',
      lead: 'Unless stated otherwise, the pages, text, design and assets on this site are created and arranged by SixTT Studio; works and third-party content belong to their respective authors.',
      badge: 'Site notice',
      updated: 'Last updated: 2026-12-28',
      sections: [
        {
          heading: '1. What this covers',
          paragraphs: [
            'This notice covers the SixTT Studio website (sixtt.cn, Chinese and English pages): page design, interface styling, text, icons, screenshots, marks, the showcase site code and the overall arrangement of the content. Unless stated otherwise, copyright in these materials is reserved by SixTT Studio or the respective authors.',
            'Works shown on the site (such as the Jizhang app and the DIY Card web page) — their source code, names, icons and screenshots — belong to their respective authors. The terms for using a work are set by that work, and this notice does not change them.',
            'Third-party open-source software used by the site (such as Astro and its dependencies) is provided under its own open-source licenses and is not affected by this notice.',
          ],
        },
        {
          heading: '2. What you may do',
          items: [
            'Browse the site and share links to it.',
            'Quote a small amount of text or a screenshot for non-commercial purposes, with credit to “SixTT Studio” and a link back to the original page.',
            'For anything else — republishing, larger quotations, modifications, commercial use — please email us for written permission first.',
          ],
        },
        {
          heading: '3. Without permission, please do not',
          items: [
            'Copy, republish, mirror or bulk-scrape content from this site.',
            'Use the site’s design, copy, icons, screenshots or code in your own website, product, portfolio or for commercial purposes.',
            'Remove, cover or alter the site’s credits, watermarks or copyright notices.',
            'Use the site’s content to train or fine-tune AI models, or as material for similar purposes.',
          ],
        },
        {
          heading: '4. Works and third-party content',
          paragraphs: [
            'We welcome authors to submit their works for display; submitting or displaying a work does not change who owns it, and the rules for using it are set by the author’s own agreement.',
            'The site only showcases works; it does not change who owns them. If you are an author or rights holder and believe something shown here should be corrected or removed, email us and we will look into it.',
            'Third-party content belongs to its respective rights holders. Where a source is noted, please also follow the original rights holder’s requirements.',
          ],
        },
        {
          heading: '5. Permissions and contact',
          paragraphs: [
            'To republish, quote, collaborate or request any other permission, email us with the purpose and scope. Until written permission is granted, the limits in this notice still apply.',
          ],
        },
      ],
      note: 'This notice covers the SixTT Studio website itself. Works and third-party content have their own copyright and licenses, set by their respective authors or projects.',
    },
    detail: {
      back: 'Back to works',
      exampleNote: 'The download link is an example for now; it will be updated before launch.',
      metaPlatform: 'Platform',
      metaVersion: 'Version',
      metaSize: 'Size',
      metaPrice: 'Price',
      screenshotsKicker: 'Screenshots',
      screenshotsTitle: 'A look inside',
      screenshotsHint: 'Click a screenshot to enlarge.',
      featuresKicker: 'Features',
      featuresTitle: 'What it does',
      dataKicker: 'Data',
      dataTitle: 'Data & privacy',
      changelogKicker: 'Updates',
      changelogTitle: 'Recent versions',
      upcomingKicker: 'In the works',
      upcomingTitle: 'Still on the way.',
      upcomingText: "The intro, screenshots and live demo are being put together. Here's the spot for them.",
      upcomingItems: ['Intro & screenshots', 'Live demo', 'How to get it'],
      lightboxClose: 'Close',
      ctaTitle: 'Take a ledger home?',
      ctaText: 'The Android version is free to download, and it updates itself from inside the app.',
    },
    notFound: {
      title: 'This page wandered off.',
      text: "It may have moved, or it hasn't been written yet.",
      cta: 'Back home',
    },
  },
};

export function getCopy(lang: Lang) {
  return copy[lang];
}
