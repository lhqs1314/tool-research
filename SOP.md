# Markdown文件夹转Docusaurus网站 - 标准操作流程 (SOP)

## 📋 概述

本SOP提供了一套完整的方法论，用于将任意markdown文件夹批量转换为高级、现代化的Docusaurus文档网站。

**适用场景**：
- 技术文档库迁移
- 知识库网站搭建
- 项目文档在线化
- 内容管理系统

**预期成果**：
- 现代化、高级设计的文档网站
- 自动生成的导航和侧边栏
- 深色模式支持
- SEO优化
- 移动端适配

---

## 🎯 整体流程

```mermaid
graph LR
    A[准备源文件] --> B[初始化Docusaurus]
    B --> C[配置转换脚本]
    C --> D[批量转换文件]
    D --> E[配置主题]
    E --> F[测试优化]
    F --> G[部署上线]
```

---

## 📝 详细步骤

### 步骤1: 准备源文件 (5分钟)

**1.1 检查源文件结构**

```bash
# 查看文件夹结构
tree -L 2 /path/to/your/markdown-folder

# 统计markdown文件数量
find /path/to/your/markdown-folder -name "*.md" | wc -l
```

**1.2 文件组织建议**

推荐的源文件组织结构：
```
markdown-folder/
├── Category1/
│   ├── README.md        # 分类概述
│   ├── doc1.md
│   └── doc2.md
├── Category2/
│   ├── README.md
│   └── doc3.md
└── README.md            # 根目录概述
```

**1.3 预处理检查清单**

- [ ] 所有markdown文件编码为UTF-8
- [ ] 文件名不包含特殊字符 (建议使用中文、英文、数字、连字符)
- [ ] 每个分类文件夹有README.md作为概述
- [ ] 图片资源已整理 (如有)

---

### 步骤2: 初始化Docusaurus项目 (2分钟)

**2.1 创建项目**

```bash
# 使用pnpm创建Docusaurus项目
pnpm create docusaurus@latest your-site-name classic --typescript

# 进入项目目录
cd your-site-name

# 安装依赖
pnpm install
```

**2.2 安装额外依赖**

```bash
# 安装tsx用于运行TypeScript脚本
pnpm add -D tsx
```

**2.3 项目结构说明**

```
your-site-name/
├── docs/               # 文档目录 (转换后的文件存放处)
├── src/
│   ├── css/           # 自定义样式
│   └── pages/         # 页面组件
├── static/            # 静态资源
├── scripts/           # 自定义脚本 (我们将创建)
├── docusaurus.config.ts  # 配置文件
├── sidebars.ts        # 侧边栏配置
└── package.json
```

---

### 步骤3: 创建转换脚本 (10分钟)

**3.1 创建脚本目录**

```bash
mkdir -p scripts
```

**3.2 创建转换脚本**

复制本项目的 `scripts/convert-markdown.ts` 文件到新项目的 `scripts/` 目录。

**3.3 配置脚本参数**

编辑 `scripts/convert-markdown.ts`，修改配置：

```typescript
const CONFIG = {
  // 源文件夹路径 - 修改为你的路径
  sourcePath: '/path/to/your/markdown-folder',
  // 目标文件夹路径 (通常不需要修改)
  targetPath: path.join(__dirname, '../docs'),
  // 是否清空目标文件夹
  cleanTarget: true,
};
```

**3.4 脚本功能说明**

转换脚本会自动：
- ✅ 复制所有markdown文件到docs目录
- ✅ 为每个文件添加frontmatter (包括title、slug、tags)
- ✅ 生成侧边栏配置
- ✅ 保持原有的文件夹结构
- ✅ 将README.md作为分类首页

---

### 步骤4: 执行文件转换 (1分钟)

**4.1 运行转换脚本**

```bash
pnpm tsx scripts/convert-markdown.ts
```

**4.2 验证转换结果**

```bash
# 检查docs目录
ls -la docs/

# 检查sidebars.ts是否更新
cat sidebars.ts
```

预期输出：
```
✓ Category1/README.md
✓ Category1/doc1.md
✓ Category2/README.md
...
📋 生成侧边栏配置...
✨ 转换完成!
```

---

### 步骤5: 配置主题和UI (15分钟)

**5.1 更新配置文件**

编辑 `docusaurus.config.ts`：

```typescript
const config: Config = {
  title: '你的网站标题',
  tagline: '你的网站标语',
  favicon: 'img/favicon.ico',

  url: 'https://your-domain.com',
  baseUrl: '/',

  organizationName: 'your-org',
  projectName: 'your-project',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  // ... 其他配置参考本项目的 docusaurus.config.ts
};
```

**5.2 更新自定义样式**

复制本项目的 `src/css/custom.css` 到新项目。

此CSS包含：
- 🎨 现代化的紫蓝渐变主题
- 🌓 深色模式完美适配
- ✨ 动画和过渡效果
- 📱 移动端响应式设计
- 💅 代码块、表格、卡片等组件美化

**5.3 自定义首页**

编辑 `src/pages/index.tsx`，参考本项目的实现。

---

### 步骤6: 本地测试 (5分钟)

**6.1 启动开发服务器**

```bash
pnpm start
```

浏览器会自动打开 `http://localhost:3000`

**6.2 测试检查清单**

- [ ] 首页显示正常
- [ ] 导航栏链接正确
- [ ] 侧边栏结构清晰
- [ ] 所有文档可访问
- [ ] 深色/浅色模式切换正常
- [ ] 移动端显示正常
- [ ] 内部链接跳转正常
- [ ] 代码块高亮正常

