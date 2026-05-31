import type { CVProfile } from '../types/cv'

const PORTFOLIO_PAGES_BASE = '/portfolio/assistant-robotic-arm-system/pages'

export const mockCVProfile: CVProfile = {
  avatar_url:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
  name: '丁明慧',
  title: '艺术留学导师 · 产品与设计',
  email: 'mentor@example.com',
  phone: '138-0000-0000',
  location: '上海',
  summary:
    '伦敦艺术大学坎伯韦尔设计专业背景，曾任职腾讯旗下潮流品牌产品设计师。六年艺术留学辅导经验，擅长作品集规划、院校申请与面试辅导，帮助多名学生录取全球 TOP 艺术院校。',
  basics: {
    school: '伦敦艺术大学·坎伯韦尔',
    major: '设计与制造',
    teaching_years: '6 年+',
    languages: '中文 / 英文',
  },
  education: [
    {
      period: '2012—2016',
      title: '伦敦艺术大学 坎伯韦尔',
      subtitle: '设计与制造 本科',
      description: '毕业作品获学院优秀毕业设计提名。',
    },
    {
      period: '2016—2017',
      title: '中央圣马丁艺术学院',
      subtitle: '短期研修 · 时尚产品',
    },
  ],
  work_experience: [
    {
      period: '2018—2021',
      title: '腾讯旗下潮流品牌',
      subtitle: '产品设计师',
      bullets: ['潮流服饰与周边产品设计全流程', '品牌联名系列视觉与包装系统'],
    },
    {
      period: '2021—至今',
      title: '斯芬克国际艺术教育',
      subtitle: '艺术留学导师',
      bullets: ['一对一作品集与申请规划辅导', '学生录取帕森斯、皇家艺术学院等'],
    },
  ],
  projects: [
    {
      period: '2022',
      title: '潮流品牌系列产品线',
      subtitle: '概念—量产全案',
      bullets: ['产品线规划与 CMF 定义', '量产工艺跟进与品控验收'],
    },
    {
      period: '2024',
      title: '服装设计录取辅导',
      subtitle: '帕森斯录取案例',
      bullets: ['作品集叙事结构与视觉统一', '面试模拟与院校匹配策略'],
    },
  ],
  admitted_schools: [
    {
      name: '帕森斯设计',
      abbr: 'Parsons',
      logo_url:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/The_New_School_logo.svg/120px-The_New_School_logo.svg.png',
    },
    {
      name: '皇家艺术学院',
      abbr: 'RCA',
      logo_url:
        'https://upload.wikimedia.org/wikipedia/en/thumb/8/8a/Royal_College_of_Art_logo.svg/120px-Royal_College_of_Art_logo.svg.png',
    },
    {
      name: '中央圣马丁',
      abbr: 'CSM',
      logo_url:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/University_of_the_Arts_London_logo.svg/120px-University_of_the_Arts_London_logo.svg.png',
    },
    {
      name: '伦敦时装学院',
      abbr: 'LCF',
      logo_url:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/University_of_the_Arts_London_logo.svg/120px-University_of_the_Arts_London_logo.svg.png',
    },
    {
      name: '普瑞特学院',
      abbr: 'Pratt',
      logo_url:
        'https://upload.wikimedia.org/wikipedia/en/thumb/4/4e/Pratt_Institute_logo.svg/120px-Pratt_Institute_logo.svg.png',
    },
    {
      name: '格拉斯哥艺术',
      abbr: 'GSA',
      logo_url:
        'https://upload.wikimedia.org/wikipedia/en/thumb/5/5a/The_Glasgow_School_of_Art_logo.svg/120px-The_Glasgow_School_of_Art_logo.svg.png',
    },
  ],
  portfolio: [
    {
      title: 'Assistant Robotic Arm System',
      description: '产品设计 · 交互系统',
      file_url: '/portfolio/assistant-robotic-arm-system.pdf',
      pages: Array.from(
        { length: 10 },
        (_, i) => `${PORTFOLIO_PAGES_BASE}/page-${String(i + 1).padStart(2, '0')}.jpg`,
      ),
    },
  ],
}
