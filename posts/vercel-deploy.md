---
title: "如何用Vercel免费部署Next.js网站（完整教程）"
date: "2025-03-14"
description: "详细讲解如何使用Vercel免费托管Next.js应用，包括Git连接、自动部署、域名配置等。"
tags: ["Vercel", "Next.js", "部署", "免费托管"]
excerpt: "Vercel是Next.js的官方托管平台，提供全球CDN、自动SSL、免费额度。本教程手把手教你如何将Next.js项目部署到Vercel，5分钟完成上线。"
---

## 为什么选择 Vercel？

Vercel 的优势：
- ✅ **完全免费**（每月100GB带宽）
- ✅ **全球CDN**（访问速度快）
- ✅ **自动HTTPS**（SSL证书自动续期）
- ✅ **Git集成**（push自动部署）
- ✅ **无缝Next.js支持**（官方开发）

---

## 准备工作

1. **GitHub账号**（用于代码托管）
2. **Vercel账号**（用GitHub登录）
3. **Next.js项目**（我们已创建）

---

## 部署步骤

### 步骤1：推送代码到GitHub

在项目根目录：

```bash
# 初始化Git仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit"

# 创建GitHub仓库（在github.com上）
# 仓库名：autolearn

# 关联远程仓库
git remote add origin https://github.com/你的用户名/autolearn.git

# 推送到GitHub
git push -u origin main
```

### 步骤2：导入Vercel

1. 访问 https://vercel.com
2. 点击 "Add New" → "Project"
3. 选择 "Import Project" → 选择你的GitHub仓库
4. Vercel自动检测为Next.js项目
5. 点击 "Deploy"

### 步骤3：等待部署完成

- Vercel会自动安装依赖、构建、部署
- 通常1-2分钟完成
- 获得临时域名：`autolearn.vercel.app`

### 步骤4：配置自定义域名（可选）

如果买了域名（如 autolearn.tech）：
1. 进入项目 Dashboard → Settings → Domains
2. 添加域名 `autolearn.tech`
3. Vercel提供DNS配置值（CNAME或A记录）
4. 在域名注册商添加这些记录
5. 自动配置SSL证书

---

## 环境变量配置

在Vercel项目设置中添加：

```
# 如果需要API密钥
OPENAI_API_KEY=your_key_here
```

Vercel会自动注入到`process.env`。

---

## 自动部署

之后每次推送代码：
```bash
git add .
git commit -m "更新内容"
git push
```

Vercel会自动检测、构建、部署，无需手动操作。

---

## 监控与分析

- **Vercel Analytics**：内置访问统计
- **Google Analytics**：添加GA代码到`layout.js`
- **UptimeRobot**：免费监控网站可用性

---

## 常见问题

**Q: 部署失败怎么办？**
A: 查看Vercel的构建日志，通常是依赖问题或代码错误。

**Q: 如何回滚到之前的版本？**
A: 在Vercel Dashboard的Deployments页面，可以查看历史并回滚。

**Q: 带宽超限了怎么办？**
A: 免费版每月100GB，如果不够可以升级到Pro（$20/月）或多站点。

---

## 总结

Vercel是最适合Next.js的托管平台，配置简单、性能优秀、成本为零。对于初创项目来说，这是最佳选择。

**现在就部署你的网站吧！**
