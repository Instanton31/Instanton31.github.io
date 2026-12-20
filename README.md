# 王长昊 · Changhao Wang

个人学术主页静态站点（`https://instanton31.github.io`），采用纯原生 HTML / CSS / JavaScript + Canvas 手绘几何插图构建，无需任何构建工具或外部依赖，可直接部署到 GitHub Pages。

## 目录结构

```text
Instanton31.github.io/
├── index.html          # 主页入口与 SEO / Open Graph 元信息
├── blog.html           # 学术博客列表与 Markdown / LaTeX 文章阅读器
├── 404.html            # 自定义 404 页面
├── robots.txt          # 搜索引擎抓取配置
├── sitemap.xml         # 站点地图
├── .nojekyll           # 禁用 GitHub Pages 的 Jekyll 构建，加速直接部署
├── .gitignore          # 常见系统与编辑器忽略项
├── css/
│   ├── site.css        # 主站样式与响应式布局
│   └── blog.css        # 学术博客与公式排版样式
├── js/
│   ├── profile.js      # 个人中英文资料配置（日常更新只改这个文件即可）
│   ├── posts.js        # 学术博客文章目录配置
│   ├── draw.js         # 首页引力弯曲网格与研究兴趣 Canvas 几何插图
│   ├── site.js         # 主页渲染、中英切换与一键复制交互
│   └── blog.js         # Markdown + LaTeX 数学公式 + 脚注 + 目录渲染引擎
├── posts/
│   └── *.md            # Markdown 格式的学术博客与学习笔记
├── vendor/
│   ├── katex/          # 本地托管的 KaTeX 数学公式渲染库（含 WOFF2 字体）
│   └── marked/         # 本地托管的 Marked Markdown 解析库
└── assets/
    ├── orbit.svg       # 浏览器标签页图标（Favicon）
    └── portrait.jpg    # 个人照片
```

## 日常更新内容

- **修改文字、研究方向、开源项目、邮箱或链接**：编辑 `js/profile.js`，所有中英文文案均以 `['中文', 'English']` 成对维护（`emails[0]` 默认作为首屏邮件按钮的收件地址）。
- **启用个人简历（CV）按钮**：将简历文件放入 `assets/cv.pdf`，再在 `js/profile.js` 中将 `cv: ''` 改为 `cv: 'assets/cv.pdf'`，首页首屏会自动显示 `CV` 按钮。
- **发布新的学术博客文章**：
  1. 将 Markdown 文件放入 `posts/` 目录（支持标准 Markdown、表格、脚注 `[^1]` 与 LaTeX 行内 `$...$` / 行间 `$$...$$` 数学公式；配图可放 `assets/posts/`）；
  2. 在 `js/posts.js` 的 `posts` 数组顶部添加一条文章元信息即可，首页与博客页会自动更新。
- **更换个人照片**：替换 `assets/portrait.jpg`（或在 `js/profile.js` 中修改 `photo` 路径）；如需微调裁剪位置，可调整 `css/site.css` 中 `.photo img` 的 `object-position` 与 `transform`。

## 本地预览

在项目根目录启动任意静态文件服务器即可（例如 Python）：

```powershell
python -m http.server 8000
```

随后在浏览器打开 `http://localhost:8000`（默认英文版；中文版可直接访问 `http://localhost:8000/?lang=zh`）。

## 发布到 GitHub Pages

### 方式一：通过 GitHub Desktop 一键发布（推荐）

1. 在 GitHub Desktop 中打开本仓库（`Instanton31.github.io`）。
2. 点击顶部 **Publish repository**，确认仓库名为 **`Instanton31.github.io`**，**取消勾选** `Keep this code private`（GitHub Pages 个人主页需要 Public 仓库），点击发布即可。
3. 发布后等待约 1–2 分钟，即可访问 `https://instanton31.github.io/`（可在仓库 **Settings → Pages** 查看部署状态）。

### 方式二：通过命令行发布

```powershell
cd C:\Users\34982\Documents\GitHub\Instanton31.github.io
git remote add origin https://github.com/Instanton31/Instanton31.github.io.git
git push -u origin main
```
