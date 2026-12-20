// 学术博客文章目录（按发布时间倒序排列）
// 新增文章步骤：
// 1. 将 Markdown 文件放入 posts/ 目录（支持标准 Markdown、GFM 表格、脚注与 LaTeX 数学公式）
// 2. 在下方 posts 数组顶部添加一条记录即可
const posts = [
  {
    slug: 'low-dimensional-topology',
    file: 'posts/low-dimensional-topology.md',
    date: '2026-12-21',
    lang: 'en',
    title: [
      '低维拓扑笔记',
      'Notes on Low-Dimensional Topology'
    ],
    summary: [
      '系统梳理低维拓扑中的量子不变量：从纽结图、Reidemeister 移动与辫群出发，介绍 Jones 多项式的 von Neumann 代数与 Kauffman 括号构造、(1+1) 维 TQFT 与交换 Frobenius 代数等价性、Khovanov 同调范畴化，以及量子群 U_q(sl_2) 的表示理论。',
      'Comprehensive notes on quantum invariants in low-dimensional topology: link diagrams, braid groups, the Jones polynomial via von Neumann algebras and the Kauffman bracket, (1+1)D TQFTs and Frobenius algebras, Khovanov homology, and the quantum group U_q(sl_2).'
    ],
    tags: [
      ['数学物理', 'Mathematical Physics'],
      ['低维拓扑', 'Low-Dimensional Topology'],
      ['拓扑量子场论', 'TQFT']
    ]
  },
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
  },
  {
    slug: 'spinor-notes',
    file: 'posts/spinor-notes.md',
    date: '2026-12-21',
    lang: 'zh',
    title: [
      '旋量笔记',
      'Notes on Spinor Analysis'
    ],
    summary: [
      '从共轭空间与二维复旋量空间出发，构造 Minkowski 时空、类光旗帜与 SL(2,C) 二重覆叠，讨论二阶张量的旋量分解、Hermitian 内积结构，以及弯曲时空中的自旋结构、自旋联络与旋量型张量场的协变导数。',
      'From conjugate vector spaces, Minkowski spacetime, null flags, and the SL(2,C) double cover to rank-2 spinor decompositions, Hermitian structures, spin structures, spin connections, and covariant derivatives of spinor-tensor fields in curved spacetime.'
    ],
    tags: [
      ['数学物理', 'Mathematical Physics'],
      ['旋量分析', 'Spinor Analysis'],
      ['广义相对论', 'General Relativity']
    ]
  },
  {
    slug: 'category-theory',
    file: 'posts/category-theory.md',
    date: '2026-09-06',
    lang: 'zh',
    title: [
      '范畴论笔记',
      'Notes on Category Theory'
    ],
    summary: [
      '涵盖 Grothendieck 宇宙、函子与自然变换、Yoneda 引理、伴随函子、极限与余极限（积、等化子、拉回、推出）、加法与阿贝尔范畴、链复形同调、投射/内射对象及正合列分裂等基础专题，配 31 幅 TikZ 交换图。',
      'Foundational notes covering Grothendieck universes, functors and natural transformations, the Yoneda lemma, adjunctions, limits and colimits, abelian categories, homological algebra, and split exact sequences — illustrated with 31 TikZ commutative diagrams.'
    ],
    tags: [
      ['范畴论', 'Category Theory'],
      ['同调代数', 'Homological Algebra'],
      ['数学物理', 'Mathematical Physics']
    ]
  }
];
