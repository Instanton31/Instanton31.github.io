// 个人主页内容配置（中英文成对填写：[中文, English]）
// 日后更新个人简介、研究方向、简历、开源项目、联系方式或链接时，只需修改此文件。
const profile = {
  // 基本信息
  name: ['王长昊', 'Changhao Wang'],
  university: ['北京师范大学', 'Beijing Normal University'],
  universityURL: ['https://www.bnu.edu.cn/', 'https://english.bnu.edu.cn/'],
  school: ['物理与天文学院', 'School of Physics and Astronomy'],
  schoolURL: 'https://physics.bnu.edu.cn/',
  education: [
    '北京师范大学 · 物理学主修，数学辅修',
    'Beijing Normal University · Physics (Minor in Mathematics)'
  ],

  // 可选：简历 PDF 路径。放入 assets/cv.pdf 后改为 'assets/cv.pdf'，首页按钮栏会自动显示 CV 入口
  cv: '',

  // 研究方向卡片（首页“研究兴趣”栏依次展示，配以三幅手绘几何插图）
  researchAreas: [
    {
      title: ['数学物理', 'Mathematical Physics'],
      desc: ['几何拓扑 · 意象理论 · 纽结不变量', 'Geometric topology · Topos theory · Knot invariants']
    },
    {
      title: ['理论物理', 'Theoretical Physics'],
      desc: ['弯曲时空量子场论 · 超弦 · 规范场论', 'QFT in curved spacetime · Superstrings · Gauge theory']
    },
    {
      title: ['黑洞物理', 'Black Hole Physics'],
      desc: ['引力 · 黑洞理论与热力学', 'Gravity · Black hole theory & thermodynamics']
    }
  ],

  // 导师信息（study 中的 {teacher} 会自动替换为带链接的导师姓名）
  advisor: ['张宏宝教授', 'Prof. Hongbao Zhang'],
  advisorURL: 'https://hongbaozhang.wixsite.com/multiverse',

  // 联系方式（emails[0] 会作为首屏“给我发邮件 / Email me”按钮的默认收件邮箱）
  emails: ['202511998312@mail.bnu.edu.cn', 'changhaow31@gmail.com'],
  group: ['数学与物理交流群 · QQ', 'Math & Physics QQ Group ·'],
  groupNumber: '1127028237',

  // 社交与代码平台链接
  links: {
    github: 'https://github.com/Instanton31',
    zhihu: 'https://www.zhihu.com/people/pleut-33',
    bilibili: 'https://space.bilibili.com/324314803'
  },
  linkHandles: {
    github: '@Instanton31',
    zhihu: '瞬子instanton',
    bilibili: '瞬子instanton'
  },

  // 个人照片路径（相对于 index.html）
  photo: 'assets/portrait.jpg',

  // 首屏导语（{university}、{school}、{teacher} 会自动替换为对应链接）
  intro: [
    '我目前是一名就读于{university}\u2009{school}的本科生，主修物理学专业，辅修数学专业。',
    'I’m currently an undergraduate at the {school}, {university}, majoring in physics and minoring in mathematics.'
  ],
  study: [
    '我目前正在跟随{teacher}学习和研究黑洞物理。',
    'I’m studying and researching black hole physics under the guidance of {teacher}.'
  ],

  // “关于我”正文段落
  aboutNote: [
    '我在物理学与数学的交叉领域学习，日常用 LaTeX 与 Markdown 整理课程讲义、读书笔记与研究草稿，探索几何拓扑、规范场论与引力理论中的基础问题。',
    'Working at the intersection of physics and mathematics, I regularly maintain LaTeX and Markdown lecture notes, reading dossiers, and working drafts spanning geometry, gauge theory, and gravity.'
  ],
  philosophy: [
    '在数学与物理之外，我也喜欢阅读哲学，主要对于德国古典哲学和现象学感兴趣。',
    'Outside mathematics and physics, I also enjoy reading philosophy, with a particular interest in classical German philosophy and phenomenology.'
  ],

  // “研究兴趣”板块导语
  interests: [
    '我对数学物理和理论物理感兴趣，关注的领域包括几何拓扑、意象理论、弯曲时空量子场论、超弦、引力和黑洞理论。',
    'My interests in mathematical and theoretical physics include geometric topology, topos theory, quantum field theory in curved spacetime, superstrings, gravity, and black hole theory.'
  ],

  // 开源笔记与研究草稿（展示在首页“博客与笔记”板块下方）
  projects: [
    {
      name: 'fox-trapezoidal-conjecture',
      url: 'https://github.com/Instanton31/fox-trapezoidal-conjecture',
      meta: ['研究草稿 · Python', 'Working Drafts · Python'],
      desc: [
        '关于交替纽结 Fox 梯形猜想与 Hirasawa–Murasugi 符号差界的研究草稿（114 页）及精确算术 Python 验证脚本。',
        'Working drafts (114 pp.) and exact-arithmetic Python scripts investigating Fox’s trapezoidal conjecture and the Hirasawa–Murasugi signature bound for alternating knots and links.'
      ]
    },
    {
      name: 'Mathematical-Physics-Notes',
      url: 'https://github.com/Instanton31/Mathematical-Physics-Notes',
      meta: ['LaTeX · PDF · Markdown', 'LaTeX · PDF · Markdown'],
      desc: [
        '在北师大修读期间持续整理的数学与物理课程笔记及实验报告，涵盖线性代数、抽象代数、范畴论、纤维丛、旋量分析与低维拓扑等。',
        'Ongoing collection of LaTeX/PDF/Markdown lecture notes and physics lab reports from BNU, covering algebra, category theory, fiber bundles, spinors, and low-dimensional topology.'
      ]
    },
    {
      name: 'wald-qftcs-latex',
      url: 'https://github.com/Instanton31/wald-qftcs-latex',
      meta: ['XeLaTeX · TikZ', 'XeLaTeX · TikZ'],
      desc: [
        '面向 Wald《弯曲时空量子场论》的 XeLaTeX 排版工作区、自动化转换脚本与矢量 TikZ 时空图。',
        'XeLaTeX typesetting workspace, conversion scripts, and vector TikZ spacetime diagrams for Wald’s Quantum Field Theory in Curved Spacetime.'
      ]
    }
  ]
};
