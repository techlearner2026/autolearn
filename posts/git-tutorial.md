---
title: "从零开始学习 Git：30分钟快速入门"
date: "2025-03-14"
description: "Git版本控制入门教程，涵盖基础命令、工作流程和最佳实践。"
tags: ["Git", "版本控制", "开发工具"]
excerpt: "学习Git不必复杂，这篇文章用最简单的方式让你30分钟掌握Git核心功能，包括初始化仓库、提交更改、分支管理和远程协作。"
---

## 什么是 Git？

Git是一个分布式版本控制系统，用于跟踪文件变化。它最初由LinuxTorvalds创建，现在是全球最流行的版本控制工具。

## 为什么要用 Git？

- **版本历史**：记录每次修改，随时回滚
- **团队协作**：多人同时工作，自动合并
- **备份**：代码存储在远程仓库，不怕丢失
- **分支管理**：轻松创建实验性分支

## 安装 Git

### Windows/macOS

访问 https://git-scm.com/downloads 下载安装包，按默认选项安装即可。

### Linux (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install git
```

## 基础配置

安装后首先设置你的身份信息：

```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"
```

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `git init` | 初始化新仓库 |
| `git clone <url>` | 下载远程仓库 |
| `git add <file>` | 添加文件到暂存区 |
| `git commit -m "消息"` | 提交更改 |
| `git push` | 上传到远程仓库 |
| `git pull` | 下载并合并远程更改 |
| `git branch` | 查看分支 |
| `git checkout -b <name>` | 创建并切换分支 |

## 完整工作流程示例

1. **克隆项目**
   ```bash
   git clone https://github.com/username/repo.git
   cd repo
   ```

2. **创建功能分支**
   ```bash
   git checkout -b feature/new-feature
   ```

3. **修改文件并提交**
   ```bash
   # 修改代码...
   git add .
   git commit -m "添加新功能"
   ```

4. **推送分支**
   ```bash
   git push origin feature/new-feature
   ```

5. **合并到主分支**（在GitHub/GitLab上创建PR）

## 实用技巧

- 使用 `.gitignore` 文件忽略不需要版本控制的文件（如node_modules、.env）
- 提交信息要清晰，如 "修复登录页面的样式问题"
- 经常拉取最新代码，避免冲突

## 下一步

掌握这些基础后，你可以学习：
-  rebase 与 merge 的区别
-  cherry-pick 选择性提交
-  stash 临时保存工作

**实践是最好的老师！** 现在就找个项目试试吧。
