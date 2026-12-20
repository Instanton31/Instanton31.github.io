// 个人主页内容配置（中英文成对填写：[中文, English]）
// 日后更新个人简介、论文发表、联系方式或链接时，只需修改此文件。
const profile = {
  // 基本信息
  name: ['王长昊', 'Changhao Wang'],
  university: ['北京师范大学', 'Beijing Normal University'],
  universityURL: ['https://www.bnu.edu.cn/', 'https://english.bnu.edu.cn/'],
  school: ['物理与天文学院', 'School of Physics and Astronomy'],
  schoolURL: 'https://physics.bnu.edu.cn/',

  // 研究方向卡片（首页“研究兴趣”栏依次展示 fields + topic）
  fields: [
    ['数学物理', 'Mathematical Physics'],
    ['理论物理', 'Theoretical Physics']
  ],
  topic: ['黑洞物理', 'Black Hole Physics'],

  // 导师信息（study 中的 {teacher} 会自动替换为带链接的导师姓名）
  advisor: ['张宏宝教授', 'Prof. Hongbao Zhang'],
  advisorURL: 'https://hongbaozhang.wixsite.com/multiverse',

  // 联系方式
  emails: ['202511998312@mail.bnu.edu.cn', 'changhaow31@gmail.com'],
  group: ['数学与物理交流群 · QQ', 'Math and physics discussion group · QQ'],
  groupNumber: '1127028237',

  // 社交与代码平台链接
  links: {
    github: 'https://github.com/Instanton31',
    zhihu: 'https://www.zhihu.com/people/pleut-33',
    bilibili: 'https://space.bilibili.com/324314803'
  },

  // 个人照片路径（相对于 index.html）
  photo: 'assets/portrait.jpg',

  // 首页与“关于我”正文段落（{university}、{school}、{teacher} 会自动替换为对应链接）
  intro: [
    '我目前是一名就读于{university}\u2009{school}的本科生，主修物理学专业，辅修数学专业。',
    'I’m currently an undergraduate at the {school}, {university}, majoring in physics and minoring in mathematics.'
  ],
  study: [
    '我目前正在跟随{teacher}学习和研究黑洞物理。',
    'I’m studying and researching black hole physics under the guidance of {teacher}.'
  ],
  interests: [
    '我对数学物理和理论物理感兴趣，关注的领域包括几何拓扑、意象理论、弯曲时空量子场论、超弦、引力和黑洞理论。',
    'My interests in mathematical and theoretical physics include geometric topology, topos theory, quantum field theory in curved spacetime, superstrings, gravity, and black hole theory.'
  ],
  philosophy: [
    '在数学与物理之外，我也喜欢阅读哲学，主要对于德国古典哲学和现象学感兴趣。',
    'Outside mathematics and physics, I also enjoy reading philosophy, with a particular interest in classical German philosophy and phenomenology.'
  ],
  publicationStatus: [
    '目前尚未发表论文。',
    'I have no publications yet.'
  ],
  handles: [
    '我的 GitHub 用户名是 Instanton31，在知乎和哔哩哔哩使用「瞬子instanton」这个名字。',
    'I use Instanton31 on GitHub and 瞬子instanton on both Zhihu and Bilibili.'
  ]
};
