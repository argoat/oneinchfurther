export const SITE = {
  name: '进一寸',
  enName: 'OneInchFurther',
  title: '进一寸 · OneInchFurther',
  tagline: '怕什么真理无穷，进一寸有一寸的欢喜。',
  description:
    '保持好奇心，把创造力落进真实内容里。少谈宏大叙事，聊具体问题的实测与思考：自我重建、陪孩子一起成长、信息判断与 AI 实践。',
  url: 'https://oneinchfurther.com',
  avatar: '/avatar.jpg',
  author: '进一寸',
  social: {
    xUrl: 'https://x.com/OneInchFurther',
    xHandle: '@OneInchFurther',
    youtubeUrl: '',
    email: 'hi@oneinchfurther.com',
  },
  newsletter: {
    kitFormId: '10266661',
    headline: '订阅「进一寸」邮件通讯',
    subheadline:
      '每周或每两周发一封，不追热点、不贩卖焦虑。只寄给你经得起时间检验的长文、实操复盘与跨语言一手思考。随时可一键退订。',
    buttonText: '免费订阅',
    placeholder: '输入你的常用邮箱',
  },
  // 访问量与读者来源统计（任选其一或同时开启，留空则不加载）：
  // 1. Cloudflare Web Analytics：可在 Cloudflare 后台一键开启自动注入（无需填这里），或填入 Beacon Token
  // 2. Umami Cloud (https://cloud.umami.is 免费 10万事件/月)：注册添加 oneinchfurther.com 后把 Website ID 填进 umamiWebsiteId
  analytics: {
    umamiWebsiteId: 'f9cf00bf-7665-4392-ab07-dda4568a175e',
    umamiSrc: 'https://cloud.umami.is/script.js',
    cloudflareBeaconToken: '',
  },
} as const;

export interface SeriesInfo {
  slug: string;
  name: string;
  tagline: string;
  description: string;
}

export const SERIES_META: SeriesInfo[] = [
  {
    slug: 'become-yourself',
    name: '重新成为自己',
    tagline: '身份觉醒 · 能力重建 · 生活重构',
    description:
      '从习惯等待标准答案，到建立个体自觉、重新理解工作、信息与选择，一步步设计自己愿意长期过的生活。',
  },
  {
    slug: 'growing-with-kids',
    name: '和孩子一起成长',
    tagline: '平等 · 尊重 · 好奇心与陪伴',
    description:
      '以尊重、独立与自由为底色，陪伴孩子在日常中认识自己，一起用好奇心和 AI 学语言、探索世界。',
  },
  {
    slug: 'engineering-and-ai',
    name: '工程与AI实战',
    tagline: '证据意识 · 动手落地 · 解决具体问题',
    description:
      '少谈抽象焦虑，用工程思维和 AI 工具解决真实生活与工作难题，在一次次小实验里获得笃定感。',
  },
  {
    slug: 'information-garden',
    name: '自建信息花园',
    tagline: '走出内外茧房 · 一手信源 · RSS 与独立视野',
    description:
      '越过内外双重信息茧房与算法喧嚣，分享如何筛选高价值英文与人文信源、驯化推荐流，并用独立博客与 RSS 搭建滋养自己的信息生态。',
  },
  {
    slug: 'essays',
    name: '发刊与随笔',
    tagline: '起点 · 日常观察 · 跨主题记录',
    description:
      '关于「进一寸」的初心、阅读札记与未归入固定专栏的思考切片。',
  },
];

export const SERIES_LIST = SERIES_META.map((s) => s.name);

export function getSeriesByName(name: string): SeriesInfo | undefined {
  return SERIES_META.find((s) => s.name === name);
}

export function getSeriesBySlug(slug: string): SeriesInfo | undefined {
  return SERIES_META.find((s) => s.slug === slug);
}
