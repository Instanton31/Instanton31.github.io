// 学术博客文章目录（按发布时间倒序排列）
// 新增文章步骤：
// 1. 将 Markdown 文件放入 posts/ 目录（支持标准 Markdown、GFM 表格、脚注与 LaTeX 数学公式）
// 2. 在下方 posts 数组顶部添加一条记录即可
const posts = [
  {
    slug: 'path-integrals-and-tqft',
    file: 'posts/path-integrals-and-tqft.md',
    date: '2026-12-21',
    lang: 'zh',
    title: [
      '路径积分与拓扑量子场论简介',
      'A Brief Introduction to Path Integrals and Topological Quantum Field Theory'
    ],
    summary: [
      '从最小作用量原理与量子力学路径积分出发，过渡到量子场论与三维陈-西蒙斯拓扑量子场论，介绍 TQFT 函子视角并由威尔逊圈推导纽结的琼斯多项式拆接关系。',
      'From the principle of least action and Feynman path integrals in quantum mechanics and QFT to 3D Chern–Simons theory as a TQFT functor, deriving the Jones polynomial skein relation via Wilson loops.'
    ],
    tags: [
      ['数学物理', 'Mathematical Physics'],
      ['路径积分', 'Path Integrals'],
      ['拓扑量子场论', 'TQFT']
    ]
  }
];
