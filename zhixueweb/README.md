# 知学刷题平台 · 官方网站

知学刷题平台官网是一个纯静态的介绍型网站，用来介绍刷题平台的功能和使用方法。官网本身不包含题目和图片，配色、字体和卡片风格参考刷题平台（`3/` 目录）。

- 官网地址：`https://d3011kw.github.io/zhixue/`
- 刷题平台地址：`https://d3011kw.github.io/zhixueshuati/`

## 一、目录结构

```
zhixueweb/
├── index.html            首页（组长）
├── features.html         核心功能（组员 A）
├── guide.html            使用指南（组员 B）
├── about.html            关于我们（组员 C）
├── css/
│   ├── common.css        公共样式：重置、导航、按钮、卡片、列表、页脚
│   ├── home.css          首页样式
│   ├── features.css      核心功能页样式
│   ├── guide.css         使用指南页样式
│   └── about.css         关于我们页样式
├── js/
│   ├── common.js         公共脚本：移动端菜单、页脚年份
│   ├── home.js           首页脚本：回到顶部按钮
│   ├── features.js       核心功能页脚本：功能卡片展开说明
│   ├── guide.js          使用指南页脚本：常见问题展开收起
│   └── about.js          关于我们页脚本：成员职责展开
└── README.md
```

每个页面都由单独的 HTML、CSS、JS 文件组成，公共部分放在 `common.css` 和 `common.js` 中。

## 二、页面与分工

| 页面 | 文件 | 负责人 | 主要内容 |
| --- | --- | --- | --- |
| 首页 | `index.html` + `home.css` + `home.js` | 组长 | 首屏介绍、平台特点、主要功能、覆盖科目、底部按钮、页脚；滚动后显示「回到顶部」 |
| 核心功能 | `features.html` + `features.css` + `features.js` | 组员 A | 四种练习模式（可展开说明）、题型与判分规则、错题本与学习统计、本地存储 |
| 使用指南 | `guide.html` + `guide.css` + `guide.js` | 组员 B | 三步开始使用、常见问题（点击展开 / 收起） |
| 关于我们 | `about.html` + `about.css` + `about.js` | 组员 C | 项目简介、团队分工（可展开职责） |

## 三、链接约定

- 站内所有链接、样式、脚本都使用相对路径（如 `features.html`、`css/common.css`），没有 `/` 开头的绝对路径。
- 「开始刷题」入口使用同级相对路径 `../zhixueshuati/`。官网仓库名为 `zhixue`，刷题平台仓库名为 `zhixueshuati`，都在 `https://d3011kw.github.io/` 下，部署后会自动跳转到 `https://d3011kw.github.io/zhixueshuati/`。
- 本地直接打开 `index.html` 时，站内页面可以正常跳转；`../zhixueshuati/` 需要本地同级目录中存在 `zhixueshuati` 文件夹。

## 四、打开与部署

- 直接双击 `index.html` 即可在浏览器中浏览。
- 也可以用本地服务器预览：在 `zhixueweb` 目录执行 `python -m http.server 8000`，然后访问 `http://localhost:8000/`。
- 部署到 GitHub Pages：新建仓库 `zhixue`，把 `zhixueweb` 里的全部文件推送到 `main` 分支，在仓库 `Settings → Pages` 中选择 `Deploy from a branch`、`main` 分支、`/ (root)` 目录。

## 五、样式说明

- **配色**：与刷题平台一致——背景暖白 `#f6f5f1`、卡片白色 `#ffffff`、边框 `#e4e1da`、正文 `#1f2330`、次要文字 `#6b6e76`、主色蓝 `#2448b8`。
- **字体**：正文使用 `PingFang SC`、`Microsoft YaHei` 和系统无衬线字体；标题和品牌字使用宋体风格（`Noto Serif SC`、`Songti SC`、`SimSun`），不加载在线字体。
- **布局**：内容居中，最大宽度 920px；以白色卡片和分隔线列表组织内容，不使用图片、渐变动画和复杂装饰。
- **移动端**：屏幕宽度小于 760px 时，导航折叠为「菜单」按钮，卡片改为单列排列。

## 六、说明

- 官网只做平台介绍，不提供题目、题库或考试内容；需要练习时点击「开始刷题」前往刷题平台。
- 官网不收集任何用户数据，不加载第三方统计脚本。