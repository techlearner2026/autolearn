# AutoLearn - 自动技术教程站

## 项目简介

AutoLearn 是一个自动化生成技术教程的网站，使用 Next.js 构建，部署在 Vercel 免费托管平台。

**技术栈：**
- Next.js 14 (App Router)
- Tailwind CSS
- TypeScript
- Markdown 文章存储

## 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/yourusername/autolearn.git
cd autolearn
```

### 2. 安装依赖

```bash
npm install
```

### 3. 本地运行

```bash
npm run dev
```

打开 http://localhost:3000 查看网站。

### 4. 构建生产版本

```bash
npm run build
npm start
```

## 内容管理

### 添加新文章

在 `posts/` 目录下创建新的 Markdown 文件，包含 frontmatter：

```markdown
---
title: "文章标题"
date: "2025-03-14"
description: "文章描述"
tags: ["标签1", "标签2"]
excerpt: "简短摘要"
---

这里是文章正文，使用 Markdown 格式。
```

### Frontmatter 字段说明

- `title`: 文章标题（必须）
- `date`: 发布日期（必须，格式：YYYY-MM-DD）
- `description`: 文章描述（用于SEO）
- `tags`: 标签数组（用于分类）
- `excerpt`: 简短摘要（首页显示）

## 部署到 Vercel

1. Fork 本仓库到你的 GitHub
2. 访问 https://vercel.com
3. 点击 "Add New" → "Project"
4. 选择你的仓库
5. 点击 "Deploy"

部署完成后，你会获得一个 `your-project.vercel.app` 域名。

### 绑定自定义域名（可选）

1. 在 Vercel 项目设置 → Domains 添加域名
2. 在域名注册商添加 DNS 记录（CNAME 或 A 记录）
3. Vercel 自动配置 SSL 证书

## 自动化内容生成

项目包含自动化脚本（待完善）：
- 自动选题（趋势分析）
- AI 生成文章（GPT-4）
- 自动配图（DALL-E 3）
- 质量审核
- 自动发布

## Google AdSense 集成

1. 申请 AdSense 账号（https://adsense.google.com）
2. 在 `app/layout.js` 中添加 AdSense 代码
3. 在页面中插入广告位组件
4. 等待审核（通常1-3周）

## 项目结构

```
auto-earn-site/
├── app/
│   ├── layout.js          # 根布局
│   ├── page.js            # 首页
│   ├── blog/[slug]/page.js  # 文章详情页
│   ├── tags/page.js       # 标签页
│   ├── tags/[tag]/page.js # 单个标签页
│   ├── about/page.js      # 关于页
│   └── globals.css        # 全局样式
├── lib/
│   ├── posts.js           # 文章数据处理
│   └── utils.js           # 工具函数
├── posts/                 # Markdown文章目录
│   ├── git-tutorial.md
│   ├── vscode-tips.md
│   ├── python-basics.md
│   └── ...
├── package.json
├── next.config.js
└── README.md
```

## 自定义样式

样式使用 Tailwind CSS，修改 `app/globals.css`。

## 性能优化

- 图片使用 Next.js Image 组件（或使用 Cloudinary）
- 代码分割自动处理
- 静态生成（SSG）确保快速加载

## 监控与分析

- Vercel Analytics（内置）
- Google Analytics（可添加）
- UptimeRobot（免费监控）

## 贡献

欢迎提交 Issue 和 Pull Request。

## 许可证

MIT License

---

**开始赚钱吧！** 🚀

有任何问题，查看项目文档或联系：380733676@qq.com
