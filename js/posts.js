// 学术博客文章目录（按发布时间倒序排列）
// 新增文章步骤：
// 1. 将 Markdown 文件放入 posts/ 目录（支持标准 Markdown、GFM 表格、脚注与 LaTeX 数学公式）
// 2. 在下方 posts 数组顶部添加一条记录即可
const posts = [
  {
    slug: 'spinors-in-curved-spacetime',
    file: 'posts/spinors-in-curved-spacetime.md',
    date: '2026-12-21',
    lang: 'zh',
    title: [
      '第四章　弯曲时空中的旋量场',
      'Chapter 4: Spinor Fields in Curved Spacetime'
    ],
    summary: [
      '从自旋结构与旋量型张量丛的定义出发，沿二重覆叠拉回 Levi-Civita 联络构造自旋联络，推导任意 (k,l;k\',l\') 型旋量型张量场的协变导数并证明若干基本性质。',
      'Spin structures, spinor-tensor bundles, the spin connection pulled back from the Levi-Civita connection along the double cover, and covariant derivatives of general (k,l;k\',l\') spinor-tensor fields.'
    ],
    tags: [
      ['数学物理', 'Mathematical Physics'],
      ['旋量分析', 'Spinor Analysis'],
      ['广义相对论', 'General Relativity']
    ]
  }
];
