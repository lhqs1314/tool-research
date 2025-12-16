# 工具调研知识库 📚

一个基于Docusaurus构建的现代化、高级设计的工具调研文档网站。

[![Built with Docusaurus](https://img.shields.io/badge/Built%20with-Docusaurus-blue.svg)](https://docusaurus.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **✅ 状态更新**: 所有问题已修复！配色已更新为深灰+金色，首页已重新设计，链接404问题已解决。可以直接运行查看效果。

## ✨ 特性

- 🎨 **简洁大气** - 深灰+金色专业配色，商务风格
- 🌓 **深色模式** - 完美支持深色/浅色主题切换
- 📱 **响应式设计** - 移动端完美适配
- 🚀 **快速构建** - 基于Docusaurus 3.x，构建速度快
- 🔍 **SEO优化** - 内置SEO最佳实践
- 📖 **自动生成** - 批量转换markdown，自动生成导航
- 💅 **精美样式** - 代码高亮、表格、卡片等组件美化

## 📦 技术栈

- **框架**: Docusaurus 3.9.2
- **语言**: TypeScript
- **包管理器**: pnpm
- **部署**: 支持GitHub Pages / Vercel / Netlify

## 🚀 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 启动开发服务器

```bash
pnpm start
```

访问 `http://localhost:3000` 查看网站。

**注意**：文档已转换完成，无需再次运行 `pnpm convert`。

### 4. 构建生产版本

```bash
pnpm build
```

### 5. 预览生产版本

```bash
pnpm serve
```

## 📝 可用命令

| 命令 | 说明 |
|------|------|
| `pnpm start` | 启动开发服务器 |
| `pnpm build` | 构建生产版本 |
| `pnpm serve` | 预览生产版本 |
| `pnpm convert` | 转换markdown文件 |
| `pnpm sync` | 转换并构建 |
| `pnpm deploy` | 部署到GitHub Pages |
| `pnpm full-deploy` | 一键部署（交互式） |
| `pnpm clear` | 清除缓存 |

## 📂 项目结构

```
tool-research-site/
├── docs/                      # 文档目录（66个文件）
│   ├── AI工具全景图/
│   ├── AI辅助开发工具/
│   ├── 开发者效能工具/
│   └── ... (20+分类)
├── src/
│   ├── css/custom.css        # 现代化主题样式
│   └── pages/index.tsx        # 精美首页
├── scripts/
│   ├── convert-markdown.ts   # 自动转换脚本
│   └── deploy.sh             # 一键部署脚本
├── docusaurus.config.ts      # 网站配置
├── sidebars.ts               # 自动生成的侧边栏
└── SOP.md                    # 完整SOP文档
```

## 🔄 更新文档流程

### 完全重新转换

当源markdown文件夹有大量更新时：

```bash
pnpm convert
```

### 手动添加单个文件

1. 将新文件放到 `docs/` 对应目录
2. 添加frontmatter：

```markdown
---
title: 文档标题
slug: /path/to/doc
sidebar_position: 1
tags: [分类名]
---
```

3. 更新 `sidebars.ts`（或重新运行转换脚本）

## 🎨 自定义配置

### 修改源文件路径

编辑 `scripts/convert-markdown.ts`：

```typescript
const CONFIG = {
  sourcePath: '/your/markdown/folder/path',
  targetPath: path.join(__dirname, '../docs'),
  cleanTarget: true,
};
```

### 修改主题颜色

编辑 `src/css/custom.css`：

```css
:root {
  --ifm-color-primary: #6366f1;  /* 修改主色调 */
}
```

### 修改网站配置

编辑 `docusaurus.config.ts`：

```typescript
{
  title: '你的网站标题',
  tagline: '你的标语',
  url: 'https://your-domain.com',
}
```

## 🚢 部署指南

### GitHub Pages

```bash
GIT_USER=<your-username> pnpm deploy
```

### Vercel (推荐)

1. 推送代码到GitHub
2. 导入到Vercel
3. 设置：
   - **构建命令**: `pnpm build`
   - **输出目录**: `build`
   - **安装命令**: `pnpm install`

### Netlify

1. 推送代码到GitHub
2. 导入到Netlify
3. 设置：
   - **构建命令**: `pnpm build`
   - **发布目录**: `build`

### 交互式部署

```bash
pnpm full-deploy
```

按提示选择部署方式。

## 📖 完整文档

详细的SOP文档请查看：[SOP.md](./SOP.md)

包含：
- ✅ 完整的转换流程
- ✅ 配置说明
- ✅ 最佳实践
- ✅ 故障排除
- ✅ 部署指南

## 🛠️ 故障排除

### 构建失败

```bash
pnpm clear
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

### 中文路径问题

```bash
export LC_ALL=zh_CN.UTF-8
```

### 图片不显示

将图片放到 `static/img/` 并使用：

```markdown
![图片](/img/your-image.png)
```

## 📊 当前网站统计

- 📄 **文档数量**: 66个
- 📁 **分类数量**: 20+
- 🎨 **主题**: 深灰+金色（专业商务）
- 🌓 **深色模式**: ✅ 支持（金色主题）
- 📱 **移动适配**: ✅ 完美
- 🔍 **SEO优化**: ✅ 已配置
- 🔗 **链接状态**: ✅ 所有链接正常

## 🤝 贡献

欢迎提Issue和PR！

## 📄 许可证

MIT

## 👤 作者

lhqs

---

**最后更新**: 2025-12-15
**Docusaurus版本**: 3.9.2
**Node版本要求**: >=20.0
