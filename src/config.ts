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
  // 社交链接（如更改 X handle，直接改这里即可全站生效）
  social: {
    xUrl: 'https://x.com/OneInchFurther',
    xHandle: '@OneInchFurther',
    youtubeUrl: '', // 后续开通 YouTube 频道后填入
    email: 'hi@oneinchfurther.com',
  },
  // Kit (原 ConvertKit) 免费 Newsletter 订阅表单配置：
  // 1. 登录 kit.com -> Audience growth -> Landing Pages & Forms -> Create new -> Form -> Inline
  // 2. 点 Publish，找到形如 https://app.kit.com/forms/1234567/subscriptions 中的数字 ID（例如 1234567）
  // 3. 把数字 ID 填到下面的 kitFormId，推送 GitHub 后全站订阅框即自动打通！
  newsletter: {
    kitFormId: '10266661',
    headline: '订阅「进一寸」邮件通讯',
    subheadline:
      '每周或每两周发一封，不追热点、不贩卖焦虑。只寄给你经得起时间检验的长文、实操复盘与跨语言一手思考。随时可一键退订。',
    buttonText: '免费订阅',
    placeholder: '输入你的常用邮箱',
  },
} as const;

export const SERIES_LIST = [
  '重新成为自己',
  '工程与AI实战',
  '和孩子一起成长',
  '信息与判断',
  '发刊与随笔',
] as const;
