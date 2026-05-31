/**
 * 永久不变的文案与站点配置（不来自 Supabase）
 * 页面区块标题、咨询说明、导航品牌等写死在此
 */
export const SITE_COPY = {
  brand: '师资团队',
  nav: {
    mentors: '导师团队',
  },
  mentorsList: {
    pageTitle: '师资团队',
    pageSubtitle: '专业导师，助力艺术留学',
    previewPlaceholder: '将鼠标移至右侧导师，预览详细信息',
    previewPlaceholderMobile: '点击右侧导师查看详情',
    schoolLabel: '院校',
    majorLabel: '专业',
    highlightLabel: '主要成就',
    learnMore: '了解 TA',
    askMentor: '向 TA 提问',
    empty: '暂无已发布导师',
    gridAria: '导师列表，共十二格',
  },
  mentorDetail: {
    askMentor: '向 TA 提问',
    sectionBio: '导师简介',
    sectionSchools: '学生录取院校',
    sectionInsight: '专业解读',
    sectionBooks: '推荐书目',
    notFound: '未找到该导师',
    backToList: '返回列表',
  },
  consultation: {
    title: '在线咨询',
    subtitle: '专业顾问为您服务，不会打扰导师本人',
    note: '提交后，咨询顾问将与您联系并了解意向导师与需求。',
    submit: '提交咨询',
    success: '已提交，顾问将尽快与您联系。',
    aboutTitle: '关于我们',
    aboutBody:
      '专注艺术留学辅导，提供作品集、规划与申请支持。咨询由专属顾问团队接待。',
    hotline: '咨询热线：400-000-0000',
    fabLabel: '在线咨询',
  },
  admin: {
    title: '导师管理',
    loginTitle: '管理后台登录',
  },
} as const

export const GRID_PAGE_SIZE = 12