**6.3 构建测试**

```bash
pnpm build
```

确保构建成功，无错误。

**6.4 预览构建结果**

```bash
pnpm serve
```

---

### 步骤7: 优化和定制 (可选)

**7.1 SEO优化**

在 `docusaurus.config.ts` 中添加：

```typescript
  metadata: [
    {name: 'keywords', content: 'your, keywords, here'},
    {name: 'author', content: 'Your Name'},
  ],
```

**7.2 添加搜索功能**

安装Algolia DocSearch或本地搜索插件：

```bash
pnpm add @docusaurus/plugin-client-redirects
pnpm add @easyops-cn/docusaurus-search-local
```

**7.3 添加分析工具**

在 `docusaurus.config.ts` 中添加Google Analytics：

```typescript
  gtag: {
    trackingID: 'G-XXXXXXXXXX',
  },
```

**7.4 自定义Logo**

- 将logo文件放到 `static/img/` 目录
- 更新 `docusaurus.config.ts` 中的logo路径

---

### 步骤8: 部署上线

**8.1 GitHub Pages部署**

```bash
# 添加部署配置到 package.json
{
  "scripts": {
    "deploy": "docusaurus deploy"
  }
}

# 部署
GIT_USER=<your-github-username> pnpm deploy
```

**8.2 Vercel部署**

1. 推送代码到GitHub
2. 在Vercel中导入项目
3. 构建命令: `pnpm build`
4. 输出目录: `build`

**8.3 Netlify部署**

1. 推送代码到GitHub
2. 在Netlify中导入项目
3. 构建命令: `pnpm build`
4. 发布目录: `build`

**8.4 自定义域名**

在 `docusaurus.config.ts` 中更新：

```typescript
  url: 'https://your-custom-domain.com',
```

在DNS设置中添加CNAME记录。

---

## 🔄 增量更新流程

当源markdown文件夹有更新时：

**方法1: 完全重新转换**

```bash
pnpm tsx scripts/convert-markdown.ts
```

**方法2: 手动添加文件**

1. 将新的markdown文件复制到 `docs/` 对应位置
2. 添加frontmatter
3. 更新 `sidebars.ts`

**方法3: 自动化CI/CD**

创建 `.github/workflows/sync-docs.yml`：

```yaml
name: Sync Docs
on:
  schedule:
    - cron: '0 0 * * *'  # 每天执行
  workflow_dispatch:

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: pnpm/action-setup@v2
      - run: pnpm install
      - run: pnpm tsx scripts/convert-markdown.ts
      - run: pnpm build
      - name: Deploy
        # 部署逻辑
```

---

## 📊 最佳实践

### 文件命名规范

- ✅ **推荐**: `AI辅助开发工具.md`, `tool-guide.md`
- ❌ **避免**: `文件#1.md`, `tool&guide.md`

### 内容组织

- 每个分类用一个文件夹
- 每个文件夹包含README.md作为概述
- 相关文档放在同一分类下

### 性能优化

- 图片使用WebP格式
- 启用代码分割
- 配置CDN加速

### 维护建议

- 定期更新Docusaurus版本
- 监控网站性能
- 收集用户反馈

---

## 🛠️ 故障排除

### 问题1: 中文路径乱码

**解决**:
```bash
# 确保系统编码为UTF-8
export LC_ALL=zh_CN.UTF-8
```

### 问题2: 侧边栏显示错误

**解决**:
- 检查 `sidebars.ts` 格式
- 重新运行转换脚本
- 手动调整侧边栏配置

### 问题3: 构建失败

**解决**:
```bash
# 清除缓存
rm -rf .docusaurus build node_modules

# 重新安装依赖
pnpm install

# 重新构建
pnpm build
```

### 问题4: 图片不显示

**解决**:
- 将图片移到 `static/img/` 目录
- 使用绝对路径: `/img/your-image.png`
- 或使用相对路径: `./images/your-image.png`

---

## 📦 打包脚本

创建一键部署脚本 `scripts/deploy.sh`:

```bash
#!/bin/bash
echo "🚀 开始部署流程..."

# 1. 转换文档
echo "📝 转换markdown文件..."
pnpm tsx scripts/convert-markdown.ts

# 2. 构建
echo "🏗️ 构建网站..."
pnpm build

# 3. 部署
echo "🚢 部署到服务器..."
# 根据你的部署方式添加命令
# 例如: pnpm deploy 或 rsync 等

echo "✅ 部署完成!"
```

---

## 📚 参考资源

- [Docusaurus官方文档](https://docusaurus.io/)
- [Markdown语法指南](https://www.markdownguide.org/)
- [本项目GitHub仓库](#)

---

## ✅ 检查清单

使用本SOP后，确保完成：

- [ ] 所有markdown文件成功转换
- [ ] 网站本地运行正常
- [ ] 构建无错误
- [ ] 样式显示正确
- [ ] 深色模式正常
- [ ] 移动端适配
- [ ] SEO配置完成
- [ ] 部署成功

---

**版本**: v1.0
**最后更新**: 2025-12-15
**维护者**: lhqs
**适用于**: Docusaurus 3.0+

---

## 🎉 结语

按照本SOP，你可以在**30分钟内**将任何markdown文件夹转换为一个专业、现代化的文档网站！

如有问题，请提Issue或PR。
